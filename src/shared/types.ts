export type InstitutionType = 'school' | 'madrasa' | 'combined';
export type Language = 'ne' | 'en' | 'ur';
export type RecordStatus = 'active' | 'inactive' | 'archived';
export type StudentAdmissionStatus =
  | 'active'
  | 'transferred'
  | 'withdrawn'
  | 'dropout'
  | 'graduated'
  | 'archived';
export type Gender = 'male' | 'female' | 'other';
export type SubjectTrack = 'school' | 'madrasa' | 'common';
export type GuardianRelation = 'father' | 'mother' | 'guardian' | 'other';
export type BackupType = 'manual' | 'auto_daily' | 'pre_restore';

export const SYSTEM_ROLES = [
  'super_admin',
  'institution_admin',
  'principal',
  'vice_principal',
  'accountant',
  'teacher',
  'exam_controller',
  'hr_manager',
  'librarian',
  'receptionist',
  'transport_manager',
  'hostel_warden',
] as const;

export type SystemRoleCode = (typeof SYSTEM_ROLES)[number];

export const PERMISSION_MODULES = [
  'dashboard',
  'institutions',
  'users',
  'roles',
  'audit_logs',
  'academic_years',
  'classes',
  'sections',
  'subjects',
  'students',
  'guardians',
  'id_cards',
  'backups',
  'settings',
  'reports',
] as const;

export type PermissionModule = (typeof PERMISSION_MODULES)[number];

export const PERMISSION_ACTIONS = [
  'view',
  'create',
  'edit',
  'delete',
  'approve',
  'print',
  'report',
] as const;

export type PermissionAction = (typeof PERMISSION_ACTIONS)[number];

export interface RoleMetadata {
  code: SystemRoleCode;
  nameEn: string;
  nameNe: string;
  nameUr: string;
  description: string;
  isSystem: boolean;
}

export const INITIAL_ROLES: RoleMetadata[] = [
  {
    code: 'super_admin',
    nameEn: 'Super Admin',
    nameNe: 'सुपर एडमिन',
    nameUr: 'سپر ایڈمن',
    description: 'Full access across all institutions and system settings',
    isSystem: true,
  },
  {
    code: 'institution_admin',
    nameEn: 'Institution Admin',
    nameNe: 'संस्था एडमिन',
    nameUr: 'ادارہ ایڈمن',
    description: 'Full administrative access within assigned institution',
    isSystem: true,
  },
  {
    code: 'principal',
    nameEn: 'Principal',
    nameNe: 'प्रधानाध्यापक',
    nameUr: 'پرنسپل',
    description: 'Academic and administrative oversight of the institution',
    isSystem: true,
  },
  {
    code: 'vice_principal',
    nameEn: 'Vice Principal',
    nameNe: 'सहायक प्रधानाध्यापक',
    nameUr: 'وائس پرنسپل',
    description: 'Assists principal in daily academic and student operations',
    isSystem: true,
  },
  {
    code: 'accountant',
    nameEn: 'Accountant',
    nameNe: 'लेखापाल',
    nameUr: 'اکاؤنٹنٹ',
    description: 'Manages fees, accounting, vouchers, and financial reports',
    isSystem: true,
  },
  {
    code: 'teacher',
    nameEn: 'Teacher',
    nameNe: 'शिक्षक',
    nameUr: 'استاد',
    description: 'Manages assigned classes, attendance, homework, and marks',
    isSystem: true,
  },
  {
    code: 'exam_controller',
    nameEn: 'Exam Controller',
    nameNe: 'परीक्षा नियन्त्रक',
    nameUr: 'امتحانی کنٹرولر',
    description: 'Manages exams, schedules, marks approval, and results',
    isSystem: true,
  },
  {
    code: 'hr_manager',
    nameEn: 'HR Manager',
    nameNe: 'कर्मचारी प्रबन्धक',
    nameUr: 'ایچ آر مینیجر',
    description: 'Manages teachers, employees, leave, and payroll',
    isSystem: true,
  },
  {
    code: 'librarian',
    nameEn: 'Librarian',
    nameNe: 'पुस्तकालयध्यक्ष',
    nameUr: 'لائبریرین',
    description: 'Manages library books, issues, returns, and fines',
    isSystem: true,
  },
  {
    code: 'receptionist',
    nameEn: 'Receptionist',
    nameNe: 'रिसेप्सनिस्ट',
    nameUr: 'ریسپشنسٹ',
    description: 'Front desk, admissions inquiry, and visitor management',
    isSystem: true,
  },
  {
    code: 'transport_manager',
    nameEn: 'Transport Manager',
    nameNe: 'यातायात प्रबन्धक',
    nameUr: 'ٹرانسپورٹ مینیجر',
    description: 'Manages vehicles, routes, drivers, and transport allocation',
    isSystem: true,
  },
  {
    code: 'hostel_warden',
    nameEn: 'Hostel Warden',
    nameNe: 'छात्रावास वार्डेन',
    nameUr: 'ہاسٹل وارڈن',
    description: 'Manages hostel rooms, beds, students, and complaints',
    isSystem: true,
  },
];

export interface SubjectTemplate {
  code: string;
  nameEn: string;
  nameNe: string;
  nameUr: string;
  track: SubjectTrack;
  isOptional: boolean;
  fullMarks: number;
  passMarks: number;
  theoryMarks: number;
  practicalMarks: number;
}

export const SCHOOL_SUBJECT_TEMPLATES: SubjectTemplate[] = [
  { code: 'SCH-NEP', nameEn: 'Nepali', nameNe: 'नेपाली', nameUr: 'نیپالی', track: 'school', isOptional: false, fullMarks: 100, passMarks: 35, theoryMarks: 75, practicalMarks: 25 },
  { code: 'SCH-ENG', nameEn: 'English', nameNe: 'अंग्रेजी', nameUr: 'انگریزی', track: 'school', isOptional: false, fullMarks: 100, passMarks: 35, theoryMarks: 75, practicalMarks: 25 },
  { code: 'SCH-MAT', nameEn: 'Mathematics', nameNe: 'गणित', nameUr: 'ریاضی', track: 'school', isOptional: false, fullMarks: 100, passMarks: 35, theoryMarks: 75, practicalMarks: 25 },
  { code: 'SCH-SCI', nameEn: 'Science', nameNe: 'विज्ञान', nameUr: 'سائنس', track: 'school', isOptional: false, fullMarks: 100, passMarks: 35, theoryMarks: 75, practicalMarks: 25 },
  { code: 'SCH-SOC', nameEn: 'Social Studies', nameNe: 'सामाजिक अध्ययन', nameUr: 'معاشرتی علوم', track: 'school', isOptional: false, fullMarks: 100, passMarks: 35, theoryMarks: 75, practicalMarks: 25 },
  { code: 'SCH-CMP', nameEn: 'Computer Science', nameNe: 'कम्प्युटर विज्ञान', nameUr: 'کمپیوٹر سائنس', track: 'school', isOptional: true, fullMarks: 50, passMarks: 18, theoryMarks: 25, practicalMarks: 25 },
  { code: 'SCH-HLT', nameEn: 'Health & Physical', nameNe: 'स्वास्थ्य तथा शारीरिक', nameUr: 'صحت اور جسمانی تعلیم', track: 'school', isOptional: false, fullMarks: 50, passMarks: 18, theoryMarks: 25, practicalMarks: 25 },
  { code: 'SCH-ENV', nameEn: 'Environment', nameNe: 'वातावरण', nameUr: 'ماحولیات', track: 'school', isOptional: false, fullMarks: 50, passMarks: 18, theoryMarks: 25, practicalMarks: 25 },
];

export const MADRASA_SUBJECT_TEMPLATES: SubjectTemplate[] = [
  { code: 'MAD-QRN', nameEn: 'Quran', nameNe: 'कुरान', nameUr: 'قرآن', track: 'madrasa', isOptional: false, fullMarks: 100, passMarks: 40, theoryMarks: 100, practicalMarks: 0 },
  { code: 'MAD-NZR', nameEn: 'Nazira', nameNe: 'नाजिरा', nameUr: 'ناظرہ', track: 'madrasa', isOptional: false, fullMarks: 100, passMarks: 40, theoryMarks: 100, practicalMarks: 0 },
  { code: 'MAD-HFZ', nameEn: 'Hifz', nameNe: 'हिफ्ज', nameUr: 'حفظ', track: 'madrasa', isOptional: true, fullMarks: 100, passMarks: 40, theoryMarks: 100, practicalMarks: 0 },
  { code: 'MAD-TJW', nameEn: 'Tajweed', nameNe: 'तजवीद', nameUr: 'تجوید', track: 'madrasa', isOptional: false, fullMarks: 50, passMarks: 20, theoryMarks: 50, practicalMarks: 0 },
  { code: 'MAD-ARB', nameEn: 'Arabic', nameNe: 'अरबी', nameUr: 'عربی', track: 'madrasa', isOptional: false, fullMarks: 100, passMarks: 40, theoryMarks: 100, practicalMarks: 0 },
  { code: 'MAD-URD', nameEn: 'Urdu', nameNe: 'उर्दू', nameUr: 'اردو', track: 'madrasa', isOptional: false, fullMarks: 100, passMarks: 40, theoryMarks: 100, practicalMarks: 0 },
  { code: 'MAD-ISL', nameEn: 'Islamic Studies', nameNe: 'इस्लामिक अध्ययन', nameUr: 'اسلامیات', track: 'madrasa', isOptional: false, fullMarks: 100, passMarks: 40, theoryMarks: 100, practicalMarks: 0 },
  { code: 'MAD-HDT', nameEn: 'Hadith', nameNe: 'हदिस', nameUr: 'حدیث', track: 'madrasa', isOptional: false, fullMarks: 100, passMarks: 40, theoryMarks: 100, practicalMarks: 0 },
  { code: 'MAD-FQH', nameEn: 'Fiqh', nameNe: 'फिक्ह', nameUr: 'فقہ', track: 'madrasa', isOptional: false, fullMarks: 100, passMarks: 40, theoryMarks: 100, practicalMarks: 0 },
  { code: 'MAD-SRT', nameEn: 'Seerat', nameNe: 'सीरत', nameUr: 'سیرت', track: 'madrasa', isOptional: false, fullMarks: 50, passMarks: 20, theoryMarks: 50, practicalMarks: 0 },
  { code: 'MAD-AQD', nameEn: 'Aqaid', nameNe: 'अकाइद', nameUr: 'عقائد', track: 'madrasa', isOptional: false, fullMarks: 50, passMarks: 20, theoryMarks: 50, practicalMarks: 0 },
  { code: 'MAD-HIS', nameEn: 'Islamic History', nameNe: 'इस्लामिक इतिहास', nameUr: 'اسلامی تاریخ', track: 'madrasa', isOptional: false, fullMarks: 50, passMarks: 20, theoryMarks: 50, practicalMarks: 0 },
  { code: 'MAD-DUA', nameEn: 'Dua and Sunnah', nameNe: 'दुआ र सुन्नत', nameUr: 'دعا اور سنت', track: 'madrasa', isOptional: false, fullMarks: 50, passMarks: 20, theoryMarks: 50, practicalMarks: 0 },
  { code: 'MAD-AKH', nameEn: 'Akhlaq and Adab', nameNe: 'अखलाक र अदब', nameUr: 'اخلاق و آداب', track: 'madrasa', isOptional: false, fullMarks: 50, passMarks: 20, theoryMarks: 50, practicalMarks: 0 },
];

export const NEPAL_PROVINCES = [
  'Koshi Province',
  'Madhesh Province',
  'Bagmati Province',
  'Gandaki Province',
  'Lumbini Province',
  'Karnali Province',
  'Sudurpashchim Province',
] as const;

export interface IpcResult<T = unknown> {
  ok: boolean;
  data?: T;
  error?: string;
  code?: string;
}

export interface SessionUser {
  id: number;
  institutionId: number | null;
  roleId: number;
  roleCode: SystemRoleCode;
  roleNameEn: string;
  roleNameNe: string;
  roleNameUr: string;
  username: string;
  fullName: string;
  email: string | null;
  phone: string | null;
  language: Language;
  permissions: string[]; // format: "module:action"
}
