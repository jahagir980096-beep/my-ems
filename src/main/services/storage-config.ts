import fs from 'node:fs';
import path from 'node:path';

export interface StorageLocationConfig {
  selectedDrivePath: string | null;
  defaultDataPath: string;
  autoBackupOnClose: boolean;
  lastSavedAt: string | null;
  recoveryModeActive: boolean;
}

/**
 * Atomic JSON write using write-to-temp + fsync + rename so power failures
 * cannot leave half-written/corrupted config files.
 */
export function atomicWriteJson(filePath: string, data: unknown): void {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  const tmpPath = `${filePath}.tmp`;
  const fd = fs.openSync(tmpPath, 'w');
  try {
    fs.writeFileSync(fd, JSON.stringify(data, null, 2), 'utf-8');
    fs.fsyncSync(fd);
  } finally {
    fs.closeSync(fd);
  }
  fs.renameSync(tmpPath, filePath);
}

/**
 * Manages the user-selected drive/folder for database & backups.
 * Automatically falls back to the default local data path if the selected
 * external drive is disconnected or unavailable after a power failure.
 */
export class StorageConfigService {
  private readonly configPath: string;

  constructor(
    private readonly userDataDir: string,
    private readonly defaultDataDir: string,
  ) {
    this.configPath = path.join(userDataDir, 'storage-config.json');
    fs.mkdirSync(this.defaultDataDir, { recursive: true });
  }

  getConfig(): StorageLocationConfig {
    let parsed: Partial<StorageLocationConfig> = {};
    if (fs.existsSync(this.configPath)) {
      try {
        parsed = JSON.parse(fs.readFileSync(this.configPath, 'utf-8'));
      } catch {
        // Power-fail corruption guard: fall back safely
        parsed = {};
      }
    }

    const selected = parsed.selectedDrivePath ?? null;
    const selectedAvailable = selected ? fs.existsSync(selected) : false;

    return {
      selectedDrivePath: selectedAvailable ? selected : null,
      defaultDataPath: this.defaultDataDir,
      autoBackupOnClose: parsed.autoBackupOnClose ?? true,
      lastSavedAt: parsed.lastSavedAt ?? null,
      recoveryModeActive: Boolean(selected && !selectedAvailable),
    };
  }

  getEffectiveDataDir(): string {
    const cfg = this.getConfig();
    if (cfg.selectedDrivePath && fs.existsSync(cfg.selectedDrivePath)) {
      return cfg.selectedDrivePath;
    }
    return this.defaultDataDir;
  }

  setDrivePath(drivePath: string | null): StorageLocationConfig {
    if (drivePath) {
      fs.mkdirSync(drivePath, { recursive: true });
    }
    const next: StorageLocationConfig = {
      selectedDrivePath: drivePath,
      defaultDataPath: this.defaultDataDir,
      autoBackupOnClose: true,
      lastSavedAt: new Date().toISOString(),
      recoveryModeActive: false,
    };
    atomicWriteJson(this.configPath, next);
    return next;
  }

  recordHeartbeat(): void {
    const current = this.getConfig();
    atomicWriteJson(this.configPath, {
      ...current,
      lastSavedAt: new Date().toISOString(),
    });
  }
}
