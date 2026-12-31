import QRCode from 'qrcode';
import {
  INITIAL_ROLES,
  MADRASA_SUBJECT_TEMPLATES,
  PERMISSION_ACTIONS,
  PERMISSION_MODULES,
  SCHOOL_SUBJECT_TEMPLATES,
  type BackupType,
  type IpcResult,
  type Language,
  type PermissionAction,
  type PermissionModule,
  type SessionUser,
  type SystemRoleCode,
} from '@shared/types';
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
} from '@shared/validation';
import { adToBs, getTodayAd } from '@shared/date-utils';

const STORAGE_KEY = 'my_ems_web_store_v1';
const BACKUP_PREFIX = 'my_ems_web_backup_';
const SESSION_KEY = 'my_ems_web_session_v1';

class AppError extends Error {
  constructor(
    message: string,
    public readonly code: string = 'APP_ERROR',
  ) {
    super(message);
    this.name = 'AppError';
  }
}

const ROLE_DEFAULT_PERMISSIONS: Record<SystemRoleCode, string[]> = {
  super_admin: ['*:*'],
  institution_admin: [
    'dashboard:view', 'dashboard:report',
    'institutions:view', 'institutions:edit',
    'users:view', 'users:create', 'users:edit', 'users:delete',
    'roles:view',
    'audit_logs:view', 'audit_logs:report',
    'academic_years:*',
    'classes:*',
    'sections:*',
    'subjects:*',
    'students:*',
    'guardians:*',
    'id_cards:*',
    'backups:view', 'backups:create', 'backups:approve',
    'settings:*',
    'reports:*',
  ],
  principal: [
    'dashboard:view', 'dashboard:report',
    'institutions:view', 'institutions:edit',
    'users:view',
    'roles:view',
    'audit_logs:view',
    'academic_years:view', 'academic_years:create', 'academic_years:edit', 'academic_years:approve',
    'classes:view', 'classes:create', 'classes:edit',
    'sections:view', 'sections:create', 'sections:edit',
    'subjects:view', 'subjects:create', 'subjects:edit',
    'students:view', 'students:create', 'students:edit', 'students:approve', 'students:print', 'students:report',
    'guardians:view', 'guardians:create', 'guardians:edit',
    'id_cards:view', 'id_cards:print',
    'backups:view', 'backups:create',
    'settings:view',
    'reports:view', 'reports:print', 'reports:report',
  ],
  vice_principal: [
    'dashboard:view',
    'academic_years:view',
    'classes:view', 'classes:create', 'classes:edit',
    'sections:view', 'sections:create', 'sections:edit',
    'subjects:view', 'subjects:create', 'subjects:edit',
    'students:view', 'students:create', 'students:edit', 'students:print', 'students:report',
    'guardians:view', 'guardians:create', 'guardians:edit',
    'id_cards:view', 'id_cards:print',
    'reports:view', 'reports:print',
  ],
  accountant: [
    'dashboard:view',
    'students:view', 'students:report',
    'guardians:view',
    'reports:view', 'reports:print', 'reports:report',
  ],
  teacher: [
    'dashboard:view',
    'classes:view',
    'sections:view',
    'subjects:view',
    'students:view',
    'guardians:view',
    'id_cards:view',
  ],
  exam_controller: [
    'dashboard:view',
    'academic_years:view',
    'classes:view',
    'sections:view',
    'subjects:view', 'subjects:create', 'subjects:edit',
    'students:view', 'students:print', 'students:report',
    'reports:view', 'reports:print', 'reports:report',
  ],
  hr_manager: [
    'dashboard:view',
    'users:view',
    'reports:view', 'reports:print',
  ],
  librarian: ['dashboard:view', 'students:view', 'classes:view'],
  receptionist: [
    'dashboard:view',
    'classes:view',
    'sections:view',
    'students:view', 'students:create', 'students:print',
    'guardians:view', 'guardians:create', 'guardians:edit',
    'id_cards:view', 'id_cards:print',
  ],
  transport_manager: ['dashboard:view', 'students:view', 'classes:view'],
  hostel_warden: ['dashboard:view', 'students:view', 'guardians:view', 'classes:view'],
};

interface DbStore {
  nextId: number;
  institutions: any[];
  roles: any[];
  users: any[];
  auditLogs: any[];
  academicYears: any[];
  classes: any[];
  sections: any[];
  subjects: any[];
  students: any[];
  guardians: any[];
  enrollmentHistory: any[];
  backups: any[];
}

function createInitialStore(): DbStore {
  const now = new Date().toISOString();
  const roles = INITIAL_ROLES.map((r, idx) => ({
    id: idx + 1,
    code: r.code,
    nameEn: r.nameEn,
    nameNe: r.nameNe,
    nameUr: r.nameUr,
    description: r.description,
    isSystem: r.isSystem,
    status: 'active',
    createdAt: now,
    updatedAt: now,
  }));

  return {
    nextId: roles.length + 1,
    institutions: [],
    roles,
    users: [],
    auditLogs: [],
    academicYears: [],
    classes: [],
    sections: [],
    subjects: [],
    students: [],
    guardians: [],
    enrollmentHistory: [],
    backups: [],
  };
}

function expandRolePermissions(roleCode: SystemRoleCode): string[] {
  const grants = ROLE_DEFAULT_PERMISSIONS[roleCode] ?? [];
  const allPerms: string[] = [];
  for (const mod of PERMISSION_MODULES) {
    for (const act of PERMISSION_ACTIONS) {
      allPerms.push(`${mod}:${act}`);
    }
  }
  const set = new Set<string>();
  for (const g of grants) {
    const [mod, act] = g.split(':');
    if (mod === '*' && act === '*') {
      for (const p of allPerms) set.add(p);
    } else if (act === '*') {
      for (const p of allPerms) {
        if (p.startsWith(`${mod}:`)) set.add(p);
      }
    } else {
      set.add(g);
    }
  }
  return Array.from(set);
}

async function computeSha256Hex(text: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(text);
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const digest = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  // Fallback hash for non-secure contexts
  let h1 = 0xdeadbeef ^ data.length;
  let h2 = 0x41c6ce57 ^ data.length;
  for (let i = 0; i < data.length; i++) {
    const ch = data[i];
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (h2 >>> 0).toString(16).padStart(8, '0') + (h1 >>> 0).toString(16).padStart(8, '0');
}

function randomSalt(): string {
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    const arr = new Uint8Array(16);
    crypto.getRandomValues(arr);
    return Array.from(arr)
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  return Math.random().toString(16).slice(2) + Date.now().toString(16);
}

async function hashPassword(password: string): Promise<{ hash: string; salt: string }> {
  const salt = randomSalt();
  const hash = await computeSha256Hex(`${salt}:${password}`);
  return { hash, salt };
}

async function verifyPassword(password: string, hash: string, salt: string): Promise<boolean> {
  const derived = await computeSha256Hex(`${salt}:${password}`);
  return derived === hash;
}

function wrap<T>(fn: () => T | Promise<T>): Promise<IpcResult<T>> {
  return Promise.resolve()
    .then(fn)
    .then((data) => ({ ok: true, data }))
    .catch((err: unknown) => {
      if (err instanceof AppError) {
        return { ok: false, error: err.message, code: err.code };
      }
      const message = err instanceof Error ? err.message : 'Unexpected error';
      return { ok: false, error: message, code: 'INTERNAL_ERROR' };
    });
}

class WebEmsService {
  private store: DbStore;
  private currentUser: SessionUser | null = null;
  private activeInstitutionId: number | null = null;

  constructor() {
    this.store = this.loadStore();
    this.restoreSession();
  }

  private loadStore(): DbStore {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as DbStore;
        if (parsed && Array.isArray(parsed.roles) && Array.isArray(parsed.institutions)) {
          return parsed;
        }
      }
    } catch {
      // ignore corrupted storage
    }
    const fresh = createInitialStore();
    this.saveStore(fresh);
    return fresh;
  }

  private saveStore(store: DbStore = this.store) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  }

  private persistSession() {
    if (this.currentUser) {
      localStorage.setItem(
        SESSION_KEY,
        JSON.stringify({
          userId: this.currentUser.id,
          activeInstitutionId: this.activeInstitutionId,
        }),
      );
    } else {
      localStorage.removeItem(SESSION_KEY);
    }
  }

  private restoreSession() {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      if (!raw) return;
      const { userId, activeInstitutionId } = JSON.parse(raw) as {
        userId: number;
        activeInstitutionId: number | null;
      };
      const userRow = this.store.users.find((u) => u.id === userId && u.status === 'active');
      if (!userRow) return;
      const roleRow = this.store.roles.find((r) => r.id === userRow.roleId);
      if (!roleRow) return;
      this.currentUser = this.toSessionUser(userRow, roleRow);
      this.activeInstitutionId = activeInstitutionId ?? userRow.institutionId ?? null;
    } catch {
      localStorage.removeItem(SESSION_KEY);
    }
  }

  private allocId(): number {
    const id = this.store.nextId++;
    return id;
  }

  private toSessionUser(userRow: any, roleRow: any): SessionUser {
    return {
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
      permissions: expandRolePermissions(roleRow.code as SystemRoleCode),
    };
  }

  private getActiveInstitutionId(): number | null {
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
      throw new AppError(`Permission denied: requires ${key}`, 'FORBIDDEN');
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
    this.store.auditLogs.push({
      id: this.allocId(),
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
    });
  }

  // ==================== SYSTEM ====================

  getBootstrapStatus() {
    const needsSetup = this.store.institutions.length === 0 || this.store.users.length === 0;
    const activeInstId = this.getActiveInstitutionId();
    const activeInstitution = activeInstId
      ? this.store.institutions.find((i) => i.id === activeInstId) ?? null
      : null;

    return {
      needsSetup,
      institutionCount: this.store.institutions.length,
      userCount: this.store.users.length,
      currentUser: this.currentUser,
      activeInstitution,
      dbPath: 'browser://localStorage',
    };
  }

  async completeSetup(rawInput: unknown) {
    const parsed = setupWizardSchema.safeParse(rawInput);
    if (!parsed.success) {
      throw new AppError(parsed.error.issues[0]?.message ?? 'Invalid setup data', 'VALIDATION_ERROR');
    }
    if (this.store.institutions.length > 0) {
      throw new AppError('System is already initialized.', 'ALREADY_INITIALIZED');
    }
    const superAdminRole = this.store.roles.find((r) => r.code === 'super_admin');
    if (!superAdminRole) {
      throw new AppError('System roles missing.', 'DB_ERROR');
    }

    const input = parsed.data;
    const now = new Date().toISOString();
    const { hash, salt } = await hashPassword(input.admin.password);

    const inst = {
      id: this.allocId(),
      name: input.institution.name,
      type: input.institution.type,
      logoPath: null,
      stampPath: null,
      signaturePath: null,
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
      createdBy: null,
      updatedBy: null,
    };
    this.store.institutions.push(inst);

    const userRow = {
      id: this.allocId(),
      institutionId: inst.id,
      roleId: superAdminRole.id,
      username: input.admin.username,
      fullName: input.admin.fullName,
      email: input.admin.email || null,
      phone: input.admin.phone || null,
      passwordHash: hash,
      passwordSalt: salt,
      language: input.institution.defaultLanguage,
      mustChangePassword: false,
      lastLoginAt: now,
      status: 'active',
      createdAt: now,
      updatedAt: now,
      createdBy: null,
      updatedBy: null,
    };
    this.store.users.push(userRow);

    this.store.academicYears.push({
      id: this.allocId(),
      institutionId: inst.id,
      name: input.academicYear.name,
      startDateAd: input.academicYear.startDateAd,
      endDateAd: input.academicYear.endDateAd,
      startDateBs: input.academicYear.startDateBs || adToBs(input.academicYear.startDateAd),
      endDateBs: input.academicYear.endDateBs || adToBs(input.academicYear.endDateAd),
      isCurrent: true,
      isClosed: false,
      status: 'active',
      createdAt: now,
      updatedAt: now,
      createdBy: userRow.id,
      updatedBy: userRow.id,
    });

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
        const dup = this.store.subjects.some(
          (s) => s.institutionId === inst.id && s.code === tpl.code,
        );
        if (!dup) {
          this.store.subjects.push({
            id: this.allocId(),
            institutionId: inst.id,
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
            createdBy: userRow.id,
            updatedBy: userRow.id,
          });
        }
      }
    }

    this.writeAuditLog({
      institutionId: inst.id,
      userId: userRow.id,
      username: userRow.username,
      action: 'SYSTEM_SETUP',
      module: 'institutions',
      recordType: 'institution',
      recordId: inst.id,
      newValue: {
        institutionName: inst.name,
        institutionType: inst.type,
        academicYear: input.academicYear.name,
      },
    });

    this.currentUser = this.toSessionUser(userRow, superAdminRole);
    this.activeInstitutionId = inst.id;
    this.saveStore();
    this.persistSession();

    return { user: this.currentUser, institution: inst };
  }

  // ==================== AUTH ====================

  async login(rawInput: unknown) {
    const parsed = loginSchema.safeParse(rawInput);
    if (!parsed.success) {
      throw new AppError(parsed.error.issues[0]?.message ?? 'Invalid login input', 'VALIDATION_ERROR');
    }
    const { username, password } = parsed.data;
    const userRow = this.store.users.find((u) => u.username === username && u.status === 'active');
    if (!userRow || !(await verifyPassword(password, userRow.passwordHash, userRow.passwordSalt))) {
      throw new AppError('Invalid username or password.', 'INVALID_CREDENTIALS');
    }
    const roleRow = this.store.roles.find((r) => r.id === userRow.roleId);
    if (!roleRow) throw new AppError('Assigned role not found.', 'ROLE_ERROR');

    const now = new Date().toISOString();
    userRow.lastLoginAt = now;
    userRow.updatedAt = now;

    this.currentUser = this.toSessionUser(userRow, roleRow);
    this.activeInstitutionId = userRow.institutionId ?? this.store.institutions[0]?.id ?? null;

    this.writeAuditLog({
      institutionId: this.activeInstitutionId,
      userId: userRow.id,
      username: userRow.username,
      action: 'USER_LOGIN',
      module: 'auth',
      recordType: 'user',
      recordId: userRow.id,
    });

    this.saveStore();
    this.persistSession();

    const activeInstitution = this.activeInstitutionId
      ? this.store.institutions.find((i) => i.id === this.activeInstitutionId) ?? null
      : null;

    return { user: this.currentUser, activeInstitution };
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
      this.saveStore();
    }
    this.currentUser = null;
    this.activeInstitutionId = null;
    this.persistSession();
    return { loggedOut: true };
  }

  async changePassword(rawInput: unknown) {
    const user = this.requireSession();
    const parsed = changePasswordSchema.safeParse(rawInput);
    if (!parsed.success) {
      throw new AppError(parsed.error.issues[0]?.message ?? 'Invalid password input', 'VALIDATION_ERROR');
    }
    const row = this.store.users.find((u) => u.id === user.id);
    if (!row || !(await verifyPassword(parsed.data.currentPassword, row.passwordHash, row.passwordSalt))) {
      throw new AppError('Current password is incorrect.', 'INVALID_PASSWORD');
    }
    const { hash, salt } = await hashPassword(parsed.data.newPassword);
    row.passwordHash = hash;
    row.passwordSalt = salt;
    row.mustChangePassword = false;
    row.updatedAt = new Date().toISOString();
    row.updatedBy = user.id;

    this.writeAuditLog({
      institutionId: this.getActiveInstitutionId(),
      userId: user.id,
      username: user.username,
      action: 'PASSWORD_CHANGED',
      module: 'auth',
      recordType: 'user',
      recordId: user.id,
    });
    this.saveStore();
    return { changed: true };
  }

  setUserLanguage(language: Language) {
    const user = this.requireSession();
    if (!['ne', 'en', 'ur'].includes(language)) {
      throw new AppError('Unsupported language', 'VALIDATION_ERROR');
    }
    const row = this.store.users.find((u) => u.id === user.id);
    if (row) {
      row.language = language;
      row.updatedAt = new Date().toISOString();
      row.updatedBy = user.id;
    }
    this.currentUser = { ...user, language };
    this.saveStore();
    return { language };
  }

  // ==================== INSTITUTIONS ====================

  listInstitutions() {
    const user = this.requireSession();
    if (user.roleCode === 'super_admin') {
      return [...this.store.institutions].sort((a, b) => a.id - b.id);
    }
    if (!user.institutionId) return [];
    return this.store.institutions.filter((i) => i.id === user.institutionId);
  }

  switchInstitution(institutionId: number) {
    const user = this.requireSession();
    if (user.roleCode !== 'super_admin' && user.institutionId !== institutionId) {
      throw new AppError('Cannot access another institution.', 'FORBIDDEN');
    }
    const inst = this.store.institutions.find((i) => i.id === institutionId);
    if (!inst) throw new AppError('Institution not found.', 'NOT_FOUND');
    this.activeInstitutionId = inst.id;
    this.persistSession();
    return inst;
  }

  createInstitution(rawInput: unknown) {
    const user = this.requirePermission('institutions', 'create');
    const parsed = createInstitutionSchema.safeParse(rawInput);
    if (!parsed.success) {
      throw new AppError(parsed.error.issues[0]?.message ?? 'Invalid institution data', 'VALIDATION_ERROR');
    }
    const now = new Date().toISOString();
    const created = {
      id: this.allocId(),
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
    };
    this.store.institutions.push(created);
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
    this.saveStore();
    return created;
  }

  // ==================== DASHBOARD ====================

  getDashboardStats() {
    this.requirePermission('dashboard', 'view');
    const instId = this.requireActiveInstitutionId();
    const institution = this.store.institutions.find((i) => i.id === instId) ?? null;
    const instStudents = this.store.students.filter((s) => s.institutionId === instId);
    const activeStudentsList = instStudents.filter((s) => s.admissionStatus === 'active');
    const todayAd = getTodayAd();

    const recentActivities = this.store.auditLogs
      .filter((a) => a.institutionId === instId)
      .slice(-10)
      .reverse();

    const currentAcademicYear =
      this.store.academicYears.find((y) => y.institutionId === instId && y.isCurrent) ?? null;

    const lastBackup =
      this.store.backups.length > 0
        ? [...this.store.backups].sort((a, b) => b.createdAt.localeCompare(a.createdAt))[0]
        : null;

    return {
      institution,
      currentAcademicYear,
      totalStudents: instStudents.length,
      activeStudents: activeStudentsList.length,
      newAdmissionsToday: instStudents.filter((s) => s.admissionDateAd === todayAd).length,
      maleStudents: activeStudentsList.filter((s) => s.gender === 'male').length,
      femaleStudents: activeStudentsList.filter((s) => s.gender === 'female').length,
      totalClasses: this.store.classes.filter((c) => c.institutionId === instId && c.status === 'active').length,
      totalSections: this.store.sections.filter((s) => s.institutionId === instId && s.status === 'active').length,
      totalSubjects: this.store.subjects.filter((s) => s.institutionId === instId && s.status === 'active').length,
      totalUsers: this.store.users.filter((u) => u.institutionId === instId && u.status === 'active').length,
      lastBackup,
      recentActivities,
    };
  }

  // ==================== USERS & ROLES ====================

  listRoles() {
    this.requirePermission('roles', 'view');
    return [...this.store.roles].sort((a, b) => a.id - b.id);
  }

  listUsers() {
    this.requirePermission('users', 'view');
    const instId = this.getActiveInstitutionId();
    return this.store.users
      .filter((u) => (!instId ? true : u.institutionId === instId))
      .map((u) => {
        const role = this.store.roles.find((r) => r.id === u.roleId);
        return {
          id: u.id,
          institutionId: u.institutionId,
          username: u.username,
          fullName: u.fullName,
          email: u.email,
          phone: u.phone,
          language: u.language,
          status: u.status,
          lastLoginAt: u.lastLoginAt,
          createdAt: u.createdAt,
          roleCode: role?.code ?? 'teacher',
          roleNameEn: role?.nameEn ?? '',
          roleNameNe: role?.nameNe ?? '',
          roleNameUr: role?.nameUr ?? '',
        };
      })
      .sort((a, b) => a.id - b.id);
  }

  async createUser(rawInput: unknown) {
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

    const role = this.store.roles.find((r) => r.code === input.roleCode);
    if (!role) throw new AppError('Role not found.', 'NOT_FOUND');

    if (this.store.users.some((u) => u.username === input.username)) {
      throw new AppError(`Username "${input.username}" is already taken.`, 'DUPLICATE');
    }

    const { hash, salt } = await hashPassword(input.password);
    const now = new Date().toISOString();
    const created = {
      id: this.allocId(),
      institutionId: targetInstId,
      roleId: role.id,
      username: input.username,
      fullName: input.fullName,
      email: input.email || null,
      phone: input.phone || null,
      passwordHash: hash,
      passwordSalt: salt,
      language: input.language,
      mustChangePassword: false,
      lastLoginAt: null,
      status: 'active',
      createdAt: now,
      updatedAt: now,
      createdBy: actor.id,
      updatedBy: actor.id,
    };
    this.store.users.push(created);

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
    this.saveStore();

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
    return this.store.academicYears
      .filter((y) => y.institutionId === instId)
      .sort((a, b) => Number(b.isCurrent) - Number(a.isCurrent) || b.startDateAd.localeCompare(a.startDateAd));
  }

  createAcademicYear(rawInput: unknown) {
    const actor = this.requirePermission('academic_years', 'create');
    const instId = this.requireActiveInstitutionId();
    const parsed = academicYearSchema.safeParse(rawInput);
    if (!parsed.success) {
      throw new AppError(parsed.error.issues[0]?.message ?? 'Invalid academic year data', 'VALIDATION_ERROR');
    }
    const input = parsed.data;
    if (this.store.academicYears.some((y) => y.institutionId === instId && y.name === input.name)) {
      throw new AppError(`Academic year "${input.name}" already exists.`, 'DUPLICATE');
    }

    const now = new Date().toISOString();
    if (input.isCurrent) {
      for (const y of this.store.academicYears) {
        if (y.institutionId === instId) {
          y.isCurrent = false;
          y.updatedAt = now;
          y.updatedBy = actor.id;
        }
      }
    }

    const created = {
      id: this.allocId(),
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
    };
    this.store.academicYears.push(created);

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
    this.saveStore();
    return created;
  }

  // ==================== CLASSES & SECTIONS ====================

  listClasses() {
    this.requirePermission('classes', 'view');
    const instId = this.requireActiveInstitutionId();
    const classRows = this.store.classes
      .filter((c) => c.institutionId === instId && c.status === 'active')
      .sort((a, b) => a.displayOrder - b.displayOrder || a.name.localeCompare(b.name));
    const sectionRows = this.store.sections
      .filter((s) => s.institutionId === instId && s.status === 'active')
      .sort((a, b) => a.name.localeCompare(b.name));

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
    if (this.store.classes.some((c) => c.institutionId === instId && c.name === input.name)) {
      throw new AppError(`Class "${input.name}" already exists.`, 'DUPLICATE');
    }

    const now = new Date().toISOString();
    const created = {
      id: this.allocId(),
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
    };
    this.store.classes.push(created);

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
    this.saveStore();
    return created;
  }

  createSection(rawInput: unknown) {
    const actor = this.requirePermission('sections', 'create');
    const instId = this.requireActiveInstitutionId();
    const parsed = sectionSchema.safeParse(rawInput);
    if (!parsed.success) {
      throw new AppError(parsed.error.issues[0]?.message ?? 'Invalid section data', 'VALIDATION_ERROR');
    }
    const input = parsed.data;
    const cls = this.store.classes.find((c) => c.id === input.classId && c.institutionId === instId);
    if (!cls) throw new AppError('Class not found in this institution.', 'NOT_FOUND');

    if (this.store.sections.some((s) => s.classId === input.classId && s.name === input.name)) {
      throw new AppError(`Section "${input.name}" already exists in this class.`, 'DUPLICATE');
    }

    const now = new Date().toISOString();
    const created = {
      id: this.allocId(),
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
    };
    this.store.sections.push(created);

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
    this.saveStore();
    return created;
  }

  // ==================== SUBJECTS ====================

  listSubjects() {
    this.requirePermission('subjects', 'view');
    const instId = this.requireActiveInstitutionId();
    return this.store.subjects
      .filter((s) => s.institutionId === instId && s.status === 'active')
      .sort((a, b) => a.track.localeCompare(b.track) || a.name.localeCompare(b.name));
  }

  createSubject(rawInput: unknown) {
    const actor = this.requirePermission('subjects', 'create');
    const instId = this.requireActiveInstitutionId();
    const parsed = subjectSchema.safeParse(rawInput);
    if (!parsed.success) {
      throw new AppError(parsed.error.issues[0]?.message ?? 'Invalid subject data', 'VALIDATION_ERROR');
    }
    const input = parsed.data;
    const code = input.code.toUpperCase();
    if (this.store.subjects.some((s) => s.institutionId === instId && s.code === code)) {
      throw new AppError(`Subject code "${code}" already exists.`, 'DUPLICATE');
    }

    const now = new Date().toISOString();
    const created = {
      id: this.allocId(),
      institutionId: instId,
      name: input.name,
      nameNe: input.nameNe || null,
      nameUr: input.nameUr || null,
      code,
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
    };
    this.store.subjects.push(created);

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
    this.saveStore();
    return created;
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
      const exists = this.store.subjects.some(
        (s) => s.institutionId === instId && s.code === tpl.code,
      );
      if (!exists) {
        this.store.subjects.push({
          id: this.allocId(),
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
        });
        inserted++;
      }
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
    this.saveStore();
    return { inserted };
  }

  // ==================== STUDENTS & GUARDIANS ====================

  private generateAdmissionNumber(institutionId: number): string {
    const year = new Date().getFullYear();
    const prefix = `ADM-${year}-`;
    let maxSeq = 0;
    for (const s of this.store.students) {
      if (s.institutionId === institutionId && s.admissionNumber.startsWith(prefix)) {
        const num = Number.parseInt(s.admissionNumber.slice(prefix.length), 10);
        if (!Number.isNaN(num) && num > maxSeq) maxSeq = num;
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

    if (!this.store.academicYears.some((y) => y.id === input.academicYearId && y.institutionId === instId)) {
      throw new AppError('Academic year not found in this institution.', 'NOT_FOUND');
    }
    if (!this.store.classes.some((c) => c.id === input.classId && c.institutionId === instId)) {
      throw new AppError('Class not found in this institution.', 'NOT_FOUND');
    }
    if (
      input.sectionId &&
      !this.store.sections.some(
        (s) => s.id === input.sectionId && s.classId === input.classId && s.institutionId === instId,
      )
    ) {
      throw new AppError('Section not found in selected class.', 'NOT_FOUND');
    }

    const admissionNumber =
      input.admissionNumber && input.admissionNumber.length > 0
        ? input.admissionNumber.toUpperCase()
        : this.generateAdmissionNumber(instId);

    if (
      this.store.students.some(
        (s) => s.institutionId === instId && s.admissionNumber === admissionNumber,
      )
    ) {
      throw new AppError(`Duplicate admission number "${admissionNumber}" already exists.`, 'DUPLICATE_ADMISSION');
    }

    const fullName = `${input.firstName} ${input.lastName}`.trim();
    const now = new Date().toISOString();
    const student = {
      id: this.allocId(),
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
      photoPath: null,
      photoDataUrl: input.photoBase64 || null,
      address: input.address,
      phone: input.phone || null,
      email: input.email || null,
      admissionStatus: 'active',
      status: 'active',
      createdAt: now,
      updatedAt: now,
      createdBy: actor.id,
      updatedBy: actor.id,
    };
    this.store.students.push(student);

    for (const g of input.guardians) {
      this.store.guardians.push({
        id: this.allocId(),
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
      });
    }

    this.store.enrollmentHistory.push({
      id: this.allocId(),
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
    });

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
    this.saveStore();
    return student;
  }

  listStudents(rawFilter?: unknown) {
    this.requirePermission('students', 'view');
    const instId = this.requireActiveInstitutionId();
    const parsed = studentFilterSchema.safeParse(rawFilter ?? {});
    if (!parsed.success) {
      throw new AppError(parsed.error.issues[0]?.message ?? 'Invalid filter', 'VALIDATION_ERROR');
    }
    const f = parsed.data;
    const q = f.search?.toLowerCase() ?? '';

    const filtered = this.store.students
      .filter((s) => {
        if (s.institutionId !== instId) return false;
        if (f.classId && s.classId !== f.classId) return false;
        if (f.sectionId && s.sectionId !== f.sectionId) return false;
        if (f.academicYearId && s.academicYearId !== f.academicYearId) return false;
        if (f.admissionStatus && s.admissionStatus !== f.admissionStatus) return false;
        if (f.gender && s.gender !== f.gender) return false;
        if (q) {
          const hit =
            s.fullName.toLowerCase().includes(q) ||
            s.admissionNumber.toLowerCase().includes(q) ||
            (s.nepaliName ?? '').toLowerCase().includes(q) ||
            (s.phone ?? '').toLowerCase().includes(q);
          if (!hit) return false;
        }
        return true;
      })
      .sort((a, b) => b.id - a.id);

    const total = filtered.length;
    const offset = (f.page - 1) * f.pageSize;
    const items = filtered.slice(offset, offset + f.pageSize).map((s) => ({
      id: s.id,
      admissionNumber: s.admissionNumber,
      fullName: s.fullName,
      nepaliName: s.nepaliName,
      urduName: s.urduName,
      gender: s.gender,
      dobAd: s.dobAd,
      dobBs: s.dobBs,
      admissionDateAd: s.admissionDateAd,
      admissionDateBs: s.admissionDateBs,
      rollNumber: s.rollNumber,
      phone: s.phone,
      address: s.address,
      photoPath: s.photoPath,
      admissionStatus: s.admissionStatus,
      classId: s.classId,
      className: this.store.classes.find((c) => c.id === s.classId)?.name ?? '',
      sectionId: s.sectionId,
      sectionName: this.store.sections.find((sec) => sec.id === s.sectionId)?.name ?? null,
      academicYearId: s.academicYearId,
      academicYearName: this.store.academicYears.find((y) => y.id === s.academicYearId)?.name ?? '',
    }));

    return {
      items,
      total,
      page: f.page,
      pageSize: f.pageSize,
      totalPages: Math.max(1, Math.ceil(total / f.pageSize)),
    };
  }

  getStudentProfile(studentId: number) {
    this.requirePermission('students', 'view');
    const instId = this.requireActiveInstitutionId();
    const s = this.store.students.find((x) => x.id === studentId && x.institutionId === instId);
    if (!s) throw new AppError('Student not found.', 'NOT_FOUND');

    const guardians = this.store.guardians
      .filter((g) => g.studentId === studentId && g.institutionId === instId)
      .sort((a, b) => Number(b.isPrimary) - Number(a.isPrimary) || a.id - b.id);

    const history = this.store.enrollmentHistory
      .filter((h) => h.studentId === studentId && h.institutionId === instId)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      .map((h) => ({
        id: h.id,
        action: h.action,
        effectiveDate: h.effectiveDate,
        rollNumber: h.rollNumber,
        remarks: h.remarks,
        createdAt: h.createdAt,
        className: this.store.classes.find((c) => c.id === h.classId)?.name ?? '',
        sectionName: this.store.sections.find((sec) => sec.id === h.sectionId)?.name ?? null,
        academicYearName: this.store.academicYears.find((y) => y.id === h.academicYearId)?.name ?? '',
      }));

    const institution = this.store.institutions.find((i) => i.id === instId) ?? null;

    return {
      student: {
        ...s,
        className: this.store.classes.find((c) => c.id === s.classId)?.name ?? '',
        sectionName: this.store.sections.find((sec) => sec.id === s.sectionId)?.name ?? null,
        academicYearName: this.store.academicYears.find((y) => y.id === s.academicYearId)?.name ?? '',
        photoDataUrl: s.photoDataUrl ?? null,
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
    const existing = this.store.students.find((s) => s.id === input.id && s.institutionId === instId);
    if (!existing) throw new AppError('Student not found.', 'NOT_FOUND');

    const prev = {
      fullName: existing.fullName,
      classId: existing.classId,
      sectionId: existing.sectionId,
      admissionStatus: existing.admissionStatus,
    };

    const now = new Date().toISOString();
    const firstName = input.firstName ?? existing.firstName;
    const lastName = input.lastName ?? existing.lastName;
    const dobAd = input.dobAd ?? existing.dobAd;

    existing.firstName = firstName;
    existing.lastName = lastName;
    existing.fullName = `${firstName} ${lastName}`.trim();
    if (input.nepaliName !== undefined) existing.nepaliName = input.nepaliName || null;
    if (input.urduName !== undefined) existing.urduName = input.urduName || null;
    existing.dobAd = dobAd;
    if (input.dobBs !== undefined) existing.dobBs = input.dobBs || adToBs(dobAd);
    if (input.gender !== undefined) existing.gender = input.gender;
    if (input.bloodGroup !== undefined) existing.bloodGroup = input.bloodGroup || null;
    if (input.religion !== undefined) existing.religion = input.religion || null;
    if (input.nationality !== undefined) existing.nationality = input.nationality;
    if (input.previousSchool !== undefined) existing.previousSchool = input.previousSchool || null;
    if (input.previousClass !== undefined) existing.previousClass = input.previousClass || null;
    if (input.previousResult !== undefined) existing.previousResult = input.previousResult || null;
    if (input.address !== undefined) existing.address = input.address;
    if (input.phone !== undefined) existing.phone = input.phone || null;
    if (input.email !== undefined) existing.email = input.email || null;
    if (input.rollNumber !== undefined) existing.rollNumber = input.rollNumber;
    if (input.classId !== undefined) existing.classId = input.classId;
    if (input.sectionId !== undefined) existing.sectionId = input.sectionId;
    if (input.admissionStatus !== undefined) existing.admissionStatus = input.admissionStatus;
    if (input.photoBase64) existing.photoDataUrl = input.photoBase64;
    existing.updatedAt = now;
    existing.updatedBy = actor.id;

    if (
      (input.classId && input.classId !== prev.classId) ||
      (input.sectionId !== undefined && input.sectionId !== prev.sectionId) ||
      (input.admissionStatus && input.admissionStatus !== prev.admissionStatus)
    ) {
      const action =
        input.admissionStatus && input.admissionStatus !== prev.admissionStatus
          ? input.admissionStatus === 'withdrawn'
            ? 'withdrawal'
            : input.admissionStatus === 'dropout'
              ? 'dropout'
              : input.admissionStatus === 'graduated'
                ? 'graduation'
                : input.admissionStatus === 'transferred'
                  ? 'transfer'
                  : 'status_change'
          : input.classId && input.classId !== prev.classId
            ? 'promotion'
            : 'section_change';

      this.store.enrollmentHistory.push({
        id: this.allocId(),
        institutionId: instId,
        studentId: existing.id,
        academicYearId: existing.academicYearId,
        classId: existing.classId,
        sectionId: existing.sectionId,
        rollNumber: existing.rollNumber,
        action,
        remarks: input.remarks || `Updated from status ${prev.admissionStatus}`,
        effectiveDate: getTodayAd(),
        status: 'active',
        createdAt: now,
        createdBy: actor.id,
      });
    }

    this.writeAuditLog({
      institutionId: instId,
      userId: actor.id,
      username: actor.username,
      action: 'STUDENT_UPDATED',
      module: 'students',
      recordType: 'student',
      recordId: existing.id,
      previousValue: prev,
      newValue: {
        fullName: existing.fullName,
        classId: existing.classId,
        sectionId: existing.sectionId,
        admissionStatus: existing.admissionStatus,
      },
    });
    this.saveStore();
    return existing;
  }

  addGuardian(studentId: number, rawInput: unknown) {
    const actor = this.requirePermission('guardians', 'create');
    const instId = this.requireActiveInstitutionId();
    const parsed = guardianInputSchema.safeParse(rawInput);
    if (!parsed.success) {
      throw new AppError(parsed.error.issues[0]?.message ?? 'Invalid guardian data', 'VALIDATION_ERROR');
    }
    if (!this.store.students.some((s) => s.id === studentId && s.institutionId === instId)) {
      throw new AppError('Student not found.', 'NOT_FOUND');
    }
    const now = new Date().toISOString();
    const created = {
      id: this.allocId(),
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
    };
    this.store.guardians.push(created);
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
    this.saveStore();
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
    return { ...profile, qrDataUrl };
  }

  // ==================== AUDIT LOGS ====================

  listAuditLogs(limit = 100) {
    this.requirePermission('audit_logs', 'view');
    const instId = this.getActiveInstitutionId();
    return this.store.auditLogs
      .filter((a) => (!instId ? true : a.institutionId === instId))
      .slice(-Math.min(limit, 500))
      .reverse();
  }

  // ==================== BACKUP & RESTORE ====================

  listBackups() {
    this.requirePermission('backups', 'view');
    return [...this.store.backups].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  async createBackup(backupType: BackupType = 'manual', notes?: string) {
    const actor = this.requirePermission('backups', 'create');
    const instId = this.getActiveInstitutionId();
    const stamp = new Date().toISOString().replace(/[:.]/g, '-');
    const filename = `my_ems_${backupType}_${stamp}.json`;
    const filePath = `${BACKUP_PREFIX}${filename}`;
    const snapshot = JSON.stringify(this.store);
    const checksum = await computeSha256Hex(snapshot);
    const sizeBytes = new Blob([snapshot]).size;

    localStorage.setItem(filePath, snapshot);

    const record = {
      id: this.allocId(),
      institutionId: instId,
      filename,
      filePath,
      sizeBytes,
      checksumSha256: checksum,
      backupType,
      verified: true,
      notes: notes ?? null,
      createdAt: new Date().toISOString(),
      createdBy: actor.id,
    };
    this.store.backups.push(record);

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
    this.saveStore();
    return record;
  }

  async verifyBackup(backupId: number) {
    this.requirePermission('backups', 'view');
    const row = this.store.backups.find((b) => b.id === backupId);
    if (!row) throw new AppError('Backup record not found.', 'NOT_FOUND');
    const snapshot = localStorage.getItem(row.filePath);
    if (!snapshot) {
      return { valid: false, reason: 'Backup snapshot missing from browser storage.' };
    }
    const checksum = await computeSha256Hex(snapshot);
    return { valid: checksum === row.checksumSha256, checksum, expected: row.checksumSha256 };
  }

  async restoreBackup(backupId: number) {
    const actor = this.requirePermission('backups', 'approve');
    const instId = this.getActiveInstitutionId();
    const row = this.store.backups.find((b) => b.id === backupId);
    if (!row) throw new AppError('Backup record not found.', 'NOT_FOUND');
    const snapshot = localStorage.getItem(row.filePath);
    if (!snapshot) throw new AppError('Backup snapshot missing from browser storage.', 'FILE_NOT_FOUND');

    const checksum = await computeSha256Hex(snapshot);
    if (checksum !== row.checksumSha256) {
      throw new AppError('Backup checksum verification failed! Restore aborted.', 'CHECKSUM_MISMATCH');
    }

    const backupsCatalog = [...this.store.backups];
    await this.createBackup('pre_restore', `Safety backup before restoring ${row.filename}`);
    const preRestoreRecord = this.store.backups[this.store.backups.length - 1];

    const restored = JSON.parse(snapshot) as DbStore;
    restored.backups = [...backupsCatalog, preRestoreRecord];
    restored.nextId = Math.max(restored.nextId, this.store.nextId);
    this.store = restored;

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
    this.saveStore();
    return { restored: true, filename: row.filename };
  }
}

export function installWebBridge(): void {
  if (window.myEms) return;
  const service = new WebEmsService();

  window.myEms = {
    system: {
      bootstrap: () => wrap(() => service.getBootstrapStatus()),
      completeSetup: (input) => wrap(() => service.completeSetup(input)),
    },
    auth: {
      login: (input) => wrap(() => service.login(input)),
      logout: () => wrap(() => service.logout()),
      changePassword: (input) => wrap(() => service.changePassword(input)),
      setLanguage: (language) => wrap(() => service.setUserLanguage(language)),
    },
    institutions: {
      list: () => wrap(() => service.listInstitutions()),
      switch: (institutionId) => wrap(() => service.switchInstitution(institutionId)),
      create: (input) => wrap(() => service.createInstitution(input)),
    },
    dashboard: {
      stats: () => wrap(() => service.getDashboardStats()),
    },
    roles: {
      list: () => wrap(() => service.listRoles()),
    },
    users: {
      list: () => wrap(() => service.listUsers()),
      create: (input) => wrap(() => service.createUser(input)),
    },
    academicYears: {
      list: () => wrap(() => service.listAcademicYears()),
      create: (input) => wrap(() => service.createAcademicYear(input)),
    },
    classes: {
      list: () => wrap(() => service.listClasses()),
      create: (input) => wrap(() => service.createClass(input)),
    },
    sections: {
      create: (input) => wrap(() => service.createSection(input)),
    },
    subjects: {
      list: () => wrap(() => service.listSubjects()),
      create: (input) => wrap(() => service.createSubject(input)),
      loadTemplates: (track) => wrap(() => service.loadSubjectTemplates(track)),
    },
    students: {
      create: (input) => wrap(() => service.createStudent(input)),
      list: (filter) => wrap(() => service.listStudents(filter)),
      profile: (studentId) => wrap(() => service.getStudentProfile(studentId)),
      update: (input) => wrap(() => service.updateStudent(input)),
      addGuardian: (studentId, guardian) =>
        wrap(() => service.addGuardian(studentId, guardian)),
      idCard: (studentId) => wrap(() => service.generateStudentIdCardData(studentId)),
    },
    audit: {
      list: (limit) => wrap(() => service.listAuditLogs(limit)),
    },
    backups: {
      list: () => wrap(() => service.listBackups()),
      create: (payload) => wrap(() => service.createBackup(payload?.backupType ?? 'manual', payload?.notes)),
      verify: (backupId) => wrap(() => service.verifyBackup(backupId)),
      restore: (backupId) => wrap(() => service.restoreBackup(backupId)),
    },
  };
}
