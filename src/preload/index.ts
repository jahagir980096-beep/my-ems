import { contextBridge, ipcRenderer } from 'electron';
import type { BackupType, Language } from '../shared/types.js';

const myEmsApi = {
  system: {
    bootstrap: () => ipcRenderer.invoke('system:bootstrap'),
    completeSetup: (input: unknown) => ipcRenderer.invoke('system:completeSetup', input),
  },
  auth: {
    login: (input: { username: string; password: string }) =>
      ipcRenderer.invoke('auth:login', input),
    logout: () => ipcRenderer.invoke('auth:logout'),
    changePassword: (input: { currentPassword: string; newPassword: string }) =>
      ipcRenderer.invoke('auth:changePassword', input),
    setLanguage: (language: Language) => ipcRenderer.invoke('auth:setLanguage', language),
  },
  institutions: {
    list: () => ipcRenderer.invoke('institutions:list'),
    switch: (institutionId: number) => ipcRenderer.invoke('institutions:switch', institutionId),
    create: (input: unknown) => ipcRenderer.invoke('institutions:create', input),
  },
  dashboard: {
    stats: () => ipcRenderer.invoke('dashboard:stats'),
  },
  roles: {
    list: () => ipcRenderer.invoke('roles:list'),
  },
  users: {
    list: () => ipcRenderer.invoke('users:list'),
    create: (input: unknown) => ipcRenderer.invoke('users:create', input),
  },
  academicYears: {
    list: () => ipcRenderer.invoke('academicYears:list'),
    create: (input: unknown) => ipcRenderer.invoke('academicYears:create', input),
  },
  classes: {
    list: () => ipcRenderer.invoke('classes:list'),
    create: (input: unknown) => ipcRenderer.invoke('classes:create', input),
  },
  sections: {
    create: (input: unknown) => ipcRenderer.invoke('sections:create', input),
  },
  subjects: {
    list: () => ipcRenderer.invoke('subjects:list'),
    create: (input: unknown) => ipcRenderer.invoke('subjects:create', input),
    loadTemplates: (track: 'school' | 'madrasa' | 'combined') =>
      ipcRenderer.invoke('subjects:loadTemplates', track),
  },
  students: {
    create: (input: unknown) => ipcRenderer.invoke('students:create', input),
    list: (filter?: unknown) => ipcRenderer.invoke('students:list', filter),
    profile: (studentId: number) => ipcRenderer.invoke('students:profile', studentId),
    update: (input: unknown) => ipcRenderer.invoke('students:update', input),
    addGuardian: (studentId: number, guardian: unknown) =>
      ipcRenderer.invoke('students:addGuardian', { studentId, guardian }),
    idCard: (studentId: number) => ipcRenderer.invoke('students:idCard', studentId),
  },
  audit: {
    list: (limit?: number) => ipcRenderer.invoke('audit:list', limit),
  },
  backups: {
    list: () => ipcRenderer.invoke('backups:list'),
    create: (payload?: { backupType?: BackupType; notes?: string }) =>
      ipcRenderer.invoke('backups:create', payload),
    verify: (backupId: number) => ipcRenderer.invoke('backups:verify', backupId),
    restore: (backupId: number) => ipcRenderer.invoke('backups:restore', backupId),
  },
};

contextBridge.exposeInMainWorld('myEms', myEmsApi);

export type MyEmsApi = typeof myEmsApi;
