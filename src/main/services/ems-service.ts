import fs from 'node:fs';
import path from 'node:path';
import QRCode from 'qrcode';
import { and, asc, desc, eq, like, or, sql } from 'drizzle-orm';
import type { DatabaseContext } from '../db/index.js';
import * as schema from '../db/schema.js';
import { computeSha256, hashPassword, sanitizeFilename, verifyPassword } from './security.js';
import {
  MADRASA_SUBJECT_TEMPLATES,
  SCHOOL_SUBJECT_TEMPLATES,
  type BackupType,
  type Language,
  type PermissionAction,
  type PermissionModule,
  type SessionUser,
  type SystemRoleCode,
} from '../../shared/types.js';
import {
  academicYearSchema,
  changePasswordSchema,
  classSchema,
  createInstitutionSchema,
  createUserSchema,
  guardianInputSchema,
  loginSchema,
  sectionSchema,
  setupWizardSchema,
  studentCreateSchema,
  studentFilterSchema,
  studentUpdateSchema,
  subjectSchema,
} from '../../shared/validation.js';
import { adToBs, getTodayAd } from '../../shared/date-utils.js';

export class AppError extends Error {
  constructor(
    message: string,
    public readonly code: string = 'APP_ERROR',
  ) {
    super(message);
    this.name = 'AppError';
  }
}

export class EmsService {
  private currentUser: SessionUser | null = null;
  private activeInstitutionId: number | null = null;

  constructor(private ctx: DatabaseContext) {}

  getPaths() {
    return this.ctx.paths;
  }

  getCurrentUser(): SessionUser | null {
    return this.currentUser;
  }

  getActiveInstitutionId(): number | null {
    if (!this.currentUser) return null;
    if (this.currentUser.roleCode === 'super_admin') {
      return this.activeInstitutionId ?? this.currentUser.institutionId;
    }
    return this.currentUser.institutionId;
  }

  private requireSession(): SessionUser {
    if (!this.currentUser) {
      throw new AppError('Authentication required. Please log in.', 'UNAUTHORIZED');
    }
    return this.currentUser;
  }

  private requirePermission(module: PermissionModule, action: PermissionAction): SessionUser {
    const user = this.requireSession();
    if (user.roleCode === 'super_admin') return user;
    const key = `${module}:${action}`;
    if (!user.permissions.includes(key)) {
      throw new AppError(
        `Permission denied: requires ${module}:${action}`,
        'FORBIDDEN',
      );
    }
    return user;
  }

  private requireActiveInstitutionId(): number {
    const instId = this.getActiveInstitutionId();
    if (!instId) {
      throw new AppError('No active institution selected.', 'NO_INSTITUTION');
    }
    return instId;
  }

  private writeAuditLog(params: {
    institutionId: number | null;
    userId: number | null;
    username: string | null;
    action: string;
    module: string;
    recordType?: string;
    recordId?: string | number;
    previousValue?: unknown;
    newValue?: unknown;
  }) {
    this.ctx.db
      .insert(schema.auditLogs)
      .values({
        institutionId: params.institutionId,
        userId: params.userId,
        username: params.username,
        action: params.action,
        module: params.module,
        recordType: params.recordType ?? null,
        recordId: params.recordId !== undefined ? String(params.recordId) : null,
        previousValue:
          params.previousValue !== undefined ? JSON.stringify(params.previousValue) : null,
        newValue: params.newValue !== undefined ? JSON.stringify(params.newValue) : null,
        createdAt: new Date().toISOString(),
      })
      .run();
  }

  private loadUserPermissions(roleId: number): string[] {
    const rows = this.ctx.db
      .select({
        module: schema.permissions.module,
        action: schema.permissions.action,
      })
      .from(schema.rolePermissions)
      .innerJoin(
        schema.permissions,
        eq(schema.rolePermissions.permissionId, schema.permissions.id),
      )
      .where(eq(schema.rolePermissions.roleId, roleId))
      .all();
    return rows.map((r) => `${r.module}:${r.action}`);
  }

  private savePhoto(
    photoBase64: string | null | undefined,
    photoFileName: string | null | undefined,
    prefix: string,
  ): string | null {
    if (!photoBase64) return null;
    const match = /^data:image\/(png|jpeg|jpg|webp);base64,(.+)$/i.exec(photoBase64);
    if (!match) {
      throw new AppError('Invalid image format. Only PNG, JPG, or WebP allowed.', 'INVALID_IMAGE');
    }
    const ext = match[1].toLowerCase() === 'jpeg' ? 'jpg' : match[1].toLowerCase();
    const buffer = Buffer.from(match[2], 'base64');
    if (buffer.length > 3 * 1024 * 1024) {
      throw new AppError('Image exceeds maximum allowed size of 3 MB.', 'IMAGE_TOO_LARGE');
    }
    const safeName = sanitizeFilename(photoFileName ?? `photo.${ext}`);
    const filename = `${prefix}_${Date.now()}_${safeName.replace(/\.[^.]+$/, '')}.${ext}`;
    const fullPath = path.join(this.ctx.paths.photosDir, filename);
    fs.writeFileSync(fullPath, buffer);
    return filename;
  }

  getPhotoDataUrl(filename: string | null | undefined): string | null {
    if (!filename) return null;
    const safe = path.basename(filename);
    const fullPath = path.join(this.ctx.paths.photosDir, safe);
    if (!fs.existsSync(fullPath)) return null;
    const ext = path.extname(safe).toLowerCase().replace('.', '') || 'png';
    const mime = ext === 'jpg' ? 'image/jpeg' : `image/${ext}`;
    const data = fs.readFileSync(fullPath).toString('base64');
    return `data:${mime};base64,${data}`;
  }

  // ==================== SYSTEM BOOTSTRAP ====================

  getBootstrapStatus() {
    const instCountRow = this.ctx.db
      .select({ count: sql<number>`count(*)` })
      .from(schema.institutions)
      .get();
    const userCountRow = this.ctx.db
      .select({ count: sql<number>`count(*)` })
      .from(schema.users)
      .get();
    const needsSetup = (instCountRow?.count ?? 0) === 0 || (userCountRow?.count ?? 0) === 0;
    const activeInstId = this.getActiveInstitutionId();
    const activeInstitution = activeInstId
      ? this.ctx.db
          .select()
          .from(schema.institutions)
          .where(eq(schema.institutions.id, activeInstId))
          .get() ?? null
      : null;

    return {
      needsSetup,
      institutionCount: instCountRow?.count ?? 0,
      userCount: userCountRow?.count ?? 0,
      currentUser: this.currentUser,
      activeInstitution,
      dbPath: this.ctx.paths.dbPath,
    };
  }

  // ==================== SETUP WIZARD ====================

  completeSetup(rawInput: unknown) {
    const parsed = setupWizardSchema.safeParse(rawInput);
    if (!parsed.success) {
      throw new AppError(parsed.error.issues[0]?.message ?? 'Invalid setup data', 'VALIDATION_ERROR');
    }
    const input = parsed.data;

    const existingInst = this.ctx.db
      .select({ count: sql<number>`count(*)` })
      .from(schema.institutions)
      .get();
    if ((existingInst?.count ?? 0) > 0) {
      throw new AppError('System is already initialized.', 'ALREADY_INITIALIZED');
    }

    const superAdminRole = this.ctx.db
      .select()
      .from(schema.roles)
      .where(eq(schema.roles.code, 'super_admin'))
      .get();
    if (!superAdminRole) {
      throw new AppError('System roles missing. Database initialization failed.', 'DB_ERROR');
    }

    const now = new Date().toISOString();
    const { hash, salt } = hashPassword(input.admin.password);

    const runTx = this.ctx.sqlite.transaction(() => {
      // 1. Create Institution
      const instRes = this.ctx.db
        .insert(schema.institutions)
        .values({
          name: input.institution.name,
          type: input.institution.type,
          registrationNumber: input.institution.registrationNumber || null,
          panVatNumber: input.institution.panVatNumber || null,
          address: input.institution.address,
          province: input.institution.province,
          district: input.institution.district,
          municipality: input.institution.municipality || null,
          wardNumber: input.institution.wardNumber || null,
          phone: input.institution.phone,
          email: input.institution.email || null,
          website: input.institution.website || null,
          principalName: input.institution.principalName,
          academicYear: input.academicYear.name,
          defaultLanguage: input.institution.defaultLanguage,
          status: 'active',
          createdAt: now,
          updatedAt: now,
        })
        .returning()
        .get();

      // 2. Create Super Admin User
      const userRes = this.ctx.db
        .insert(schema.users)
        .values({
          institutionId: instRes.id,
          roleId: superAdminRole.id,
          username: input.admin.username,
          fullName: input.admin.fullName,
          email: input.admin.email || null,
          phone: input.admin.phone || null,
          passwordHash: hash,
          passwordSalt: salt,
          language: input.institution.defaultLanguage,
          status: 'active',
          createdAt: now,
          updatedAt: now,
        })
        .returning()
        .get();

      // 3. Create initial Academic Year
      this.ctx.db
        .insert(schema.academicYears)
        .values({
          institutionId: instRes.id,
          name: input.academicYear.name,
          startDateAd: input.academicYear.startDateAd,
          endDateAd: input.academicYear.endDateAd,
          startDateBs:
            input.academicYear.startDateBs || adToBs(input.academicYear.startDateAd),
          endDateBs:
            input.academicYear.endDateBs || adToBs(input.academicYear.endDateAd),
          isCurrent: true,
          isClosed: false,
          status: 'active',
          createdAt: now,
          updatedAt: now,
          createdBy: userRes.id,
          updatedBy: userRes.id,
        })
        .run();

      // 4. Optional Subject Curriculum Templates (NOT dummy students/teachers!)
      if (input.seedSubjectTemplates) {
        const templates = [
          ...(input.institution.type === 'school' || input.institution.type === 'combined'
            ? SCHOOL_SUBJECT_TEMPLATES
            : []),
          ...(input.institution.type === 'madrasa' || input.institution.type === 'combined'
            ? MADRASA_SUBJECT_TEMPLATES
            : []),
        ];
        for (const tpl of templates) {
          this.ctx.db
            .insert(schema.subjects)
            .values({
              institutionId: instRes.id,
              name: tpl.nameEn,
              nameNe: tpl.nameNe,
              nameUr: tpl.nameUr,
              code: tpl.code,
              track: tpl.track,
              isOptional: tpl.isOptional,
              fullMarks: tpl.fullMarks,
              passMarks: tpl.passMarks,
              theoryMarks: tpl.theoryMarks,
              practicalMarks: tpl.practicalMarks,
              status: 'active',
              createdAt: now,
              updatedAt: now,
              createdBy: userRes.id,
              updatedBy: userRes.id,
            })
            .onConflictDoNothing()
            .run();
        }
      }

      // 5. Audit Log
      this.writeAuditLog({
        institutionId: instRes.id,
        userId: userRes.id,
        username: userRes.username,
        action: 'SYSTEM_SETUP',
        module: 'institutions',
        recordType: 'institution',
        recordId: instRes.id,
        newValue: {
          institutionName: instRes.name,
          institutionType: instRes.type,
          academicYear: input.academicYear.name,
        },
      });

      return { instRes, userRes };
    });

    const { instRes, userRes } = runTx();
    const permissions = this.loadUserPermissions(superAdminRole.id);
    this.currentUser = {
      id: userRes.id,
      institutionId: instRes.id,
      roleId: superAdminRole.id,
      roleCode: superAdminRole.code as SystemRoleCode,
      roleNameEn: superAdminRole.nameEn,
      roleNameNe: superAdminRole.nameNe,
      roleNameUr: superAdminRole.nameUr,
      username: userRes.username,
      fullName: userRes.fullName,
      email: userRes.email,
      phone: userRes.phone,
      language: userRes.language as Language,
      permissions,
    };
    this.activeInstitutionId = instRes.id;

    return {
      user: this.currentUser,
      institution: instRes,
    };
  }

  // ==================== AUTH ====================

  login(rawInput: unknown) {
    const parsed = loginSchema.safeParse(rawInput);
    if (!parsed.success) {
      throw new AppError(parsed.error.issues[0]?.message ?? 'Invalid login input', 'VALIDATION_ERROR');
    }
    const { username, password } = parsed.data;

    const userRow = this.ctx.db
      .select()
      .from(schema.users)
      .where(eq(schema.users.username, username))
      .get();

    if (!userRow || userRow.status !== 'active') {
      throw new AppError('Invalid username or password.', 'INVALID_CREDENTIALS');
    }

    if (!verifyPassword(password, userRow.passwordHash, userRow.passwordSalt)) {
      throw new AppError('Invalid username or password.', 'INVALID_CREDENTIALS');
    }

    const roleRow = this.ctx.db
      .select()
      .from(schema.roles)
      .where(eq(schema.roles.id, userRow.roleId))
      .get();
    if (!roleRow) {
      throw new AppError('Assigned role not found.', 'ROLE_ERROR');
    }

    const now = new Date().toISOString();
    this.ctx.db
      .update(schema.users)
      .set({ lastLoginAt: now, updatedAt: now })
      .where(eq(schema.users.id, userRow.id))
      .run();

    const permissions = this.loadUserPermissions(roleRow.id);
    this.currentUser = {
      id: userRow.id,
      institutionId: userRow.institutionId,
      roleId: roleRow.id,
      roleCode: roleRow.code as SystemRoleCode,
      roleNameEn: roleRow.nameEn,
      roleNameNe: roleRow.nameNe,
      roleNameUr: roleRow.nameUr,
      username: userRow.username,
      fullName: userRow.fullName,
      email: userRow.email,
      phone: userRow.phone,
      language: userRow.language as Language,
      permissions,
    };

    if (userRow.institutionId) {
      this.activeInstitutionId = userRow.institutionId;
    } else {
      const firstInst = this.ctx.db
        .select()
        .from(schema.institutions)
        .orderBy(asc(schema.institutions.id))
        .get();
      this.activeInstitutionId = firstInst?.id ?? null;
    }

    this.writeAuditLog({
      institutionId: this.activeInstitutionId,
      userId: userRow.id,
      username: userRow.username,
      action: 'USER_LOGIN',
      module: 'auth',
      recordType: 'user',
      recordId: userRow.id,
    });

    const activeInstitution = this.activeInstitutionId
      ? this.ctx.db
          .select()
          .from(schema.institutions)
          .where(eq(schema.institutions.id, this.activeInstitutionId))
          .get() ?? null
      : null;

    return {
      user: this.currentUser,
      activeInstitution,
    };
  }

  logout() {
    if (this.currentUser) {
      this.writeAuditLog({
        institutionId: this.getActiveInstitutionId(),
        userId: this.currentUser.id,
        username: this.currentUser.username,
        action: 'USER_LOGOUT',
        module: 'auth',
        recordType: 'user',
        recordId: this.currentUser.id,
      });
    }
    this.currentUser = null;
    this.activeInstitutionId = null;
    return { loggedOut: true };
  }

  changePassword(rawInput: unknown) {
    const user = this.requireSession();
    const parsed = changePasswordSchema.safeParse(rawInput);
    if (!parsed.success) {
      throw new AppError(parsed.error.issues[0]?.message ?? 'Invalid password input', 'VALIDATION_ERROR');
    }

    const row = this.ctx.db
      .select()
      .from(schema.users)
      .where(eq(schema.users.id, user.id))
      .get();
    if (!row || !verifyPassword(parsed.data.currentPassword, row.passwordHash, row.passwordSalt)) {
      throw new AppError('Current password is incorrect.', 'INVALID_PASSWORD');
    }

    const { hash, salt } = hashPassword(parsed.data.newPassword);
    const now = new Date().toISOString();
    this.ctx.db
      .update(schema.users)
      .set({ passwordHash: hash, passwordSalt: salt, mustChangePassword: false, updatedAt: now, updatedBy: user.id })
      .where(eq(schema.users.id, user.id))
      .run();

    this.writeAuditLog({
      institutionId: this.getActiveInstitutionId(),
      userId: user.id,
      username: user.username,
      action: 'PASSWORD_CHANGED',
      module: 'auth',
      recordType: 'user',
      recordId: user.id,
    });

    return { changed: true };
  }

  setUserLanguage(language: Language) {
    const user = this.requireSession();
    if (!['ne', 'en', 'ur'].includes(language)) {
      throw new AppError('Unsupported language', 'VALIDATION_ERROR');
    }
    const now = new Date().toISOString();
    this.ctx.db
      .update(schema.users)
      .set({ language, updatedAt: now, updatedBy: user.id })
      .where(eq(schema.users.id, user.id))
      .run();
    this.currentUser = { ...user, language };
    return { language };
  }

  // ==================== INSTITUTIONS ====================

  listInstitutions() {
    const user = this.requireSession();
    if (user.roleCode === 'super_admin') {
      return this.ctx.db.select().from(schema.institutions).orderBy(asc(schema.institutions.id)).all();
    }
    if (!user.institutionId) return [];
    return this.ctx.db
      .select()
      .from(schema.institutions)
      .where(eq(schema.institutions.id, user.institutionId))
      .all();
  }

  switchInstitution(institutionId: number) {
    const user = this.requireSession();
    if (user.roleCode !== 'super_admin' && user.institutionId !== institutionId) {
      throw new AppError('Cannot access another institution.', 'FORBIDDEN');
    }
    const inst = this.ctx.db
      .select()
      .from(schema.institutions)
      .where(eq(schema.institutions.id, institutionId))
      .get();
    if (!inst) {
      throw new AppError('Institution not found.', 'NOT_FOUND');
    }
    this.activeInstitutionId = inst.id;
    return inst;
  }

  createInstitution(rawInput: unknown) {
    const user = this.requirePermission('institutions', 'create');
    const parsed = createInstitutionSchema.safeParse(rawInput);
    if (!parsed.success) {
      throw new AppError(parsed.error.issues[0]?.message ?? 'Invalid institution data', 'VALIDATION_ERROR');
    }
    const now = new Date().toISOString();
    const created = this.ctx.db
      .insert(schema.institutions)
      .values({
        ...parsed.data,
        email: parsed.data.email || null,
        registrationNumber: parsed.data.registrationNumber || null,
        panVatNumber: parsed.data.panVatNumber || null,
        municipality: parsed.data.municipality || null,
        wardNumber: parsed.data.wardNumber || null,
        website: parsed.data.website || null,
        academicYear: parsed.data.academicYear || null,
        status: 'active',
        createdAt: now,
        updatedAt: now,
        createdBy: user.id,
        updatedBy: user.id,
      })
      .returning()
      .get();

    this.writeAuditLog({
      institutionId: created.id,
      userId: user.id,
      username: user.username,
      action: 'INSTITUTION_CREATED',
      module: 'institutions',
      recordType: 'institution',
      recordId: created.id,
      newValue: { name: created.name, type: created.type },
    });

    return created;
  }

  // ==================== DASHBOARD ====================

  getDashboardStats() {
    this.requirePermission('dashboard', 'view');
    const institutionId = this.requireActiveInstitutionId();

    const institution = this.ctx.db
      .select()
      .from(schema.institutions)
      .where(eq(schema.institutions.id, institutionId))
      .get();

    const totalStudents =
      this.ctx.db
        .select({ count: sql<number>`count(*)` })
        .from(schema.students)
        .where(eq(schema.students.institutionId, institutionId))
        .get()?.count ?? 0;

    const activeStudents =
      this.ctx.db
        .select({ count: sql<number>`count(*)` })
        .from(schema.students)
        .where(
          and(
            eq(schema.students.institutionId, institutionId),
            eq(schema.students.admissionStatus, 'active'),
          ),
        )
        .get()?.count ?? 0;

    const maleStudents =
      this.ctx.db
        .select({ count: sql<number>`count(*)` })
        .from(schema.students)
        .where(
          and(
            eq(schema.students.institutionId, institutionId),
            eq(schema.students.admissionStatus, 'active'),
            eq(schema.students.gender, 'male'),
          ),
        )
        .get()?.count ?? 0;

    const femaleStudents =
      this.ctx.db
        .select({ count: sql<number>`count(*)` })
        .from(schema.students)
        .where(
          and(
            eq(schema.students.institutionId, institutionId),
            eq(schema.students.admissionStatus, 'active'),
            eq(schema.students.gender, 'female'),
          ),
        )
        .get()?.count ?? 0;

    const todayAd = getTodayAd();
    const newAdmissionsToday =
      this.ctx.db
        .select({ count: sql<number>`count(*)` })
        .from(schema.students)
        .where(
          and(
            eq(schema.students.institutionId, institutionId),
            eq(schema.students.admissionDateAd, todayAd),
          ),
        )
        .get()?.count ?? 0;

    const totalClasses =
      this.ctx.db
        .select({ count: sql<number>`count(*)` })
        .from(schema.classes)
        .where(and(eq(schema.classes.institutionId, institutionId), eq(schema.classes.status, 'active')))
        .get()?.count ?? 0;

    const totalSections =
      this.ctx.db
        .select({ count: sql<number>`count(*)` })
        .from(schema.sections)
        .where(and(eq(schema.sections.institutionId, institutionId), eq(schema.sections.status, 'active')))
        .get()?.count ?? 0;

    const totalSubjects =
      this.ctx.db
        .select({ count: sql<number>`count(*)` })
        .from(schema.subjects)
        .where(and(eq(schema.subjects.institutionId, institutionId), eq(schema.subjects.status, 'active')))
        .get()?.count ?? 0;

    const totalUsers =
      this.ctx.db
        .select({ count: sql<number>`count(*)` })
        .from(schema.users)
        .where(and(eq(schema.users.institutionId, institutionId), eq(schema.users.status, 'active')))
        .get()?.count ?? 0;

    const recentActivities = this.ctx.db
      .select()
      .from(schema.auditLogs)
      .where(eq(schema.auditLogs.institutionId, institutionId))
      .orderBy(desc(schema.auditLogs.createdAt))
      .limit(10)
      .all();

    const currentAcademicYear = this.ctx.db
      .select()
      .from(schema.academicYears)
      .where(
        and(
          eq(schema.academicYears.institutionId, institutionId),
          eq(schema.academicYears.isCurrent, true),
        ),
      )
      .get() ?? null;

    const lastBackup = this.ctx.db
      .select()
      .from(schema.backups)
      .orderBy(desc(schema.backups.createdAt))
      .limit(1)
      .get() ?? null;

    return {
      institution,
      currentAcademicYear,
      totalStudents,
      activeStudents,
      newAdmissionsToday,
      maleStudents,
      femaleStudents,
      totalClasses,
      totalSections,
      totalSubjects,
      totalUsers,
      lastBackup,
      recentActivities,
    };
  }

  // ==================== USERS & ROLES ====================

  listRoles() {
    this.requirePermission('roles', 'view');
    return this.ctx.db.select().from(schema.roles).orderBy(asc(schema.roles.id)).all();
  }

  listUsers() {
    const user = this.requirePermission('users', 'view');
    const instId = this.getActiveInstitutionId();

    const rows = this.ctx.db
      .select({
        id: schema.users.id,
        institutionId: schema.users.institutionId,
        username: schema.users.username,
        fullName: schema.users.fullName,
        email: schema.users.email,
        phone: schema.users.phone,
        language: schema.users.language,
        status: schema.users.status,
        lastLoginAt: schema.users.lastLoginAt,
        createdAt: schema.users.createdAt,
        roleCode: schema.roles.code,
        roleNameEn: schema.roles.nameEn,
        roleNameNe: schema.roles.nameNe,
        roleNameUr: schema.roles.nameUr,
      })
      .from(schema.users)
      .innerJoin(schema.roles, eq(schema.users.roleId, schema.roles.id))
      .where(
        user.roleCode === 'super_admin' && instId
          ? eq(schema.users.institutionId, instId)
          : instId
            ? eq(schema.users.institutionId, instId)
            : undefined,
      )
      .orderBy(asc(schema.users.id))
      .all();

    return rows;
  }

  createUser(rawInput: unknown) {
    const actor = this.requirePermission('users', 'create');
    const parsed = createUserSchema.safeParse(rawInput);
    if (!parsed.success) {
      throw new AppError(parsed.error.issues[0]?.message ?? 'Invalid user data', 'VALIDATION_ERROR');
    }

    const input = parsed.data;
    if (input.roleCode === 'super_admin' && actor.roleCode !== 'super_admin') {
      throw new AppError('Only Super Admin can create another Super Admin.', 'FORBIDDEN');
    }

    const targetInstId =
      actor.roleCode === 'super_admin'
        ? input.institutionId ?? this.requireActiveInstitutionId()
        : this.requireActiveInstitutionId();

    const role = this.ctx.db
      .select()
      .from(schema.roles)
      .where(eq(schema.roles.code, input.roleCode))
      .get();
    if (!role) {
      throw new AppError('Role not found.', 'NOT_FOUND');
    }

    const existing = this.ctx.db
      .select()
      .from(schema.users)
      .where(eq(schema.users.username, input.username))
      .get();
    if (existing) {
      throw new AppError(`Username "${input.username}" is already taken.`, 'DUPLICATE');
    }

    const { hash, salt } = hashPassword(input.password);
    const now = new Date().toISOString();
    const created = this.ctx.db
      .insert(schema.users)
      .values({
        institutionId: targetInstId,
        roleId: role.id,
        username: input.username,
        fullName: input.fullName,
        email: input.email || null,
        phone: input.phone || null,
        passwordHash: hash,
        passwordSalt: salt,
        language: input.language,
        status: 'active',
        createdAt: now,
        updatedAt: now,
        createdBy: actor.id,
        updatedBy: actor.id,
      })
      .returning()
      .get();

    this.writeAuditLog({
      institutionId: targetInstId,
      userId: actor.id,
      username: actor.username,
      action: 'USER_CREATED',
      module: 'users',
      recordType: 'user',
      recordId: created.id,
      newValue: { username: created.username, roleCode: role.code, fullName: created.fullName },
    });

    return {
      id: created.id,
      username: created.username,
      fullName: created.fullName,
      roleCode: role.code,
      status: created.status,
    };
  }

  // ==================== ACADEMIC YEARS ====================

  listAcademicYears() {
    this.requirePermission('academic_years', 'view');
    const instId = this.requireActiveInstitutionId();
    return this.ctx.db
      .select()
      .from(schema.academicYears)
      .where(eq(schema.academicYears.institutionId, instId))
      .orderBy(desc(schema.academicYears.isCurrent), desc(schema.academicYears.startDateAd))
      .all();
  }

  createAcademicYear(rawInput: unknown) {
    const actor = this.requirePermission('academic_years', 'create');
    const instId = this.requireActiveInstitutionId();
    const parsed = academicYearSchema.safeParse(rawInput);
    if (!parsed.success) {
      throw new AppError(parsed.error.issues[0]?.message ?? 'Invalid academic year data', 'VALIDATION_ERROR');
    }
    const input = parsed.data;
    const now = new Date().toISOString();

    const runTx = this.ctx.sqlite.transaction(() => {
      if (input.isCurrent) {
        this.ctx.db
          .update(schema.academicYears)
          .set({ isCurrent: false, updatedAt: now, updatedBy: actor.id })
          .where(eq(schema.academicYears.institutionId, instId))
          .run();
      }
      const created = this.ctx.db
        .insert(schema.academicYears)
        .values({
          institutionId: instId,
          name: input.name,
          startDateAd: input.startDateAd,
          endDateAd: input.endDateAd,
          startDateBs: input.startDateBs || adToBs(input.startDateAd),
          endDateBs: input.endDateBs || adToBs(input.endDateAd),
          isCurrent: input.isCurrent,
          isClosed: false,
          status: 'active',
          createdAt: now,
          updatedAt: now,
          createdBy: actor.id,
          updatedBy: actor.id,
        })
        .returning()
        .get();

      this.writeAuditLog({
        institutionId: instId,
        userId: actor.id,
        username: actor.username,
        action: 'ACADEMIC_YEAR_CREATED',
        module: 'academic_years',
        recordType: 'academic_year',
        recordId: created.id,
        newValue: { name: created.name, isCurrent: created.isCurrent },
      });

      return created;
    });

    try {
      return runTx();
    } catch (err) {
      if (err instanceof Error && err.message.includes('UNIQUE')) {
        throw new AppError(`Academic year "${input.name}" already exists.`, 'DUPLICATE');
      }
      throw err;
    }
  }

  // ==================== CLASSES & SECTIONS ====================

  listClasses() {
    this.requirePermission('classes', 'view');
    const instId = this.requireActiveInstitutionId();
    const classRows = this.ctx.db
      .select()
      .from(schema.classes)
      .where(and(eq(schema.classes.institutionId, instId), eq(schema.classes.status, 'active')))
      .orderBy(asc(schema.classes.displayOrder), asc(schema.classes.name))
      .all();

    const sectionRows = this.ctx.db
      .select()
      .from(schema.sections)
      .where(and(eq(schema.sections.institutionId, instId), eq(schema.sections.status, 'active')))
      .orderBy(asc(schema.sections.name))
      .all();

    return classRows.map((cls) => ({
      ...cls,
      sections: sectionRows.filter((sec) => sec.classId === cls.id),
    }));
  }

  createClass(rawInput: unknown) {
    const actor = this.requirePermission('classes', 'create');
    const instId = this.requireActiveInstitutionId();
    const parsed = classSchema.safeParse(rawInput);
    if (!parsed.success) {
      throw new AppError(parsed.error.issues[0]?.message ?? 'Invalid class data', 'VALIDATION_ERROR');
    }
    const input = parsed.data;
    const now = new Date().toISOString();

    try {
      const created = this.ctx.db
        .insert(schema.classes)
        .values({
          institutionId: instId,
          academicYearId: input.academicYearId ?? null,
          name: input.name,
          nameNe: input.nameNe || null,
          nameUr: input.nameUr || null,
          track: input.track,
          displayOrder: input.displayOrder,
          capacity: input.capacity,
          status: 'active',
          createdAt: now,
          updatedAt: now,
          createdBy: actor.id,
          updatedBy: actor.id,
        })
        .returning()
        .get();

      this.writeAuditLog({
        institutionId: instId,
        userId: actor.id,
        username: actor.username,
        action: 'CLASS_CREATED',
        module: 'classes',
        recordType: 'class',
        recordId: created.id,
        newValue: { name: created.name, track: created.track },
      });

      return created;
    } catch (err) {
      if (err instanceof Error && err.message.includes('UNIQUE')) {
        throw new AppError(`Class "${input.name}" already exists.`, 'DUPLICATE');
      }
      throw err;
    }
  }

  createSection(rawInput: unknown) {
    const actor = this.requirePermission('sections', 'create');
    const instId = this.requireActiveInstitutionId();
    const parsed = sectionSchema.safeParse(rawInput);
    if (!parsed.success) {
      throw new AppError(parsed.error.issues[0]?.message ?? 'Invalid section data', 'VALIDATION_ERROR');
    }
    const input = parsed.data;

    const cls = this.ctx.db
      .select()
      .from(schema.classes)
      .where(and(eq(schema.classes.id, input.classId), eq(schema.classes.institutionId, instId)))
      .get();
    if (!cls) {
      throw new AppError('Class not found in this institution.', 'NOT_FOUND');
    }

    const now = new Date().toISOString();
    try {
      const created = this.ctx.db
        .insert(schema.sections)
        .values({
          institutionId: instId,
          classId: input.classId,
          name: input.name,
          roomNumber: input.roomNumber || null,
          capacity: input.capacity,
          status: 'active',
          createdAt: now,
          updatedAt: now,
          createdBy: actor.id,
          updatedBy: actor.id,
        })
        .returning()
        .get();

      this.writeAuditLog({
        institutionId: instId,
        userId: actor.id,
        username: actor.username,
        action: 'SECTION_CREATED',
        module: 'sections',
        recordType: 'section',
        recordId: created.id,
        newValue: { classId: created.classId, name: created.name },
      });

      return created;
    } catch (err) {
      if (err instanceof Error && err.message.includes('UNIQUE')) {
        throw new AppError(`Section "${input.name}" already exists in this class.`, 'DUPLICATE');
      }
      throw err;
    }
  }

  // ==================== SUBJECTS ====================

  listSubjects() {
    this.requirePermission('subjects', 'view');
    const instId = this.requireActiveInstitutionId();
    return this.ctx.db
      .select()
      .from(schema.subjects)
      .where(and(eq(schema.subjects.institutionId, instId), eq(schema.subjects.status, 'active')))
      .orderBy(asc(schema.subjects.track), asc(schema.subjects.name))
      .all();
  }

  createSubject(rawInput: unknown) {
    const actor = this.requirePermission('subjects', 'create');
    const instId = this.requireActiveInstitutionId();
    const parsed = subjectSchema.safeParse(rawInput);
    if (!parsed.success) {
      throw new AppError(parsed.error.issues[0]?.message ?? 'Invalid subject data', 'VALIDATION_ERROR');
    }
    const input = parsed.data;
    const now = new Date().toISOString();

    try {
      const created = this.ctx.db
        .insert(schema.subjects)
        .values({
          institutionId: instId,
          name: input.name,
          nameNe: input.nameNe || null,
          nameUr: input.nameUr || null,
          code: input.code.toUpperCase(),
          track: input.track,
          isOptional: input.isOptional,
          fullMarks: input.fullMarks,
          passMarks: input.passMarks,
          theoryMarks: input.theoryMarks,
          practicalMarks: input.practicalMarks,
          status: 'active',
          createdAt: now,
          updatedAt: now,
          createdBy: actor.id,
          updatedBy: actor.id,
        })
        .returning()
        .get();

      this.writeAuditLog({
        institutionId: instId,
        userId: actor.id,
        username: actor.username,
        action: 'SUBJECT_CREATED',
        module: 'subjects',
        recordType: 'subject',
        recordId: created.id,
        newValue: { code: created.code, name: created.name, track: created.track },
      });

      return created;
    } catch (err) {
      if (err instanceof Error && err.message.includes('UNIQUE')) {
        throw new AppError(`Subject code "${input.code}" already exists.`, 'DUPLICATE');
      }
      throw err;
    }
  }

  loadSubjectTemplates(track: 'school' | 'madrasa' | 'combined') {
    const actor = this.requirePermission('subjects', 'create');
    const instId = this.requireActiveInstitutionId();
    const now = new Date().toISOString();

    const templates = [
      ...(track === 'school' || track === 'combined' ? SCHOOL_SUBJECT_TEMPLATES : []),
      ...(track === 'madrasa' || track === 'combined' ? MADRASA_SUBJECT_TEMPLATES : []),
    ];

    let inserted = 0;
    for (const tpl of templates) {
      const res = this.ctx.db
        .insert(schema.subjects)
        .values({
          institutionId: instId,
          name: tpl.nameEn,
          nameNe: tpl.nameNe,
          nameUr: tpl.nameUr,
          code: tpl.code,
          track: tpl.track,
          isOptional: tpl.isOptional,
          fullMarks: tpl.fullMarks,
          passMarks: tpl.passMarks,
          theoryMarks: tpl.theoryMarks,
          practicalMarks: tpl.practicalMarks,
          status: 'active',
          createdAt: now,
          updatedAt: now,
          createdBy: actor.id,
          updatedBy: actor.id,
        })
        .onConflictDoNothing()
        .run();
      if (res.changes > 0) inserted++;
    }

    this.writeAuditLog({
      institutionId: instId,
      userId: actor.id,
      username: actor.username,
      action: 'SUBJECT_TEMPLATES_LOADED',
      module: 'subjects',
      recordType: 'subject_batch',
      newValue: { track, inserted },
    });

    return { inserted };
  }

  // ==================== STUDENTS & GUARDIANS ====================

  private generateAdmissionNumber(institutionId: number): string {
    const year = new Date().getFullYear();
    const prefix = `ADM-${year}-`;
    const rows = this.ctx.db
      .select({ admNo: schema.students.admissionNumber })
      .from(schema.students)
      .where(
        and(
          eq(schema.students.institutionId, institutionId),
          like(schema.students.admissionNumber, `${prefix}%`),
        ),
      )
      .all();

    let maxSeq = 0;
    for (const row of rows) {
      const suffix = row.admNo.slice(prefix.length);
      const num = Number.parseInt(suffix, 10);
      if (!Number.isNaN(num) && num > maxSeq) {
        maxSeq = num;
      }
    }
    return `${prefix}${String(maxSeq + 1).padStart(4, '0')}`;
  }

  createStudent(rawInput: unknown) {
    const actor = this.requirePermission('students', 'create');
    const instId = this.requireActiveInstitutionId();
    const parsed = studentCreateSchema.safeParse(rawInput);
    if (!parsed.success) {
      throw new AppError(parsed.error.issues[0]?.message ?? 'Invalid student data', 'VALIDATION_ERROR');
    }
    const input = parsed.data;

    // Verify class & academic year belong to active institution
    const ay = this.ctx.db
      .select()
      .from(schema.academicYears)
      .where(
        and(
          eq(schema.academicYears.id, input.academicYearId),
          eq(schema.academicYears.institutionId, instId),
        ),
      )
      .get();
    if (!ay) throw new AppError('Academic year not found in this institution.', 'NOT_FOUND');

    const cls = this.ctx.db
      .select()
      .from(schema.classes)
      .where(and(eq(schema.classes.id, input.classId), eq(schema.classes.institutionId, instId)))
      .get();
    if (!cls) throw new AppError('Class not found in this institution.', 'NOT_FOUND');

    if (input.sectionId) {
      const sec = this.ctx.db
        .select()
        .from(schema.sections)
        .where(
          and(
            eq(schema.sections.id, input.sectionId),
            eq(schema.sections.classId, input.classId),
            eq(schema.sections.institutionId, instId),
          ),
        )
        .get();
      if (!sec) throw new AppError('Section not found in selected class.', 'NOT_FOUND');
    }

    const admissionNumber =
      input.admissionNumber && input.admissionNumber.length > 0
        ? input.admissionNumber.toUpperCase()
        : this.generateAdmissionNumber(instId);

    const existingDup = this.ctx.db
      .select({ id: schema.students.id })
      .from(schema.students)
      .where(
        and(
          eq(schema.students.institutionId, instId),
          eq(schema.students.admissionNumber, admissionNumber),
        ),
      )
      .get();
    if (existingDup) {
      throw new AppError(
        `Duplicate admission number "${admissionNumber}" already exists.`,
        'DUPLICATE_ADMISSION',
      );
    }

    const photoPath = this.savePhoto(input.photoBase64, input.photoFileName, `stu_${instId}`);
    const fullName = `${input.firstName} ${input.lastName}`.trim();
    const now = new Date().toISOString();

    const runTx = this.ctx.sqlite.transaction(() => {
      const student = this.ctx.db
        .insert(schema.students)
        .values({
          institutionId: instId,
          admissionNumber,
          registrationNumber: input.registrationNumber || null,
          admissionDateAd: input.admissionDateAd,
          admissionDateBs: input.admissionDateBs || adToBs(input.admissionDateAd),
          academicYearId: input.academicYearId,
          classId: input.classId,
          sectionId: input.sectionId ?? null,
          rollNumber: input.rollNumber ?? null,
          firstName: input.firstName,
          lastName: input.lastName,
          fullName,
          nepaliName: input.nepaliName || null,
          urduName: input.urduName || null,
          dobAd: input.dobAd,
          dobBs: input.dobBs || adToBs(input.dobAd),
          gender: input.gender,
          bloodGroup: input.bloodGroup || null,
          religion: input.religion || null,
          nationality: input.nationality,
          previousSchool: input.previousSchool || null,
          previousClass: input.previousClass || null,
          previousResult: input.previousResult || null,
          photoPath,
          address: input.address,
          phone: input.phone || null,
          email: input.email || null,
          admissionStatus: 'active',
          status: 'active',
          createdAt: now,
          updatedAt: now,
          createdBy: actor.id,
          updatedBy: actor.id,
        })
        .returning()
        .get();

      for (const g of input.guardians) {
        this.ctx.db
          .insert(schema.guardians)
          .values({
            institutionId: instId,
            studentId: student.id,
            relation: g.relation,
            fullName: g.fullName,
            nepaliName: g.nepaliName || null,
            phone: g.phone,
            emergencyPhone: g.emergencyPhone || null,
            occupation: g.occupation || null,
            address: g.address || input.address,
            email: g.email || null,
            isPrimary: g.isPrimary,
            status: 'active',
            createdAt: now,
            updatedAt: now,
            createdBy: actor.id,
            updatedBy: actor.id,
          })
          .run();
      }

      // Enrollment history record (preserved permanently)
      this.ctx.db
        .insert(schema.studentEnrollmentHistory)
        .values({
          institutionId: instId,
          studentId: student.id,
          academicYearId: input.academicYearId,
          classId: input.classId,
          sectionId: input.sectionId ?? null,
          rollNumber: input.rollNumber ?? null,
          action: 'admission',
          remarks: 'Initial student admission',
          effectiveDate: input.admissionDateAd,
          status: 'active',
          createdAt: now,
          createdBy: actor.id,
        })
        .run();

      this.writeAuditLog({
        institutionId: instId,
        userId: actor.id,
        username: actor.username,
        action: 'STUDENT_CREATED',
        module: 'students',
        recordType: 'student',
        recordId: student.id,
        newValue: { admissionNumber: student.admissionNumber, fullName: student.fullName, classId: student.classId },
      });

      return student;
    });

    return runTx();
  }

  listStudents(rawFilter?: unknown) {
    this.requirePermission('students', 'view');
    const instId = this.requireActiveInstitutionId();
    const parsed = studentFilterSchema.safeParse(rawFilter ?? {});
    if (!parsed.success) {
      throw new AppError(parsed.error.issues[0]?.message ?? 'Invalid filter', 'VALIDATION_ERROR');
    }
    const f = parsed.data;

    const conditions = [eq(schema.students.institutionId, instId)];
    if (f.classId) conditions.push(eq(schema.students.classId, f.classId));
    if (f.sectionId) conditions.push(eq(schema.students.sectionId, f.sectionId));
    if (f.academicYearId) conditions.push(eq(schema.students.academicYearId, f.academicYearId));
    if (f.admissionStatus) conditions.push(eq(schema.students.admissionStatus, f.admissionStatus));
    if (f.gender) conditions.push(eq(schema.students.gender, f.gender));
    if (f.search && f.search.length > 0) {
      const q = `%${f.search}%`;
      conditions.push(
        or(
          like(schema.students.fullName, q),
          like(schema.students.admissionNumber, q),
          like(schema.students.nepaliName, q),
          like(schema.students.phone, q),
        )!,
      );
    }

    const whereClause = and(...conditions);

    const totalRow = this.ctx.db
      .select({ count: sql<number>`count(*)` })
      .from(schema.students)
      .where(whereClause)
      .get();
    const total = totalRow?.count ?? 0;

    const offset = (f.page - 1) * f.pageSize;
    const rows = this.ctx.db
      .select({
        id: schema.students.id,
        admissionNumber: schema.students.admissionNumber,
        fullName: schema.students.fullName,
        nepaliName: schema.students.nepaliName,
        urduName: schema.students.urduName,
        gender: schema.students.gender,
        dobAd: schema.students.dobAd,
        dobBs: schema.students.dobBs,
        admissionDateAd: schema.students.admissionDateAd,
        admissionDateBs: schema.students.admissionDateBs,
        rollNumber: schema.students.rollNumber,
        phone: schema.students.phone,
        address: schema.students.address,
        photoPath: schema.students.photoPath,
        admissionStatus: schema.students.admissionStatus,
        classId: schema.students.classId,
        className: schema.classes.name,
        sectionId: schema.students.sectionId,
        sectionName: schema.sections.name,
        academicYearId: schema.students.academicYearId,
        academicYearName: schema.academicYears.name,
      })
      .from(schema.students)
      .innerJoin(schema.classes, eq(schema.students.classId, schema.classes.id))
      .leftJoin(schema.sections, eq(schema.students.sectionId, schema.sections.id))
      .innerJoin(schema.academicYears, eq(schema.students.academicYearId, schema.academicYears.id))
      .where(whereClause)
      .orderBy(desc(schema.students.id))
      .limit(f.pageSize)
      .offset(offset)
      .all();

    return {
      items: rows,
      total,
      page: f.page,
      pageSize: f.pageSize,
      totalPages: Math.max(1, Math.ceil(total / f.pageSize)),
    };
  }

  getStudentProfile(studentId: number) {
    this.requirePermission('students', 'view');
    const instId = this.requireActiveInstitutionId();

    const student = this.ctx.db
      .select({
        id: schema.students.id,
        institutionId: schema.students.institutionId,
        admissionNumber: schema.students.admissionNumber,
        registrationNumber: schema.students.registrationNumber,
        admissionDateAd: schema.students.admissionDateAd,
        admissionDateBs: schema.students.admissionDateBs,
        academicYearId: schema.students.academicYearId,
        academicYearName: schema.academicYears.name,
        classId: schema.students.classId,
        className: schema.classes.name,
        sectionId: schema.students.sectionId,
        sectionName: schema.sections.name,
        rollNumber: schema.students.rollNumber,
        firstName: schema.students.firstName,
        lastName: schema.students.lastName,
        fullName: schema.students.fullName,
        nepaliName: schema.students.nepaliName,
        urduName: schema.students.urduName,
        dobAd: schema.students.dobAd,
        dobBs: schema.students.dobBs,
        gender: schema.students.gender,
        bloodGroup: schema.students.bloodGroup,
        religion: schema.students.religion,
        nationality: schema.students.nationality,
        previousSchool: schema.students.previousSchool,
        previousClass: schema.students.previousClass,
        previousResult: schema.students.previousResult,
        photoPath: schema.students.photoPath,
        address: schema.students.address,
        phone: schema.students.phone,
        email: schema.students.email,
        admissionStatus: schema.students.admissionStatus,
        createdAt: schema.students.createdAt,
        updatedAt: schema.students.updatedAt,
      })
      .from(schema.students)
      .innerJoin(schema.classes, eq(schema.students.classId, schema.classes.id))
      .leftJoin(schema.sections, eq(schema.students.sectionId, schema.sections.id))
      .innerJoin(schema.academicYears, eq(schema.students.academicYearId, schema.academicYears.id))
      .where(and(eq(schema.students.id, studentId), eq(schema.students.institutionId, instId)))
      .get();

    if (!student) {
      throw new AppError('Student not found.', 'NOT_FOUND');
    }

    const guardians = this.ctx.db
      .select()
      .from(schema.guardians)
      .where(
        and(eq(schema.guardians.studentId, studentId), eq(schema.guardians.institutionId, instId)),
      )
      .orderBy(desc(schema.guardians.isPrimary), asc(schema.guardians.id))
      .all();

    const history = this.ctx.db
      .select({
        id: schema.studentEnrollmentHistory.id,
        action: schema.studentEnrollmentHistory.action,
        effectiveDate: schema.studentEnrollmentHistory.effectiveDate,
        rollNumber: schema.studentEnrollmentHistory.rollNumber,
        remarks: schema.studentEnrollmentHistory.remarks,
        createdAt: schema.studentEnrollmentHistory.createdAt,
        className: schema.classes.name,
        sectionName: schema.sections.name,
        academicYearName: schema.academicYears.name,
      })
      .from(schema.studentEnrollmentHistory)
      .innerJoin(schema.classes, eq(schema.studentEnrollmentHistory.classId, schema.classes.id))
      .leftJoin(schema.sections, eq(schema.studentEnrollmentHistory.sectionId, schema.sections.id))
      .innerJoin(
        schema.academicYears,
        eq(schema.studentEnrollmentHistory.academicYearId, schema.academicYears.id),
      )
      .where(
        and(
          eq(schema.studentEnrollmentHistory.studentId, studentId),
          eq(schema.studentEnrollmentHistory.institutionId, instId),
        ),
      )
      .orderBy(desc(schema.studentEnrollmentHistory.createdAt))
      .all();

    const institution = this.ctx.db
      .select()
      .from(schema.institutions)
      .where(eq(schema.institutions.id, instId))
      .get();

    return {
      student: {
        ...student,
        photoDataUrl: this.getPhotoDataUrl(student.photoPath),
      },
      guardians,
      history,
      institution,
    };
  }

  updateStudent(rawInput: unknown) {
    const actor = this.requirePermission('students', 'edit');
    const instId = this.requireActiveInstitutionId();
    const parsed = studentUpdateSchema.safeParse(rawInput);
    if (!parsed.success) {
      throw new AppError(parsed.error.issues[0]?.message ?? 'Invalid update data', 'VALIDATION_ERROR');
    }
    const input = parsed.data;

    const existing = this.ctx.db
      .select()
      .from(schema.students)
      .where(and(eq(schema.students.id, input.id), eq(schema.students.institutionId, instId)))
      .get();
    if (!existing) throw new AppError('Student not found.', 'NOT_FOUND');

    const now = new Date().toISOString();
    const firstName = input.firstName ?? existing.firstName;
    const lastName = input.lastName ?? existing.lastName;
    const fullName = `${firstName} ${lastName}`.trim();
    const photoPath = input.photoBase64
      ? this.savePhoto(input.photoBase64, input.photoFileName, `stu_${instId}`)
      : existing.photoPath;

    const runTx = this.ctx.sqlite.transaction(() => {
      const updated = this.ctx.db
        .update(schema.students)
        .set({
          firstName,
          lastName,
          fullName,
          nepaliName: input.nepaliName !== undefined ? input.nepaliName || null : existing.nepaliName,
          urduName: input.urduName !== undefined ? input.urduName || null : existing.urduName,
          dobAd: input.dobAd ?? existing.dobAd,
          dobBs: input.dobBs !== undefined ? input.dobBs || adToBs(input.dobAd ?? existing.dobAd) : existing.dobBs,
          gender: input.gender ?? existing.gender,
          bloodGroup: input.bloodGroup !== undefined ? input.bloodGroup || null : existing.bloodGroup,
          religion: input.religion !== undefined ? input.religion || null : existing.religion,
          nationality: input.nationality ?? existing.nationality,
          previousSchool: input.previousSchool !== undefined ? input.previousSchool || null : existing.previousSchool,
          previousClass: input.previousClass !== undefined ? input.previousClass || null : existing.previousClass,
          previousResult: input.previousResult !== undefined ? input.previousResult || null : existing.previousResult,
          address: input.address ?? existing.address,
          phone: input.phone !== undefined ? input.phone || null : existing.phone,
          email: input.email !== undefined ? input.email || null : existing.email,
          rollNumber: input.rollNumber !== undefined ? input.rollNumber : existing.rollNumber,
          classId: input.classId ?? existing.classId,
          sectionId: input.sectionId !== undefined ? input.sectionId : existing.sectionId,
          admissionStatus: input.admissionStatus ?? existing.admissionStatus,
          photoPath,
          updatedAt: now,
          updatedBy: actor.id,
        })
        .where(and(eq(schema.students.id, input.id), eq(schema.students.institutionId, instId)))
        .returning()
        .get();

      // Always record enrollment history when class, section, or status changes
      if (
        (input.classId && input.classId !== existing.classId) ||
        (input.sectionId !== undefined && input.sectionId !== existing.sectionId) ||
        (input.admissionStatus && input.admissionStatus !== existing.admissionStatus)
      ) {
        const action =
          input.admissionStatus && input.admissionStatus !== existing.admissionStatus
            ? input.admissionStatus === 'withdrawn'
              ? 'withdrawal'
              : input.admissionStatus === 'dropout'
                ? 'dropout'
                : input.admissionStatus === 'graduated'
                  ? 'graduation'
                  : input.admissionStatus === 'transferred'
                    ? 'transfer'
                    : 'status_change'
            : input.classId && input.classId !== existing.classId
              ? 'promotion'
              : 'section_change';

        this.ctx.db
          .insert(schema.studentEnrollmentHistory)
          .values({
            institutionId: instId,
            studentId: updated.id,
            academicYearId: updated.academicYearId,
            classId: updated.classId,
            sectionId: updated.sectionId,
            rollNumber: updated.rollNumber,
            action,
            remarks: input.remarks || `Updated from status ${existing.admissionStatus}`,
            effectiveDate: getTodayAd(),
            status: 'active',
            createdAt: now,
            createdBy: actor.id,
          })
          .run();
      }

      this.writeAuditLog({
        institutionId: instId,
        userId: actor.id,
        username: actor.username,
        action: 'STUDENT_UPDATED',
        module: 'students',
        recordType: 'student',
        recordId: updated.id,
        previousValue: {
          fullName: existing.fullName,
          classId: existing.classId,
          sectionId: existing.sectionId,
          admissionStatus: existing.admissionStatus,
        },
        newValue: {
          fullName: updated.fullName,
          classId: updated.classId,
          sectionId: updated.sectionId,
          admissionStatus: updated.admissionStatus,
        },
      });

      return updated;
    });

    return runTx();
  }

  addGuardian(studentId: number, rawInput: unknown) {
    const actor = this.requirePermission('guardians', 'create');
    const instId = this.requireActiveInstitutionId();
    const parsed = guardianInputSchema.safeParse(rawInput);
    if (!parsed.success) {
      throw new AppError(parsed.error.issues[0]?.message ?? 'Invalid guardian data', 'VALIDATION_ERROR');
    }

    const stu = this.ctx.db
      .select({ id: schema.students.id })
      .from(schema.students)
      .where(and(eq(schema.students.id, studentId), eq(schema.students.institutionId, instId)))
      .get();
    if (!stu) throw new AppError('Student not found.', 'NOT_FOUND');

    const now = new Date().toISOString();
    const created = this.ctx.db
      .insert(schema.guardians)
      .values({
        institutionId: instId,
        studentId,
        relation: parsed.data.relation,
        fullName: parsed.data.fullName,
        nepaliName: parsed.data.nepaliName || null,
        phone: parsed.data.phone,
        emergencyPhone: parsed.data.emergencyPhone || null,
        occupation: parsed.data.occupation || null,
        address: parsed.data.address || null,
        email: parsed.data.email || null,
        isPrimary: parsed.data.isPrimary,
        status: 'active',
        createdAt: now,
        updatedAt: now,
        createdBy: actor.id,
        updatedBy: actor.id,
      })
      .returning()
      .get();

    this.writeAuditLog({
      institutionId: instId,
      userId: actor.id,
      username: actor.username,
      action: 'GUARDIAN_CREATED',
      module: 'guardians',
      recordType: 'guardian',
      recordId: created.id,
      newValue: { studentId, fullName: created.fullName, relation: created.relation },
    });

    return created;
  }

  async generateStudentIdCardData(studentId: number) {
    this.requirePermission('id_cards', 'view');
    const profile = this.getStudentProfile(studentId);
    const qrPayload = JSON.stringify({
      sys: 'MY_EMS',
      inst: profile.institution?.name ?? '',
      adm: profile.student.admissionNumber,
      name: profile.student.fullName,
      cls: profile.student.className,
    });
    const qrDataUrl = await QRCode.toDataURL(qrPayload, {
      margin: 1,
      width: 180,
      errorCorrectionLevel: 'M',
    });

    return {
      ...profile,
      qrDataUrl,
    };
  }

  // ==================== AUDIT LOGS ====================

  listAuditLogs(limit = 100) {
    this.requirePermission('audit_logs', 'view');
    const instId = this.getActiveInstitutionId();
    return this.ctx.db
      .select()
      .from(schema.auditLogs)
      .where(instId ? eq(schema.auditLogs.institutionId, instId) : undefined)
      .orderBy(desc(schema.auditLogs.createdAt))
      .limit(Math.min(limit, 500))
      .all();
  }

  // ==================== BACKUP & RESTORE ====================

  listBackups() {
    this.requirePermission('backups', 'view');
    return this.ctx.db
      .select()
      .from(schema.backups)
      .orderBy(desc(schema.backups.createdAt))
      .all();
  }

  async createBackup(backupType: BackupType = 'manual', notes?: string) {
    const actor = this.requirePermission('backups', 'create');
    const instId = this.getActiveInstitutionId();
    const stamp = new Date().toISOString().replace(/[:.]/g, '-');
    const filename = `my_ems_${backupType}_${stamp}.db`;
    const filePath = path.join(this.ctx.paths.backupsDir, filename);

    // Safe online SQLite backup using better-sqlite3's native backup API
    await this.ctx.sqlite.backup(filePath);

    const fileBuffer = fs.readFileSync(filePath);
    const checksum = computeSha256(fileBuffer);
    const sizeBytes = fileBuffer.length;
    const now = new Date().toISOString();

    const record = this.ctx.db
      .insert(schema.backups)
      .values({
        institutionId: instId,
        filename,
        filePath,
        sizeBytes,
        checksumSha256: checksum,
        backupType,
        verified: true,
        notes: notes ?? null,
        createdAt: now,
        createdBy: actor.id,
      })
      .returning()
      .get();

    this.writeAuditLog({
      institutionId: instId,
      userId: actor.id,
      username: actor.username,
      action: 'BACKUP_CREATED',
      module: 'backups',
      recordType: 'backup',
      recordId: record.id,
      newValue: { filename, sizeBytes, backupType },
    });

    return record;
  }

  verifyBackup(backupId: number) {
    this.requirePermission('backups', 'view');
    const row = this.ctx.db
      .select()
      .from(schema.backups)
      .where(eq(schema.backups.id, backupId))
      .get();
    if (!row) throw new AppError('Backup record not found.', 'NOT_FOUND');
    if (!fs.existsSync(row.filePath)) {
      return { valid: false, reason: 'Backup file missing from disk.' };
    }
    const checksum = computeSha256(fs.readFileSync(row.filePath));
    const matches = checksum === row.checksumSha256;
    return { valid: matches, checksum, expected: row.checksumSha256 };
  }

  async restoreBackup(backupId: number, onReopen: () => DatabaseContext) {
    const actor = this.requirePermission('backups', 'approve');
    const instId = this.getActiveInstitutionId();

    const row = this.ctx.db
      .select()
      .from(schema.backups)
      .where(eq(schema.backups.id, backupId))
      .get();
    if (!row) throw new AppError('Backup record not found.', 'NOT_FOUND');
    if (!fs.existsSync(row.filePath)) {
      throw new AppError('Backup file missing from disk.', 'FILE_NOT_FOUND');
    }

    const checksum = computeSha256(fs.readFileSync(row.filePath));
    if (checksum !== row.checksumSha256) {
      throw new AppError('Backup checksum verification failed! Restore aborted.', 'CHECKSUM_MISMATCH');
    }

    // Mandatory pre-restore safety backup before modifying current DB
    await this.createBackup('pre_restore', `Safety backup before restoring ${row.filename}`);

    const dbPath = this.ctx.paths.dbPath;
    this.ctx.sqlite.close();

    // Remove WAL/SHM sidecars if present before replacing DB file
    for (const suffix of ['-wal', '-shm']) {
      const sidecar = `${dbPath}${suffix}`;
      if (fs.existsSync(sidecar)) fs.unlinkSync(sidecar);
    }

    fs.copyFileSync(row.filePath, dbPath);
    this.ctx = onReopen();

    this.writeAuditLog({
      institutionId: instId,
      userId: actor.id,
      username: actor.username,
      action: 'BACKUP_RESTORED',
      module: 'backups',
      recordType: 'backup',
      recordId: backupId,
      newValue: { restoredFrom: row.filename },
    });

    return { restored: true, filename: row.filename };
  }
}
