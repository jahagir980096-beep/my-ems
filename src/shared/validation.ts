import { z } from 'zod';
import { SYSTEM_ROLES } from './types.js';

export const institutionTypeSchema = z.enum(['school', 'madrasa', 'combined']);
export const languageSchema = z.enum(['ne', 'en', 'ur']);
export const genderSchema = z.enum(['male', 'female', 'other']);
export const subjectTrackSchema = z.enum(['school', 'madrasa', 'common']);
export const admissionStatusSchema = z.enum([
  'active',
  'transferred',
  'withdrawn',
  'dropout',
  'graduated',
  'archived',
]);
export const guardianRelationSchema = z.enum(['father', 'mother', 'guardian', 'other']);

const optionalString = z.string().trim().max(500).optional().nullable();
const optionalEmail = z
  .string()
  .trim()
  .email('Invalid email address')
  .max(150)
  .optional()
  .nullable()
  .or(z.literal(''));

export const setupWizardSchema = z.object({
  institution: z.object({
    name: z.string().trim().min(2, 'Institution name is required').max(200),
    type: institutionTypeSchema,
    registrationNumber: optionalString,
    panVatNumber: optionalString,
    address: z.string().trim().min(2, 'Address is required').max(300),
    province: z.string().trim().min(2, 'Province is required').max(100),
    district: z.string().trim().min(2, 'District is required').max(100),
    municipality: optionalString,
    wardNumber: optionalString,
    phone: z.string().trim().min(5, 'Phone number is required').max(50),
    email: optionalEmail,
    website: optionalString,
    principalName: z.string().trim().min(2, 'Principal / Director name is required').max(150),
    defaultLanguage: languageSchema.default('ne'),
  }),
  academicYear: z.object({
    name: z.string().trim().min(4, 'Academic year name is required').max(40),
    startDateAd: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Use YYYY-MM-DD format'),
    endDateAd: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Use YYYY-MM-DD format'),
    startDateBs: z.string().trim().max(20).optional().nullable(),
    endDateBs: z.string().trim().max(20).optional().nullable(),
  }),
  admin: z.object({
    fullName: z.string().trim().min(2, 'Admin full name is required').max(150),
    username: z
      .string()
      .trim()
      .min(3, 'Username must be at least 3 characters')
      .max(50)
      .regex(/^[a-zA-Z0-9._-]+$/, 'Username can only contain letters, numbers, dot, underscore, hyphen'),
    password: z.string().min(6, 'Password must be at least 6 characters').max(128),
    email: optionalEmail,
    phone: optionalString,
  }),
  seedSubjectTemplates: z.boolean().default(false),
});

export const createInstitutionSchema = z.object({
  name: z.string().trim().min(2).max(200),
  type: institutionTypeSchema,
  registrationNumber: optionalString,
  panVatNumber: optionalString,
  address: z.string().trim().min(2).max(300),
  province: z.string().trim().min(2).max(100),
  district: z.string().trim().min(2).max(100),
  municipality: optionalString,
  wardNumber: optionalString,
  phone: z.string().trim().min(5).max(50),
  email: optionalEmail,
  website: optionalString,
  principalName: z.string().trim().min(2).max(150),
  defaultLanguage: languageSchema.default('ne'),
  academicYear: optionalString,
});

export const loginSchema = z.object({
  username: z.string().trim().min(1, 'Username is required'),
  password: z.string().min(1, 'Password is required'),
});

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1),
  newPassword: z.string().min(6, 'New password must be at least 6 characters').max(128),
});

export const createUserSchema = z.object({
  institutionId: z.number().int().positive().nullable().optional(),
  roleCode: z.enum(SYSTEM_ROLES),
  username: z
    .string()
    .trim()
    .min(3)
    .max(50)
    .regex(/^[a-zA-Z0-9._-]+$/),
  fullName: z.string().trim().min(2).max(150),
  password: z.string().min(6).max(128),
  email: optionalEmail,
  phone: optionalString,
  language: languageSchema.default('ne'),
});

export const academicYearSchema = z.object({
  name: z.string().trim().min(4).max(40),
  startDateAd: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  endDateAd: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  startDateBs: z.string().trim().max(20).optional().nullable(),
  endDateBs: z.string().trim().max(20).optional().nullable(),
  isCurrent: z.boolean().default(false),
});

export const classSchema = z.object({
  academicYearId: z.number().int().positive().optional().nullable(),
  name: z.string().trim().min(1).max(100),
  nameNe: optionalString,
  nameUr: optionalString,
  track: subjectTrackSchema.default('common'),
  displayOrder: z.number().int().min(0).max(1000).default(0),
  capacity: z.number().int().min(1).max(500).default(40),
});

export const sectionSchema = z.object({
  classId: z.number().int().positive(),
  name: z.string().trim().min(1).max(50),
  roomNumber: optionalString,
  capacity: z.number().int().min(1).max(500).default(40),
});

export const subjectSchema = z.object({
  name: z.string().trim().min(1).max(120),
  nameNe: optionalString,
  nameUr: optionalString,
  code: z.string().trim().min(1).max(30),
  track: subjectTrackSchema.default('common'),
  isOptional: z.boolean().default(false),
  fullMarks: z.number().int().min(1).max(1000).default(100),
  passMarks: z.number().int().min(0).max(1000).default(35),
  theoryMarks: z.number().int().min(0).max(1000).default(75),
  practicalMarks: z.number().int().min(0).max(1000).default(25),
});

export const guardianInputSchema = z.object({
  relation: guardianRelationSchema,
  fullName: z.string().trim().min(2).max(150),
  nepaliName: optionalString,
  phone: z.string().trim().min(5).max(50),
  emergencyPhone: optionalString,
  occupation: optionalString,
  address: optionalString,
  email: optionalEmail,
  isPrimary: z.boolean().default(false),
});

export const studentCreateSchema = z.object({
  admissionNumber: z.string().trim().max(50).optional(), // Auto-generated if omitted
  registrationNumber: optionalString,
  admissionDateAd: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  admissionDateBs: optionalString,
  academicYearId: z.number().int().positive(),
  classId: z.number().int().positive(),
  sectionId: z.number().int().positive().optional().nullable(),
  rollNumber: z.number().int().positive().optional().nullable(),
  firstName: z.string().trim().min(1, 'First name is required').max(100),
  lastName: z.string().trim().min(1, 'Last name is required').max(100),
  nepaliName: optionalString,
  urduName: optionalString,
  dobAd: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Use YYYY-MM-DD format'),
  dobBs: optionalString,
  gender: genderSchema,
  bloodGroup: optionalString,
  religion: optionalString,
  nationality: z.string().trim().min(2).max(60).default('Nepali'),
  previousSchool: optionalString,
  previousClass: optionalString,
  previousResult: optionalString,
  address: z.string().trim().min(2).max(300),
  phone: optionalString,
  email: optionalEmail,
  photoBase64: z.string().max(5_000_000).optional().nullable(),
  photoFileName: z.string().max(200).optional().nullable(),
  guardians: z.array(guardianInputSchema).min(1, 'At least one parent or guardian is required'),
});

export const studentUpdateSchema = z.object({
  id: z.number().int().positive(),
  firstName: z.string().trim().min(1).max(100).optional(),
  lastName: z.string().trim().min(1).max(100).optional(),
  nepaliName: optionalString,
  urduName: optionalString,
  dobAd: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  dobBs: optionalString,
  gender: genderSchema.optional(),
  bloodGroup: optionalString,
  religion: optionalString,
  nationality: z.string().trim().min(2).max(60).optional(),
  previousSchool: optionalString,
  previousClass: optionalString,
  previousResult: optionalString,
  address: z.string().trim().min(2).max(300).optional(),
  phone: optionalString,
  email: optionalEmail,
  rollNumber: z.number().int().positive().optional().nullable(),
  classId: z.number().int().positive().optional(),
  sectionId: z.number().int().positive().optional().nullable(),
  admissionStatus: admissionStatusSchema.optional(),
  photoBase64: z.string().max(5_000_000).optional().nullable(),
  photoFileName: z.string().max(200).optional().nullable(),
  remarks: optionalString,
});

export const studentFilterSchema = z.object({
  search: z.string().trim().max(100).optional(),
  classId: z.number().int().positive().optional(),
  sectionId: z.number().int().positive().optional(),
  academicYearId: z.number().int().positive().optional(),
  admissionStatus: admissionStatusSchema.optional(),
  gender: genderSchema.optional(),
  page: z.number().int().min(1).default(1),
  pageSize: z.number().int().min(1).max(100).default(25),
});
