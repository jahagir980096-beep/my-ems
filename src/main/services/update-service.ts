import fs from 'node:fs';
import path from 'node:path';
import { computeSha256 } from './security.js';

export const APP_VERSION = '1.0.28';
export const DEVELOPER_NAME = 'जाहागिर (Jahagir)';
export const DEVELOPER_CODE = '+977 9800961009';

/**
 * Configure the remote release metadata URL via environment variable in production.
 * NOTE: Never expose the underlying hosting provider name in user-facing UI strings.
 */
const DEFAULT_UPDATE_MANIFEST_URL = process.env.MY_EMS_UPDATE_URL || '';

export interface UpdateCheckResult {
  currentVersion: string;
  latestVersion: string;
  updateAvailable: boolean;
  releaseNotes: string;
  downloadUrl?: string;
  sha256?: string;
  checkedAt: string;
  channel: 'online' | 'offline';
  message: string;
}

export function compareVersions(a: string, b: string): number {
  const pa = a.replace(/^v/i, '').split('.').map((n) => Number.parseInt(n, 10) || 0);
  const pb = b.replace(/^v/i, '').split('.').map((n) => Number.parseInt(n, 10) || 0);
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const diff = (pa[i] ?? 0) - (pb[i] ?? 0);
    if (diff !== 0) return diff > 0 ? 1 : -1;
  }
  return 0;
}

export class UpdateService {
  private readonly updatesDir: string;

  constructor(storageBaseDir: string, private readonly manifestUrl = DEFAULT_UPDATE_MANIFEST_URL) {
    this.updatesDir = path.join(storageBaseDir, 'updates');
    fs.mkdirSync(this.updatesDir, { recursive: true });
  }

  /**
   * Checks for a newer release from the configured HTTPS release feed.
   * User-facing messages intentionally remain provider-agnostic.
   */
  async checkOnlineUpdate(): Promise<UpdateCheckResult> {
    const checkedAt = new Date().toISOString();

    if (!this.manifestUrl) {
      return {
        currentVersion: APP_VERSION,
        latestVersion: APP_VERSION,
        updateAvailable: false,
        releaseNotes: '',
        checkedAt,
        channel: 'online',
        message: 'Online update server is not configured yet.',
      };
    }

    try {
      const res = await fetch(this.manifestUrl, {
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) {
        return {
          currentVersion: APP_VERSION,
          latestVersion: APP_VERSION,
          updateAvailable: false,
          releaseNotes: '',
          checkedAt,
          channel: 'online',
          message: 'Unable to reach update service right now. Please try again later.',
        };
      }

      const json = (await res.json()) as {
        tag_name?: string;
        version?: string;
        body?: string;
        releaseNotes?: string;
        assets?: { name: string; browser_download_url: string }[];
        downloadUrl?: string;
        sha256?: string;
      };

      const latest = (json.version || json.tag_name || APP_VERSION).replace(/^v/i, '');
      const isNewer = compareVersions(latest, APP_VERSION) > 0;
      const installerAsset = json.assets?.find((a) =>
        /\.(exe|msi|zip|myems-update)$/i.test(a.name),
      );

      return {
        currentVersion: APP_VERSION,
        latestVersion: latest,
        updateAvailable: isNewer,
        releaseNotes: json.releaseNotes || json.body || '',
        downloadUrl: json.downloadUrl || installerAsset?.browser_download_url,
        sha256: json.sha256,
        checkedAt,
        channel: 'online',
        message: isNewer
          ? `New version v${latest} is available.`
          : `You are running the latest version (v${APP_VERSION}).`,
      };
    } catch {
      return {
        currentVersion: APP_VERSION,
        latestVersion: APP_VERSION,
        updateAvailable: false,
        releaseNotes: '',
        checkedAt,
        channel: 'online',
        message: 'Offline mode detected. Use Offline Update Package to upgrade.',
      };
    }
  }

  /**
   * Verifies and stages a local offline update package file with SHA-256 checksum.
   */
  stageOfflineUpdate(localFilePath: string, expectedSha256?: string): {
    staged: boolean;
    stagedPath: string;
    sizeBytes: number;
    sha256: string;
    message: string;
  } {
    if (!fs.existsSync(localFilePath)) {
      throw new Error('Selected update package file was not found.');
    }

    const buffer = fs.readFileSync(localFilePath);
    const sha256 = computeSha256(buffer);
    if (expectedSha256 && sha256.toLowerCase() !== expectedSha256.trim().toLowerCase()) {
      throw new Error('Offline update package checksum verification failed.');
    }

    const stagedPath = path.join(this.updatesDir, path.basename(localFilePath));
    fs.writeFileSync(stagedPath, buffer);

    return {
      staged: true,
      stagedPath,
      sizeBytes: buffer.length,
      sha256,
      message: 'Offline update package verified and staged safely.',
    };
  }
}
