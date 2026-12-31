/// <reference types="vite/client" />
import type { IpcResult, Language, BackupType } from '@shared/types';

declare global {
  interface Window {
    myEms: {
      system: {
        bootstrap: () => Promise<IpcResult<any>>;
        completeSetup: (input: unknown) => Promise<IpcResult<any>>;
      };
      auth: {
        login: (input: { username: string; password: string }) => Promise<IpcResult<any>>;
        logout: () => Promise<IpcResult<any>>;
        changePassword: (input: {
          currentPassword: string;
          newPassword: string;
        }) => Promise<IpcResult<any>>;
        setLanguage: (language: Language) => Promise<IpcResult<{ language: Language }>>;
      };
      institutions: {
        list: () => Promise<IpcResult<any[]>>;
        switch: (institutionId: number) => Promise<IpcResult<any>>;
        create: (input: unknown) => Promise<IpcResult<any>>;
      };
      dashboard: {
        stats: () => Promise<IpcResult<any>>;
      };
      roles: {
        list: () => Promise<IpcResult<any[]>>;
      };
      users: {
        list: () => Promise<IpcResult<any[]>>;
        create: (input: unknown) => Promise<IpcResult<any>>;
      };
      academicYears: {
        list: () => Promise<IpcResult<any[]>>;
        create: (input: unknown) => Promise<IpcResult<any>>;
      };
      classes: {
        list: () => Promise<IpcResult<any[]>>;
        create: (input: unknown) => Promise<IpcResult<any>>;
      };
      sections: {
        create: (input: unknown) => Promise<IpcResult<any>>;
      };
      subjects: {
        list: () => Promise<IpcResult<any[]>>;
        create: (input: unknown) => Promise<IpcResult<any>>;
        loadTemplates: (
          track: 'school' | 'madrasa' | 'combined',
        ) => Promise<IpcResult<{ inserted: number }>>;
      };
      students: {
        create: (input: unknown) => Promise<IpcResult<any>>;
        list: (filter?: unknown) => Promise<IpcResult<any>>;
        profile: (studentId: number) => Promise<IpcResult<any>>;
        update: (input: unknown) => Promise<IpcResult<any>>;
        addGuardian: (studentId: number, guardian: unknown) => Promise<IpcResult<any>>;
        idCard: (studentId: number) => Promise<IpcResult<any>>;
      };
      audit: {
        list: (limit?: number) => Promise<IpcResult<any[]>>;
      };
      backups: {
        list: () => Promise<IpcResult<any[]>>;
        create: (payload?: {
          backupType?: BackupType;
          notes?: string;
        }) => Promise<IpcResult<any>>;
        verify: (backupId: number) => Promise<IpcResult<any>>;
        restore: (backupId: number) => Promise<IpcResult<any>>;
      };
    };
  }
}

export {};
