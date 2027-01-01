import { app, BrowserWindow, ipcMain } from 'electron';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { initializeDatabase } from './db/index.js';
import { AppError, EmsService } from './services/ems-service.js';
import type { BackupType, IpcResult, Language } from '../shared/types.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

let mainWindow: BrowserWindow | null = null;
let emsService: EmsService;
let storageBaseDir: string;

function wrapHandler<T>(fn: () => T | Promise<T>): Promise<IpcResult<T>> {
  return Promise.resolve()
    .then(fn)
    .then((data) => ({ ok: true, data }))
    .catch((err: unknown) => {
      if (err instanceof AppError) {
        return { ok: false, error: err.message, code: err.code };
      }
      const message = err instanceof Error ? err.message : 'Unexpected server error';
      return { ok: false, error: message, code: 'INTERNAL_ERROR' };
    });
}

function registerIpcHandlers() {
  // System & Bootstrap
  ipcMain.handle('system:bootstrap', () => wrapHandler(() => emsService.getBootstrapStatus()));
  ipcMain.handle('system:completeSetup', (_e, input) =>
    wrapHandler(() => emsService.completeSetup(input)),
  );

  // Auth
  ipcMain.handle('auth:login', (_e, input) => wrapHandler(() => emsService.login(input)));
  ipcMain.handle('auth:logout', () => wrapHandler(() => emsService.logout()));
  ipcMain.handle('auth:changePassword', (_e, input) =>
    wrapHandler(() => emsService.changePassword(input)),
  );
  ipcMain.handle('auth:setLanguage', (_e, language: Language) =>
    wrapHandler(() => emsService.setUserLanguage(language)),
  );

  // Institutions
  ipcMain.handle('institutions:list', () => wrapHandler(() => emsService.listInstitutions()));
  ipcMain.handle('institutions:switch', (_e, institutionId: number) =>
    wrapHandler(() => emsService.switchInstitution(institutionId)),
  );
  ipcMain.handle('institutions:create', (_e, input) =>
    wrapHandler(() => emsService.createInstitution(input)),
  );

  // Dashboard
  ipcMain.handle('dashboard:stats', () => wrapHandler(() => emsService.getDashboardStats()));

  // Users & Roles
  ipcMain.handle('roles:list', () => wrapHandler(() => emsService.listRoles()));
  ipcMain.handle('users:list', () => wrapHandler(() => emsService.listUsers()));
  ipcMain.handle('users:create', (_e, input) => wrapHandler(() => emsService.createUser(input)));

  // Academic Years
  ipcMain.handle('academicYears:list', () => wrapHandler(() => emsService.listAcademicYears()));
  ipcMain.handle('academicYears:create', (_e, input) =>
    wrapHandler(() => emsService.createAcademicYear(input)),
  );

  // Classes & Sections
  ipcMain.handle('classes:list', () => wrapHandler(() => emsService.listClasses()));
  ipcMain.handle('classes:create', (_e, input) =>
    wrapHandler(() => emsService.createClass(input)),
  );
  ipcMain.handle('sections:create', (_e, input) =>
    wrapHandler(() => emsService.createSection(input)),
  );

  // Subjects
  ipcMain.handle('subjects:list', () => wrapHandler(() => emsService.listSubjects()));
  ipcMain.handle('subjects:create', (_e, input) =>
    wrapHandler(() => emsService.createSubject(input)),
  );
  ipcMain.handle('subjects:loadTemplates', (_e, track: 'school' | 'madrasa' | 'combined') =>
    wrapHandler(() => emsService.loadSubjectTemplates(track)),
  );

  // Students & Guardians
  ipcMain.handle('students:create', (_e, input) =>
    wrapHandler(() => emsService.createStudent(input)),
  );
  ipcMain.handle('students:list', (_e, filter) =>
    wrapHandler(() => emsService.listStudents(filter)),
  );
  ipcMain.handle('students:profile', (_e, studentId: number) =>
    wrapHandler(() => emsService.getStudentProfile(studentId)),
  );
  ipcMain.handle('students:update', (_e, input) =>
    wrapHandler(() => emsService.updateStudent(input)),
  );
  ipcMain.handle('students:addGuardian', (_e, payload: { studentId: number; guardian: unknown }) =>
    wrapHandler(() => emsService.addGuardian(payload.studentId, payload.guardian)),
  );
  ipcMain.handle('students:idCard', (_e, studentId: number) =>
    wrapHandler(() => emsService.generateStudentIdCardData(studentId)),
  );

  // Audit Logs
  ipcMain.handle('audit:list', (_e, limit?: number) =>
    wrapHandler(() => emsService.listAuditLogs(limit)),
  );

  // Backup & Restore
  ipcMain.handle('backups:list', () => wrapHandler(() => emsService.listBackups()));
  ipcMain.handle('backups:create', (_e, payload?: { backupType?: BackupType; notes?: string }) =>
    wrapHandler(() => emsService.createBackup(payload?.backupType ?? 'manual', payload?.notes)),
  );
  ipcMain.handle('backups:verify', (_e, backupId: number) =>
    wrapHandler(() => emsService.verifyBackup(backupId)),
  );
  ipcMain.handle('backups:restore', (_e, backupId: number) =>
    wrapHandler(() =>
      emsService.restoreBackup(backupId, () => initializeDatabase(storageBaseDir)),
    ),
  );
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1360,
    height: 840,
    minWidth: 1024,
    minHeight: 680,
    title: 'MY EMS — School Management System',
    icon: path.join(__dirname, process.platform === 'win32' ? '../../build/icon.ico' : '../../build/icon.png'),
    backgroundColor: '#fff5f9',
    webPreferences: {
      preload: path.join(__dirname, '../preload/index.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });

  const devUrl = process.env.VITE_DEV_SERVER_URL;
  if (devUrl) {
    void mainWindow.loadURL(devUrl);
  } else {
    void mainWindow.loadFile(path.join(__dirname, '../../dist/renderer/index.html'));
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.whenReady().then(() => {
  // Store database & user files outside the installation directory
  storageBaseDir = path.join(app.getPath('userData'), 'MY_EMS_DATA');
  const dbCtx = initializeDatabase(storageBaseDir);
  emsService = new EmsService(dbCtx);

  registerIpcHandlers();
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
