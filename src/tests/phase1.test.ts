import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { initializeDatabase } from '../main/db/index.js';
import { AppError, EmsService } from '../main/services/ems-service.js';
import { adToBs, bsToAd } from '../shared/date-utils.js';
import { createTranslator, getDirection } from '../renderer/i18n/translations.js';

describe('MY EMS — Phase 1 Foundation Integration Tests', () => {
  let tempDir: string;
  let service: EmsService;
  let dbCtx: ReturnType<typeof initializeDatabase>;

  beforeEach(() => {
    tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'my-ems-test-'));
    dbCtx = initializeDatabase(tempDir);
    service = new EmsService(dbCtx);
  });

  afterEach(() => {
    try {
      dbCtx.sqlite.close();
    } catch {
      // may already be closed during restart test
    }
    fs.rmSync(tempDir, { recursive: true, force: true });
  });

  function runDefaultSetup(type: 'school' | 'madrasa' | 'combined' = 'combined') {
    return service.completeSetup({
      institution: {
        name: 'Al-Noor Model School & Madrasa',
        type,
        address: 'Kalanki',
        province: 'Bagmati Province',
        district: 'Kathmandu',
        phone: '9800000000',
        principalName: 'Principal User',
        defaultLanguage: 'ne',
      },
      academicYear: {
        name: '2083/2084',
        startDateAd: '2026-04-14',
        endDateAd: '2027-04-13',
      },
      admin: {
        fullName: 'System Admin',
        username: 'superadmin',
        password: 'StrongPassword123',
      },
      seedSubjectTemplates: true,
    });
  }

  it('starts clean with zero dummy students and completes setup wizard', () => {
    const bootBefore = service.getBootstrapStatus();
    expect(bootBefore.needsSetup).toBe(true);
    expect(bootBefore.institutionCount).toBe(0);

    const setup = runDefaultSetup('combined');
    expect(setup.institution.type).toBe('combined');
    expect(setup.user.roleCode).toBe('super_admin');

    const stats = service.getDashboardStats();
    expect(stats.totalStudents).toBe(0);
    expect(stats.activeStudents).toBe(0);
    expect(stats.totalSubjects).toBe(22); // 8 school + 14 madrasa templates
    expect(stats.totalClasses).toBe(0);
  });

  it('enforces login, password hashing, logout, and language persistence', () => {
    runDefaultSetup('school');
    service.logout();

    expect(() =>
      service.login({ username: 'superadmin', password: 'WrongPassword' }),
    ).toThrow(AppError);

    const loggedIn = service.login({ username: 'superadmin', password: 'StrongPassword123' });
    expect(loggedIn.user.username).toBe('superadmin');

    service.setUserLanguage('ur');
    expect(service.getCurrentUser()?.language).toBe('ur');

    service.logout();
    const relogin = service.login({ username: 'superadmin', password: 'StrongPassword123' });
    expect(relogin.user.language).toBe('ur');
  });

  it('supports student admission, duplicate prevention, search, history, and QR ID card', async () => {
    runDefaultSetup('combined');
    const years = service.listAcademicYears();
    const cls = service.createClass({ name: 'Grade 1', track: 'school', displayOrder: 1, capacity: 40 });
    const cls2 = service.createClass({ name: 'Grade 2', track: 'school', displayOrder: 2, capacity: 40 });
    const sec = service.createSection({ classId: cls.id, name: 'A', capacity: 40 });

    const student = service.createStudent({
      admissionDateAd: '2026-04-20',
      academicYearId: years[0].id,
      classId: cls.id,
      sectionId: sec.id,
      rollNumber: 1,
      firstName: 'Aarav',
      lastName: 'Sharma',
      nepaliName: 'आरव शर्मा',
      dobAd: '2018-05-10',
      gender: 'male',
      nationality: 'Nepali',
      address: 'Kathmandu',
      guardians: [
        {
          relation: 'father',
          fullName: 'Ramesh Sharma',
          phone: '9841000001',
          isPrimary: true,
        },
      ],
    });

    expect(student.admissionNumber).toMatch(/^ADM-\d{4}-0001$/);

    // Duplicate admission number prevention
    expect(() =>
      service.createStudent({
        admissionNumber: student.admissionNumber,
        admissionDateAd: '2026-04-20',
        academicYearId: years[0].id,
        classId: cls.id,
        firstName: 'Dup',
        lastName: 'Test',
        dobAd: '2018-01-01',
        gender: 'male',
        nationality: 'Nepali',
        address: 'Kathmandu',
        guardians: [{ relation: 'father', fullName: 'Parent', phone: '9800000001', isPrimary: true }],
      }),
    ).toThrow(/Duplicate admission number/);

    // Search
    const searchRes = service.listStudents({ search: 'Aarav', page: 1, pageSize: 10 });
    expect(searchRes.total).toBe(1);

    // Promote / update status -> history preserved
    service.updateStudent({
      id: student.id,
      classId: cls2.id,
      remarks: 'Promoted to Grade 2',
    });

    const profile = service.getStudentProfile(student.id);
    expect(profile.guardians.length).toBe(1);
    expect(profile.history.length).toBe(2);
    expect(profile.history.some((h) => h.action === 'admission')).toBe(true);
    expect(profile.history.some((h) => h.action === 'promotion')).toBe(true);

    // QR ID Card
    const card = await service.generateStudentIdCardData(student.id);
    expect(card.qrDataUrl).toMatch(/^data:image\/png;base64,/);
  });

  it('enforces multi-institution data isolation and RBAC permissions', () => {
    runDefaultSetup('school');
    const instA = service.listInstitutions()[0];
    const ayA = service.listAcademicYears()[0];
    const clsA = service.createClass({ name: 'Class A1', track: 'school', displayOrder: 1, capacity: 30 });
    service.createStudent({
      admissionDateAd: '2026-04-20',
      academicYearId: ayA.id,
      classId: clsA.id,
      firstName: 'Student',
      lastName: 'One',
      dobAd: '2017-02-02',
      gender: 'female',
      nationality: 'Nepali',
      address: 'Lalitpur',
      guardians: [{ relation: 'mother', fullName: 'Mother One', phone: '9811111111', isPrimary: true }],
    });

    // Create Institution B
    const instB = service.createInstitution({
      name: 'Madrasa Noor-ul-Huda',
      type: 'madrasa',
      address: 'Birgunj',
      province: 'Madhesh Province',
      district: 'Parsa',
      phone: '9800000099',
      principalName: 'Maulana Sahib',
      defaultLanguage: 'ur',
    });

    // Switch to Institution B as Super Admin -> must see 0 students
    service.switchInstitution(instB.id);
    expect(service.listStudents().total).toBe(0);

    // Create a Teacher user in Institution A
    service.createUser({
      institutionId: instA.id,
      roleCode: 'teacher',
      username: 'teacher1',
      fullName: 'Teacher One',
      password: 'TeacherPassword123',
      language: 'ne',
    });

    service.logout();
    service.login({ username: 'teacher1', password: 'TeacherPassword123' });

    // Teacher can view Institution A students
    expect(service.listStudents().total).toBe(1);
    // Teacher CANNOT switch to Institution B
    expect(() => service.switchInstitution(instB.id)).toThrow(AppError);
    // Teacher CANNOT create users or backups
    expect(() =>
      service.createUser({
        roleCode: 'teacher',
        username: 'teacher2',
        fullName: 'Unauthorized',
        password: 'Password123',
        language: 'ne',
      }),
    ).toThrow(AppError);
    expect(() => service.listBackups()).toThrow(AppError);
  });

  it('creates, verifies, and safely restores SQLite backups and persists after restart', async () => {
    runDefaultSetup('madrasa');
    const ay = service.listAcademicYears()[0];
    const cls = service.createClass({ name: 'Hifz 1', track: 'madrasa', displayOrder: 1, capacity: 25 });
    service.createStudent({
      admissionDateAd: '2026-04-20',
      academicYearId: ay.id,
      classId: cls.id,
      firstName: 'Yusuf',
      lastName: 'Khan',
      dobAd: '2016-06-15',
      gender: 'male',
      nationality: 'Nepali',
      address: 'Nepalgunj',
      guardians: [{ relation: 'father', fullName: 'Tariq Khan', phone: '9822222222', isPrimary: true }],
    });

    const backup = await service.createBackup('manual', 'Before second admission');
    const verify = service.verifyBackup(backup.id);
    expect(verify.valid).toBe(true);

    // Add a second student AFTER backup
    service.createStudent({
      admissionDateAd: '2026-04-21',
      academicYearId: ay.id,
      classId: cls.id,
      firstName: 'Second',
      lastName: 'Student',
      dobAd: '2016-07-15',
      gender: 'male',
      nationality: 'Nepali',
      address: 'Nepalgunj',
      guardians: [{ relation: 'father', fullName: 'Father Two', phone: '9833333333', isPrimary: true }],
    });
    expect(service.listStudents().total).toBe(2);

    // Restore to backup 1 -> automatically creates pre_restore backup and rolls back to 1 student
    const restoreRes = await service.restoreBackup(backup.id, () => {
      dbCtx = initializeDatabase(tempDir);
      return dbCtx;
    });
    expect(restoreRes.restored).toBe(true);
    expect(service.listStudents().total).toBe(1);

    // Simulate application restart
    dbCtx.sqlite.close();
    dbCtx = initializeDatabase(tempDir);
    service = new EmsService(dbCtx);
    service.login({ username: 'superadmin', password: 'StrongPassword123' });
    expect(service.listStudents().total).toBe(1);
    expect(service.getBootstrapStatus().needsSetup).toBe(false);
  });

  it('supports accurate BS/AD date conversion and Nepali/English/Urdu RTL i18n', () => {
    const ad = '2026-04-14';
    const bs = adToBs(ad);
    expect(bs).toBeTruthy();
    expect(bsToAd(bs!)).toBe(ad);

    expect(getDirection('ne')).toBe('ltr');
    expect(getDirection('en')).toBe('ltr');
    expect(getDirection('ur')).toBe('rtl');

    expect(createTranslator('ne')('navDashboard')).toBe('ड्यासबोर्ड');
    expect(createTranslator('en')('navDashboard')).toBe('Dashboard');
    expect(createTranslator('ur')('navDashboard')).toBe('ڈیش بورڈ');
  });
});
