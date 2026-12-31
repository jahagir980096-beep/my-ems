import {
  sqliteTable,
  integer,
  text,
  uniqueIndex,
  index,
} from 'drizzle-orm/sqlite-core';

// 1. Institutions (Multi-institution isolation root)
export const institutions = sqliteTable(
  'institutions',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    name: text('name').notNull(),
    type: text('type', { enum: ['school', 'madrasa', 'combined'] }).notNull(),
    logoPath: text('logo_path'),
    stampPath: text('stamp_path'),
    signaturePath: text('signature_path'),
    registrationNumber: text('registration_number'),
    panVatNumber: text('pan_vat_number'),
    address: text('address').notNull(),
    province: text('province').notNull(),
    district: text('district').notNull(),
    municipality: text('municipality'),
    wardNumber: text('ward_number'),
    phone: text('phone').notNull(),
    email: text('email'),
    website: text('website'),
    principalName: text('principal_name').notNull(),
    academicYear: text('academic_year'),
    defaultLanguage: text('default_language', { enum: ['ne', 'en', 'ur'] })
      .notNull()
      .default('ne'),
    status: text('status', { enum: ['active', 'inactive', 'archived'] })
      .notNull()
      .default('active'),
    createdAt: text('created_at').notNull(),
    updatedAt: text('updated_at').notNull(),
    createdBy: integer('created_by'),
    updatedBy: integer('updated_by'),
  },
  (table) => [index('idx_institutions_type').on(table.type)],
);

// 2. Roles
export const roles = sqliteTable(
  'roles',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    code: text('code').notNull(),
    nameEn: text('name_en').notNull(),
    nameNe: text('name_ne').notNull(),
    nameUr: text('name_ur').notNull(),
    description: text('description'),
    isSystem: integer('is_system', { mode: 'boolean' }).notNull().default(true),
    status: text('status', { enum: ['active', 'inactive', 'archived'] })
      .notNull()
      .default('active'),
    createdAt: text('created_at').notNull(),
    updatedAt: text('updated_at').notNull(),
  },
  (table) => [uniqueIndex('uq_roles_code').on(table.code)],
);

// 3. Permissions
export const permissions = sqliteTable(
  'permissions',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    module: text('module').notNull(),
    action: text('action').notNull(),
    description: text('description'),
  },
  (table) => [uniqueIndex('uq_permissions_module_action').on(table.module, table.action)],
);

// 4. Role-Permission Mapping
export const rolePermissions = sqliteTable(
  'role_permissions',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    roleId: integer('role_id')
      .notNull()
      .references(() => roles.id, { onDelete: 'cascade' }),
    permissionId: integer('permission_id')
      .notNull()
      .references(() => permissions.id, { onDelete: 'cascade' }),
  },
  (table) => [uniqueIndex('uq_role_permissions').on(table.roleId, table.permissionId)],
);

// 5. Users
export const users = sqliteTable(
  'users',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    institutionId: integer('institution_id').references(() => institutions.id, {
      onDelete: 'restrict',
    }),
    roleId: integer('role_id')
      .notNull()
      .references(() => roles.id, { onDelete: 'restrict' }),
    username: text('username').notNull(),
    fullName: text('full_name').notNull(),
    email: text('email'),
    phone: text('phone'),
    passwordHash: text('password_hash').notNull(),
    passwordSalt: text('password_salt').notNull(),
    language: text('language', { enum: ['ne', 'en', 'ur'] })
      .notNull()
      .default('ne'),
    mustChangePassword: integer('must_change_password', { mode: 'boolean' })
      .notNull()
      .default(false),
    lastLoginAt: text('last_login_at'),
    status: text('status', { enum: ['active', 'inactive', 'archived'] })
      .notNull()
      .default('active'),
    createdAt: text('created_at').notNull(),
    updatedAt: text('updated_at').notNull(),
    createdBy: integer('created_by'),
    updatedBy: integer('updated_by'),
  },
  (table) => [
    uniqueIndex('uq_users_username').on(table.username),
    index('idx_users_institution').on(table.institutionId),
  ],
);

// 6. Audit Logs
export const auditLogs = sqliteTable(
  'audit_logs',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    institutionId: integer('institution_id').references(() => institutions.id, {
      onDelete: 'set null',
    }),
    userId: integer('user_id').references(() => users.id, {
      onDelete: 'set null',
    }),
    username: text('username'),
    action: text('action').notNull(),
    module: text('module').notNull(),
    recordType: text('record_type'),
    recordId: text('record_id'),
    previousValue: text('previous_value'),
    newValue: text('new_value'),
    createdAt: text('created_at').notNull(),
  },
  (table) => [
    index('idx_audit_institution').on(table.institutionId),
    index('idx_audit_created_at').on(table.createdAt),
    index('idx_audit_module').on(table.module),
  ],
);

// 7. Academic Years
export const academicYears = sqliteTable(
  'academic_years',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    institutionId: integer('institution_id')
      .notNull()
      .references(() => institutions.id, { onDelete: 'restrict' }),
    name: text('name').notNull(),
    startDateAd: text('start_date_ad').notNull(),
    endDateAd: text('end_date_ad').notNull(),
    startDateBs: text('start_date_bs'),
    endDateBs: text('end_date_bs'),
    isCurrent: integer('is_current', { mode: 'boolean' }).notNull().default(false),
    isClosed: integer('is_closed', { mode: 'boolean' }).notNull().default(false),
    status: text('status', { enum: ['active', 'inactive', 'archived'] })
      .notNull()
      .default('active'),
    createdAt: text('created_at').notNull(),
    updatedAt: text('updated_at').notNull(),
    createdBy: integer('created_by'),
    updatedBy: integer('updated_by'),
  },
  (table) => [
    uniqueIndex('uq_academic_years_inst_name').on(table.institutionId, table.name),
    index('idx_academic_years_inst').on(table.institutionId),
  ],
);

// 8. Classes (Dynamic per institution, never hardcoded)
export const classes = sqliteTable(
  'classes',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    institutionId: integer('institution_id')
      .notNull()
      .references(() => institutions.id, { onDelete: 'restrict' }),
    academicYearId: integer('academic_year_id').references(() => academicYears.id, {
      onDelete: 'set null',
    }),
    name: text('name').notNull(),
    nameNe: text('name_ne'),
    nameUr: text('name_ur'),
    track: text('track', { enum: ['school', 'madrasa', 'common'] })
      .notNull()
      .default('common'),
    displayOrder: integer('display_order').notNull().default(0),
    capacity: integer('capacity').notNull().default(40),
    status: text('status', { enum: ['active', 'inactive', 'archived'] })
      .notNull()
      .default('active'),
    createdAt: text('created_at').notNull(),
    updatedAt: text('updated_at').notNull(),
    createdBy: integer('created_by'),
    updatedBy: integer('updated_by'),
  },
  (table) => [
    uniqueIndex('uq_classes_inst_name').on(table.institutionId, table.name),
    index('idx_classes_inst').on(table.institutionId),
  ],
);

// 9. Sections
export const sections = sqliteTable(
  'sections',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    institutionId: integer('institution_id')
      .notNull()
      .references(() => institutions.id, { onDelete: 'restrict' }),
    classId: integer('class_id')
      .notNull()
      .references(() => classes.id, { onDelete: 'restrict' }),
    name: text('name').notNull(),
    roomNumber: text('room_number'),
    capacity: integer('capacity').notNull().default(40),
    status: text('status', { enum: ['active', 'inactive', 'archived'] })
      .notNull()
      .default('active'),
    createdAt: text('created_at').notNull(),
    updatedAt: text('updated_at').notNull(),
    createdBy: integer('created_by'),
    updatedBy: integer('updated_by'),
  },
  (table) => [
    uniqueIndex('uq_sections_class_name').on(table.classId, table.name),
    index('idx_sections_inst').on(table.institutionId),
  ],
);

// 10. Subjects
export const subjects = sqliteTable(
  'subjects',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    institutionId: integer('institution_id')
      .notNull()
      .references(() => institutions.id, { onDelete: 'restrict' }),
    name: text('name').notNull(),
    nameNe: text('name_ne'),
    nameUr: text('name_ur'),
    code: text('code').notNull(),
    track: text('track', { enum: ['school', 'madrasa', 'common'] })
      .notNull()
      .default('common'),
    isOptional: integer('is_optional', { mode: 'boolean' }).notNull().default(false),
    fullMarks: integer('full_marks').notNull().default(100),
    passMarks: integer('pass_marks').notNull().default(35),
    theoryMarks: integer('theory_marks').notNull().default(75),
    practicalMarks: integer('practical_marks').notNull().default(25),
    status: text('status', { enum: ['active', 'inactive', 'archived'] })
      .notNull()
      .default('active'),
    createdAt: text('created_at').notNull(),
    updatedAt: text('updated_at').notNull(),
    createdBy: integer('created_by'),
    updatedBy: integer('updated_by'),
  },
  (table) => [
    uniqueIndex('uq_subjects_inst_code').on(table.institutionId, table.code),
    index('idx_subjects_inst').on(table.institutionId),
  ],
);

// 11. Class-Subject Assignment
export const classSubjects = sqliteTable(
  'class_subjects',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    institutionId: integer('institution_id')
      .notNull()
      .references(() => institutions.id, { onDelete: 'restrict' }),
    academicYearId: integer('academic_year_id').references(() => academicYears.id, {
      onDelete: 'set null',
    }),
    classId: integer('class_id')
      .notNull()
      .references(() => classes.id, { onDelete: 'cascade' }),
    subjectId: integer('subject_id')
      .notNull()
      .references(() => subjects.id, { onDelete: 'cascade' }),
    status: text('status', { enum: ['active', 'inactive', 'archived'] })
      .notNull()
      .default('active'),
    createdAt: text('created_at').notNull(),
    updatedAt: text('updated_at').notNull(),
    createdBy: integer('created_by'),
    updatedBy: integer('updated_by'),
  },
  (table) => [
    uniqueIndex('uq_class_subjects').on(table.classId, table.subjectId),
    index('idx_class_subjects_inst').on(table.institutionId),
  ],
);

// 12. Students
export const students = sqliteTable(
  'students',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    institutionId: integer('institution_id')
      .notNull()
      .references(() => institutions.id, { onDelete: 'restrict' }),
    admissionNumber: text('admission_number').notNull(),
    registrationNumber: text('registration_number'),
    admissionDateAd: text('admission_date_ad').notNull(),
    admissionDateBs: text('admission_date_bs'),
    academicYearId: integer('academic_year_id')
      .notNull()
      .references(() => academicYears.id, { onDelete: 'restrict' }),
    classId: integer('class_id')
      .notNull()
      .references(() => classes.id, { onDelete: 'restrict' }),
    sectionId: integer('section_id').references(() => sections.id, {
      onDelete: 'set null',
    }),
    rollNumber: integer('roll_number'),
    firstName: text('first_name').notNull(),
    lastName: text('last_name').notNull(),
    fullName: text('full_name').notNull(),
    nepaliName: text('nepali_name'),
    urduName: text('urdu_name'),
    dobAd: text('dob_ad').notNull(),
    dobBs: text('dob_bs'),
    gender: text('gender', { enum: ['male', 'female', 'other'] }).notNull(),
    bloodGroup: text('blood_group'),
    religion: text('religion'),
    nationality: text('nationality').notNull().default('Nepali'),
    previousSchool: text('previous_school'),
    previousClass: text('previous_class'),
    previousResult: text('previous_result'),
    photoPath: text('photo_path'),
    address: text('address').notNull(),
    phone: text('phone'),
    email: text('email'),
    admissionStatus: text('admission_status', {
      enum: ['active', 'transferred', 'withdrawn', 'dropout', 'graduated', 'archived'],
    })
      .notNull()
      .default('active'),
    status: text('status', { enum: ['active', 'inactive', 'archived'] })
      .notNull()
      .default('active'),
    createdAt: text('created_at').notNull(),
    updatedAt: text('updated_at').notNull(),
    createdBy: integer('created_by'),
    updatedBy: integer('updated_by'),
  },
  (table) => [
    uniqueIndex('uq_students_inst_adm_no').on(table.institutionId, table.admissionNumber),
    index('idx_students_inst').on(table.institutionId),
    index('idx_students_class').on(table.classId),
    index('idx_students_full_name').on(table.fullName),
    index('idx_students_status').on(table.admissionStatus),
  ],
);

// 13. Guardians / Parents
export const guardians = sqliteTable(
  'guardians',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    institutionId: integer('institution_id')
      .notNull()
      .references(() => institutions.id, { onDelete: 'restrict' }),
    studentId: integer('student_id')
      .notNull()
      .references(() => students.id, { onDelete: 'restrict' }),
    relation: text('relation', { enum: ['father', 'mother', 'guardian', 'other'] }).notNull(),
    fullName: text('full_name').notNull(),
    nepaliName: text('nepali_name'),
    phone: text('phone').notNull(),
    emergencyPhone: text('emergency_phone'),
    occupation: text('occupation'),
    address: text('address'),
    email: text('email'),
    isPrimary: integer('is_primary', { mode: 'boolean' }).notNull().default(false),
    status: text('status', { enum: ['active', 'inactive', 'archived'] })
      .notNull()
      .default('active'),
    createdAt: text('created_at').notNull(),
    updatedAt: text('updated_at').notNull(),
    createdBy: integer('created_by'),
    updatedBy: integer('updated_by'),
  },
  (table) => [
    index('idx_guardians_student').on(table.studentId),
    index('idx_guardians_inst').on(table.institutionId),
  ],
);

// 14. Student Enrollment & Status History (Never deleted)
export const studentEnrollmentHistory = sqliteTable(
  'student_enrollment_history',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    institutionId: integer('institution_id')
      .notNull()
      .references(() => institutions.id, { onDelete: 'restrict' }),
    studentId: integer('student_id')
      .notNull()
      .references(() => students.id, { onDelete: 'restrict' }),
    academicYearId: integer('academic_year_id')
      .notNull()
      .references(() => academicYears.id, { onDelete: 'restrict' }),
    classId: integer('class_id')
      .notNull()
      .references(() => classes.id, { onDelete: 'restrict' }),
    sectionId: integer('section_id').references(() => sections.id, {
      onDelete: 'set null',
    }),
    rollNumber: integer('roll_number'),
    action: text('action', {
      enum: [
        'admission',
        'promotion',
        'transfer',
        'section_change',
        'readmission',
        'withdrawal',
        'dropout',
        'graduation',
        'status_change',
      ],
    }).notNull(),
    remarks: text('remarks'),
    effectiveDate: text('effective_date').notNull(),
    status: text('status', { enum: ['active', 'inactive', 'archived'] })
      .notNull()
      .default('active'),
    createdAt: text('created_at').notNull(),
    createdBy: integer('created_by'),
  },
  (table) => [
    index('idx_enrollment_history_student').on(table.studentId),
    index('idx_enrollment_history_inst').on(table.institutionId),
  ],
);

// 15. Backups
export const backups = sqliteTable(
  'backups',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    institutionId: integer('institution_id').references(() => institutions.id, {
      onDelete: 'set null',
    }),
    filename: text('filename').notNull(),
    filePath: text('file_path').notNull(),
    sizeBytes: integer('size_bytes').notNull(),
    checksumSha256: text('checksum_sha256').notNull(),
    backupType: text('backup_type', { enum: ['manual', 'auto_daily', 'pre_restore'] })
      .notNull()
      .default('manual'),
    verified: integer('verified', { mode: 'boolean' }).notNull().default(true),
    notes: text('notes'),
    createdAt: text('created_at').notNull(),
    createdBy: integer('created_by'),
  },
  (table) => [index('idx_backups_created_at').on(table.createdAt)],
);

// 16. Settings (Key-value per institution)
export const settings = sqliteTable(
  'settings',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    institutionId: integer('institution_id').references(() => institutions.id, {
      onDelete: 'cascade',
    }),
    key: text('key').notNull(),
    value: text('value').notNull(),
    updatedAt: text('updated_at').notNull(),
    updatedBy: integer('updated_by'),
  },
  (table) => [uniqueIndex('uq_settings_inst_key').on(table.institutionId, table.key)],
);
