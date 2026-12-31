import Database from 'better-sqlite3';
import { drizzle, type BetterSQLite3Database } from 'drizzle-orm/better-sqlite3';
import fs from 'node:fs';
import path from 'node:path';
import * as schema from './schema.js';
import {
  INITIAL_ROLES,
  PERMISSION_ACTIONS,
  PERMISSION_MODULES,
  type SystemRoleCode,
} from '../../shared/types.js';
import { eq } from 'drizzle-orm';

export interface StoragePaths {
  baseDir: string;
  dataDir: string;
  dbPath: string;
  photosDir: string;
  documentsDir: string;
  certificatesDir: string;
  logosDir: string;
  backupsDir: string;
  reportsDir: string;
  logsDir: string;
}

export function resolveStoragePaths(baseDir: string): StoragePaths {
  const dataDir = path.join(baseDir, 'data');
  const storageDir = path.join(baseDir, 'storage');
  const paths: StoragePaths = {
    baseDir,
    dataDir,
    dbPath: path.join(dataDir, 'my_school_madrasa.db'),
    photosDir: path.join(storageDir, 'photos'),
    documentsDir: path.join(storageDir, 'documents'),
    certificatesDir: path.join(storageDir, 'certificates'),
    logosDir: path.join(storageDir, 'logos'),
    backupsDir: path.join(baseDir, 'backups'),
    reportsDir: path.join(baseDir, 'reports'),
    logsDir: path.join(baseDir, 'logs'),
  };

  for (const dir of [
    paths.baseDir,
    paths.dataDir,
    paths.photosDir,
    paths.documentsDir,
    paths.certificatesDir,
    paths.logosDir,
    paths.backupsDir,
    paths.reportsDir,
    paths.logsDir,
  ]) {
    fs.mkdirSync(dir, { recursive: true });
  }

  return paths;
}

export type AppDb = BetterSQLite3Database<typeof schema>;

export interface DatabaseContext {
  sqlite: Database.Database;
  db: AppDb;
  paths: StoragePaths;
}

const MIGRATION_V1_SQL = `
CREATE TABLE IF NOT EXISTS schema_migrations (
  version INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  applied_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS institutions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  type TEXT NOT NULL CHECK(type IN ('school', 'madrasa', 'combined')),
  logo_path TEXT,
  stamp_path TEXT,
  signature_path TEXT,
  registration_number TEXT,
  pan_vat_number TEXT,
  address TEXT NOT NULL,
  province TEXT NOT NULL,
  district TEXT NOT NULL,
  municipality TEXT,
  ward_number TEXT,
  phone TEXT NOT NULL,
  email TEXT,
  website TEXT,
  principal_name TEXT NOT NULL,
  academic_year TEXT,
  default_language TEXT NOT NULL DEFAULT 'ne' CHECK(default_language IN ('ne', 'en', 'ur')),
  status TEXT NOT NULL DEFAULT 'active' CHECK(status IN ('active', 'inactive', 'archived')),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  created_by INTEGER,
  updated_by INTEGER
);
CREATE INDEX IF NOT EXISTS idx_institutions_type ON institutions(type);

CREATE TABLE IF NOT EXISTS roles (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  code TEXT NOT NULL,
  name_en TEXT NOT NULL,
  name_ne TEXT NOT NULL,
  name_ur TEXT NOT NULL,
  description TEXT,
  is_system INTEGER NOT NULL DEFAULT 1,
  status TEXT NOT NULL DEFAULT 'active' CHECK(status IN ('active', 'inactive', 'archived')),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE UNIQUE INDEX IF NOT EXISTS uq_roles_code ON roles(code);

CREATE TABLE IF NOT EXISTS permissions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  module TEXT NOT NULL,
  action TEXT NOT NULL,
  description TEXT
);
CREATE UNIQUE INDEX IF NOT EXISTS uq_permissions_module_action ON permissions(module, action);

CREATE TABLE IF NOT EXISTS role_permissions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  role_id INTEGER NOT NULL REFERENCES roles(id) ON DELETE CASCADE,
  permission_id INTEGER NOT NULL REFERENCES permissions(id) ON DELETE CASCADE
);
CREATE UNIQUE INDEX IF NOT EXISTS uq_role_permissions ON role_permissions(role_id, permission_id);

CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  institution_id INTEGER REFERENCES institutions(id) ON DELETE RESTRICT,
  role_id INTEGER NOT NULL REFERENCES roles(id) ON DELETE RESTRICT,
  username TEXT NOT NULL,
  full_name TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  password_hash TEXT NOT NULL,
  password_salt TEXT NOT NULL,
  language TEXT NOT NULL DEFAULT 'ne' CHECK(language IN ('ne', 'en', 'ur')),
  must_change_password INTEGER NOT NULL DEFAULT 0,
  last_login_at TEXT,
  status TEXT NOT NULL DEFAULT 'active' CHECK(status IN ('active', 'inactive', 'archived')),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  created_by INTEGER,
  updated_by INTEGER
);
CREATE UNIQUE INDEX IF NOT EXISTS uq_users_username ON users(username);
CREATE INDEX IF NOT EXISTS idx_users_institution ON users(institution_id);

CREATE TABLE IF NOT EXISTS audit_logs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  institution_id INTEGER REFERENCES institutions(id) ON DELETE SET NULL,
  user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  username TEXT,
  action TEXT NOT NULL,
  module TEXT NOT NULL,
  record_type TEXT,
  record_id TEXT,
  previous_value TEXT,
  new_value TEXT,
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_audit_institution ON audit_logs(institution_id);
CREATE INDEX IF NOT EXISTS idx_audit_created_at ON audit_logs(created_at);
CREATE INDEX IF NOT EXISTS idx_audit_module ON audit_logs(module);

CREATE TABLE IF NOT EXISTS academic_years (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  institution_id INTEGER NOT NULL REFERENCES institutions(id) ON DELETE RESTRICT,
  name TEXT NOT NULL,
  start_date_ad TEXT NOT NULL,
  end_date_ad TEXT NOT NULL,
  start_date_bs TEXT,
  end_date_bs TEXT,
  is_current INTEGER NOT NULL DEFAULT 0,
  is_closed INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'active' CHECK(status IN ('active', 'inactive', 'archived')),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  created_by INTEGER,
  updated_by INTEGER
);
CREATE UNIQUE INDEX IF NOT EXISTS uq_academic_years_inst_name ON academic_years(institution_id, name);
CREATE INDEX IF NOT EXISTS idx_academic_years_inst ON academic_years(institution_id);

CREATE TABLE IF NOT EXISTS classes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  institution_id INTEGER NOT NULL REFERENCES institutions(id) ON DELETE RESTRICT,
  academic_year_id INTEGER REFERENCES academic_years(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  name_ne TEXT,
  name_ur TEXT,
  track TEXT NOT NULL DEFAULT 'common' CHECK(track IN ('school', 'madrasa', 'common')),
  display_order INTEGER NOT NULL DEFAULT 0,
  capacity INTEGER NOT NULL DEFAULT 40,
  status TEXT NOT NULL DEFAULT 'active' CHECK(status IN ('active', 'inactive', 'archived')),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  created_by INTEGER,
  updated_by INTEGER
);
CREATE UNIQUE INDEX IF NOT EXISTS uq_classes_inst_name ON classes(institution_id, name);
CREATE INDEX IF NOT EXISTS idx_classes_inst ON classes(institution_id);

CREATE TABLE IF NOT EXISTS sections (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  institution_id INTEGER NOT NULL REFERENCES institutions(id) ON DELETE RESTRICT,
  class_id INTEGER NOT NULL REFERENCES classes(id) ON DELETE RESTRICT,
  name TEXT NOT NULL,
  room_number TEXT,
  capacity INTEGER NOT NULL DEFAULT 40,
  status TEXT NOT NULL DEFAULT 'active' CHECK(status IN ('active', 'inactive', 'archived')),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  created_by INTEGER,
  updated_by INTEGER
);
CREATE UNIQUE INDEX IF NOT EXISTS uq_sections_class_name ON sections(class_id, name);
CREATE INDEX IF NOT EXISTS idx_sections_inst ON sections(institution_id);

CREATE TABLE IF NOT EXISTS subjects (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  institution_id INTEGER NOT NULL REFERENCES institutions(id) ON DELETE RESTRICT,
  name TEXT NOT NULL,
  name_ne TEXT,
  name_ur TEXT,
  code TEXT NOT NULL,
  track TEXT NOT NULL DEFAULT 'common' CHECK(track IN ('school', 'madrasa', 'common')),
  is_optional INTEGER NOT NULL DEFAULT 0,
  full_marks INTEGER NOT NULL DEFAULT 100,
  pass_marks INTEGER NOT NULL DEFAULT 35,
  theory_marks INTEGER NOT NULL DEFAULT 75,
  practical_marks INTEGER NOT NULL DEFAULT 25,
  status TEXT NOT NULL DEFAULT 'active' CHECK(status IN ('active', 'inactive', 'archived')),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  created_by INTEGER,
  updated_by INTEGER
);
CREATE UNIQUE INDEX IF NOT EXISTS uq_subjects_inst_code ON subjects(institution_id, code);
CREATE INDEX IF NOT EXISTS idx_subjects_inst ON subjects(institution_id);

CREATE TABLE IF NOT EXISTS class_subjects (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  institution_id INTEGER NOT NULL REFERENCES institutions(id) ON DELETE RESTRICT,
  academic_year_id INTEGER REFERENCES academic_years(id) ON DELETE SET NULL,
  class_id INTEGER NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
  subject_id INTEGER NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'active' CHECK(status IN ('active', 'inactive', 'archived')),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  created_by INTEGER,
  updated_by INTEGER
);
CREATE UNIQUE INDEX IF NOT EXISTS uq_class_subjects ON class_subjects(class_id, subject_id);
CREATE INDEX IF NOT EXISTS idx_class_subjects_inst ON class_subjects(institution_id);

CREATE TABLE IF NOT EXISTS students (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  institution_id INTEGER NOT NULL REFERENCES institutions(id) ON DELETE RESTRICT,
  admission_number TEXT NOT NULL,
  registration_number TEXT,
  admission_date_ad TEXT NOT NULL,
  admission_date_bs TEXT,
  academic_year_id INTEGER NOT NULL REFERENCES academic_years(id) ON DELETE RESTRICT,
  class_id INTEGER NOT NULL REFERENCES classes(id) ON DELETE RESTRICT,
  section_id INTEGER REFERENCES sections(id) ON DELETE SET NULL,
  roll_number INTEGER,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  full_name TEXT NOT NULL,
  nepali_name TEXT,
  urdu_name TEXT,
  dob_ad TEXT NOT NULL,
  dob_bs TEXT,
  gender TEXT NOT NULL CHECK(gender IN ('male', 'female', 'other')),
  blood_group TEXT,
  religion TEXT,
  nationality TEXT NOT NULL DEFAULT 'Nepali',
  previous_school TEXT,
  previous_class TEXT,
  previous_result TEXT,
  photo_path TEXT,
  address TEXT NOT NULL,
  phone TEXT,
  email TEXT,
  admission_status TEXT NOT NULL DEFAULT 'active' CHECK(admission_status IN ('active', 'transferred', 'withdrawn', 'dropout', 'graduated', 'archived')),
  status TEXT NOT NULL DEFAULT 'active' CHECK(status IN ('active', 'inactive', 'archived')),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  created_by INTEGER,
  updated_by INTEGER
);
CREATE UNIQUE INDEX IF NOT EXISTS uq_students_inst_adm_no ON students(institution_id, admission_number);
CREATE INDEX IF NOT EXISTS idx_students_inst ON students(institution_id);
CREATE INDEX IF NOT EXISTS idx_students_class ON students(class_id);
CREATE INDEX IF NOT EXISTS idx_students_full_name ON students(full_name);
CREATE INDEX IF NOT EXISTS idx_students_status ON students(admission_status);

CREATE TABLE IF NOT EXISTS guardians (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  institution_id INTEGER NOT NULL REFERENCES institutions(id) ON DELETE RESTRICT,
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE RESTRICT,
  relation TEXT NOT NULL CHECK(relation IN ('father', 'mother', 'guardian', 'other')),
  full_name TEXT NOT NULL,
  nepali_name TEXT,
  phone TEXT NOT NULL,
  emergency_phone TEXT,
  occupation TEXT,
  address TEXT,
  email TEXT,
  is_primary INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'active' CHECK(status IN ('active', 'inactive', 'archived')),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  created_by INTEGER,
  updated_by INTEGER
);
CREATE INDEX IF NOT EXISTS idx_guardians_student ON guardians(student_id);
CREATE INDEX IF NOT EXISTS idx_guardians_inst ON guardians(institution_id);

CREATE TABLE IF NOT EXISTS student_enrollment_history (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  institution_id INTEGER NOT NULL REFERENCES institutions(id) ON DELETE RESTRICT,
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE RESTRICT,
  academic_year_id INTEGER NOT NULL REFERENCES academic_years(id) ON DELETE RESTRICT,
  class_id INTEGER NOT NULL REFERENCES classes(id) ON DELETE RESTRICT,
  section_id INTEGER REFERENCES sections(id) ON DELETE SET NULL,
  roll_number INTEGER,
  action TEXT NOT NULL CHECK(action IN ('admission', 'promotion', 'transfer', 'section_change', 'readmission', 'withdrawal', 'dropout', 'graduation', 'status_change')),
  remarks TEXT,
  effective_date TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'active' CHECK(status IN ('active', 'inactive', 'archived')),
  created_at TEXT NOT NULL,
  created_by INTEGER
);
CREATE INDEX IF NOT EXISTS idx_enrollment_history_student ON student_enrollment_history(student_id);
CREATE INDEX IF NOT EXISTS idx_enrollment_history_inst ON student_enrollment_history(institution_id);

CREATE TABLE IF NOT EXISTS backups (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  institution_id INTEGER REFERENCES institutions(id) ON DELETE SET NULL,
  filename TEXT NOT NULL,
  file_path TEXT NOT NULL,
  size_bytes INTEGER NOT NULL,
  checksum_sha256 TEXT NOT NULL,
  backup_type TEXT NOT NULL DEFAULT 'manual' CHECK(backup_type IN ('manual', 'auto_daily', 'pre_restore')),
  verified INTEGER NOT NULL DEFAULT 1,
  notes TEXT,
  created_at TEXT NOT NULL,
  created_by INTEGER
);
CREATE INDEX IF NOT EXISTS idx_backups_created_at ON backups(created_at);

CREATE TABLE IF NOT EXISTS settings (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  institution_id INTEGER REFERENCES institutions(id) ON DELETE CASCADE,
  key TEXT NOT NULL,
  value TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  updated_by INTEGER
);
CREATE UNIQUE INDEX IF NOT EXISTS uq_settings_inst_key ON settings(institution_id, key);
`;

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
  librarian: [
    'dashboard:view',
    'students:view',
    'classes:view',
  ],
  receptionist: [
    'dashboard:view',
    'classes:view',
    'sections:view',
    'students:view', 'students:create', 'students:print',
    'guardians:view', 'guardians:create', 'guardians:edit',
    'id_cards:view', 'id_cards:print',
  ],
  transport_manager: [
    'dashboard:view',
    'students:view',
    'classes:view',
  ],
  hostel_warden: [
    'dashboard:view',
    'students:view',
    'guardians:view',
    'classes:view',
  ],
};

function seedRbacMetadata(db: AppDb): void {
  const now = new Date().toISOString();

  // Upsert roles
  for (const role of INITIAL_ROLES) {
    db.insert(schema.roles)
      .values({
        code: role.code,
        nameEn: role.nameEn,
        nameNe: role.nameNe,
        nameUr: role.nameUr,
        description: role.description,
        isSystem: role.isSystem,
        status: 'active',
        createdAt: now,
        updatedAt: now,
      })
      .onConflictDoNothing({ target: schema.roles.code })
      .run();
  }

  // Upsert permissions
  for (const mod of PERMISSION_MODULES) {
    for (const action of PERMISSION_ACTIONS) {
      db.insert(schema.permissions)
        .values({
          module: mod,
          action,
          description: `${action} permission for ${mod}`,
        })
        .onConflictDoNothing()
        .run();
    }
  }

  // Load all roles & permissions to populate role_permissions idempotently
  const allRoles = db.select().from(schema.roles).all();
  const allPermissions = db.select().from(schema.permissions).all();
  const permByKey = new Map<string, number>();
  for (const p of allPermissions) {
    permByKey.set(`${p.module}:${p.action}`, p.id);
  }

  for (const role of allRoles) {
    const existing = db
      .select()
      .from(schema.rolePermissions)
      .where(eq(schema.rolePermissions.roleId, role.id))
      .all();
    if (existing.length > 0) continue;

    const grants = ROLE_DEFAULT_PERMISSIONS[role.code as SystemRoleCode] ?? [];
    const grantedIds = new Set<number>();

    for (const grant of grants) {
      const [mod, act] = grant.split(':');
      if (mod === '*' && act === '*') {
        for (const p of allPermissions) grantedIds.add(p.id);
      } else if (act === '*') {
        for (const p of allPermissions) {
          if (p.module === mod) grantedIds.add(p.id);
        }
      } else {
        const pid = permByKey.get(grant);
        if (pid) grantedIds.add(pid);
      }
    }

    for (const permissionId of grantedIds) {
      db.insert(schema.rolePermissions)
        .values({ roleId: role.id, permissionId })
        .onConflictDoNothing()
        .run();
    }
  }
}

export function initializeDatabase(baseDir: string): DatabaseContext {
  const paths = resolveStoragePaths(baseDir);
  const sqlite = new Database(paths.dbPath);

  // Durability & integrity pragmas
  sqlite.pragma('journal_mode = WAL');
  sqlite.pragma('foreign_keys = ON');
  sqlite.pragma('busy_timeout = 5000');

  // Run idempotent V1 schema migration
  sqlite.exec(MIGRATION_V1_SQL);

  const hasV1 = sqlite
    .prepare('SELECT version FROM schema_migrations WHERE version = 1')
    .get();
  if (!hasV1) {
    sqlite
      .prepare('INSERT INTO schema_migrations (version, name, applied_at) VALUES (?, ?, ?)')
      .run(1, 'phase_1_foundation', new Date().toISOString());
  }

  const db = drizzle(sqlite, { schema });
  seedRbacMetadata(db);

  return { sqlite, db, paths };
}
