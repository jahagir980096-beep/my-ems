# MY EDUCATION MANAGEMENT SYSTEM (MY EMS)

Offline-First **School & Madrasa Management System** for Nepal built with **Electron + React + TypeScript + SQLite + Drizzle ORM**.

## Current Phase: Phase 1 — Foundation

### Implemented Modules
- **Electron Secure Architecture**: `contextIsolation: true`, `nodeIntegration: false`, `sandbox: true`, allowlisted IPC preload bridge (`src/preload/index.ts`)
- **SQLite Database (`my_school_madrasa.db`) + Drizzle ORM**: stored in `app.getPath('userData')/MY_EMS_DATA/` outside the installation folder, with WAL mode and foreign keys enforced
- **First-Run Institution Setup Wizard**: School / Madrasa / School + Madrasa Combined mode, BS/AD academic year, Super Admin account creation, optional standard curriculum subject templates (zero dummy students/teachers/payments)
- **Authentication & RBAC**: scrypt password hashing with random salt, timing-safe comparison, 12 initial system roles, module/action permissions
- **Multi-Institution Data Isolation**: every tenant table scoped by `institution_id`
- **3-Language System + Urdu RTL**: Nepali (`ne`), English (`en`), Urdu (`ur` with `dir="rtl"`)
- **BS / AD Date Converter**: offline Bikram Sambat ↔ Gregorian conversion (`2070–2090 BS`)
- **Academic Setup**: dynamic Academic Years, Classes, Sections, School/Madrasa/Custom Subjects
- **Student & Guardian Management**: admission with auto-generated admission number, duplicate prevention, photo upload, search & filter, student profile, permanent enrollment history, status/class updates, printable QR ID Card
- **Audit Logging**: records setup, login/logout, user creation, class/section/subject/student mutations, backups, and restores
- **Backup & Restore**: online SQLite backup API, SHA-256 checksum verification, mandatory automatic `pre_restore` safety backup before restoring

### Commands
- `npm install` — install dependencies
- `npm run typecheck` — verify TypeScript (renderer + electron main/preload)
- `npm test` — run Vitest integration tests against real SQLite
- `npm run build:renderer` — build React renderer
- `npm run build:electron` — compile Electron main & preload
- `npm run electron:start` — launch desktop app (requires built renderer + electron)

> Note: EXE packaging / installer / release build is intentionally NOT configured yet per project requirements.
