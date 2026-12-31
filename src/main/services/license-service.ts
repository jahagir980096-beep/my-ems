import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

export interface LicenseState {
  deviceId: string;
  mode: 'trial' | 'licensed' | 'expired';
  plan: 'trial_30' | 'yearly' | 'lifetime' | 'none';
  activatedAt: string | null;
  expiresAt: string | null;
  daysRemaining: number;
  lastSeenAt: string;
  licenseKeyMask: string | null;
  valid: boolean;
  message: string;
}

interface StoredLicenseFile {
  deviceId: string;
  firstRunAt: string;
  lastSeenAt: string;
  licenseKey?: string;
  plan?: 'trial_30' | 'yearly' | 'lifetime';
  expiresAt?: string | null;
  signature: string;
}

const DEFAULT_SIGNING_SECRET =
  process.env.MY_EMS_LICENSE_SECRET || 'MY-EMS-980096100-JAHAGIR-DEVICE-LOCK-V1';

/**
 * Generates a deterministic hardware-based Device ID for single-device locking.
 */
export function getDeviceId(): string {
  const cpus = os.cpus();
  const cpuModel = cpus[0]?.model ?? 'unknown-cpu';
  const netIfs = os.networkInterfaces();
  const macs: string[] = [];

  for (const name of Object.keys(netIfs).sort()) {
    for (const iface of netIfs[name] ?? []) {
      if (!iface.internal && iface.mac && iface.mac !== '00:00:00:00:00:00') {
        macs.push(iface.mac);
      }
    }
  }

  const raw = [
    os.hostname(),
    os.platform(),
    os.arch(),
    cpuModel,
    macs.sort()[0] ?? 'no-mac',
  ].join('|');

  const hash = crypto.createHash('sha256').update(raw).digest('hex').toUpperCase();
  return `EMS-DEV-${hash.slice(0, 4)}-${hash.slice(4, 8)}-${hash.slice(8, 12)}`;
}

function hmacSign(payload: string, secret = DEFAULT_SIGNING_SECRET): string {
  return crypto.createHmac('sha256', secret).update(payload).digest('hex').toUpperCase();
}

/**
 * Creates a single-device license key (intended for developer key generator tool).
 * Format: MYEMS-<PLAN>-<EXPIRY_YYYYMMDD|LIFE>-<HMAC12>
 */
export function createDeviceLicenseKey(
  deviceId: string,
  plan: 'trial_30' | 'yearly' | 'lifetime',
  issuedDate = new Date(),
  secret = DEFAULT_SIGNING_SECRET,
): string {
  let expiryTag = 'LIFE';
  if (plan === 'trial_30') {
    const exp = new Date(issuedDate.getTime() + 30 * 86_400_000);
    expiryTag = exp.toISOString().slice(0, 10).replace(/-/g, '');
  } else if (plan === 'yearly') {
    const exp = new Date(issuedDate.getTime() + 365 * 86_400_000);
    expiryTag = exp.toISOString().slice(0, 10).replace(/-/g, '');
  }

  const planCode = plan === 'trial_30' ? 'T30' : plan === 'yearly' ? 'YR1' : 'LFT';
  const payload = `${deviceId.trim().toUpperCase()}|${planCode}|${expiryTag}`;
  const sig = hmacSign(payload, secret).slice(0, 12);
  return `MYEMS-${planCode}-${expiryTag}-${sig}`;
}

export function verifyDeviceLicenseKey(
  deviceId: string,
  key: string,
  secret = DEFAULT_SIGNING_SECRET,
): { valid: boolean; plan?: 'trial_30' | 'yearly' | 'lifetime'; expiresAt?: string | null; reason?: string } {
  const cleanKey = key.trim().toUpperCase();
  const match = /^MYEMS-(T30|YR1|LFT)-(\d{8}|LIFE)-([A-F0-9]{12})$/.exec(cleanKey);
  if (!match) {
    return { valid: false, reason: 'Invalid license key format.' };
  }

  const [, planCode, expiryTag, providedSig] = match;
  const payload = `${deviceId.trim().toUpperCase()}|${planCode}|${expiryTag}`;
  const expectedSig = hmacSign(payload, secret).slice(0, 12);

  if (
    providedSig.length !== expectedSig.length ||
    !crypto.timingSafeEqual(Buffer.from(providedSig), Buffer.from(expectedSig))
  ) {
    return { valid: false, reason: 'License key does not match this device.' };
  }

  const plan: 'trial_30' | 'yearly' | 'lifetime' =
    planCode === 'T30' ? 'trial_30' : planCode === 'YR1' ? 'yearly' : 'lifetime';

  let expiresAt: string | null = null;
  if (expiryTag !== 'LIFE') {
    const iso = `${expiryTag.slice(0, 4)}-${expiryTag.slice(4, 6)}-${expiryTag.slice(6, 8)}T23:59:59.999Z`;
    expiresAt = iso;
    if (Date.now() > new Date(iso).getTime()) {
      return { valid: false, reason: 'License key has expired.' };
    }
  }

  return { valid: true, plan, expiresAt };
}

export class LicenseService {
  private readonly filePath: string;
  private readonly deviceId: string;

  constructor(storageBaseDir: string) {
    this.filePath = path.join(storageBaseDir, 'data', 'license.json');
    this.deviceId = getDeviceId();
    fs.mkdirSync(path.dirname(this.filePath), { recursive: true });
  }

  private signState(data: Omit<StoredLicenseFile, 'signature'>): string {
    return hmacSign(JSON.stringify(data));
  }

  private readOrCreate(): StoredLicenseFile {
    const now = new Date();
    const nowIso = now.toISOString();

    if (fs.existsSync(this.filePath)) {
      try {
        const parsed = JSON.parse(fs.readFileSync(this.filePath, 'utf-8')) as StoredLicenseFile;
        const { signature, ...rest } = parsed;
        if (signature === this.signState(rest) && rest.deviceId === this.deviceId) {
          // Update lastSeenAt only forward to guard against simple clock rollback
          if (now.getTime() > new Date(rest.lastSeenAt).getTime()) {
            const updated: Omit<StoredLicenseFile, 'signature'> = { ...rest, lastSeenAt: nowIso };
            const full: StoredLicenseFile = { ...updated, signature: this.signState(updated) };
            fs.writeFileSync(this.filePath, JSON.stringify(full, null, 2), 'utf-8');
            return full;
          }
          return parsed;
        }
      } catch {
        // Fall through to recreate state as expired/locked
      }
    }

    // First launch on this device: start 30-day trial
    const trialEnd = new Date(now.getTime() + 30 * 86_400_000).toISOString();
    const initial: Omit<StoredLicenseFile, 'signature'> = {
      deviceId: this.deviceId,
      firstRunAt: nowIso,
      lastSeenAt: nowIso,
      plan: 'trial_30',
      expiresAt: trialEnd,
    };
    const full: StoredLicenseFile = { ...initial, signature: this.signState(initial) };
    fs.writeFileSync(this.filePath, JSON.stringify(full, null, 2), 'utf-8');
    return full;
  }

  getStatus(): LicenseState {
    const stored = this.readOrCreate();
    const nowMs = Math.max(Date.now(), new Date(stored.lastSeenAt).getTime());

    if (stored.licenseKey) {
      const check = verifyDeviceLicenseKey(this.deviceId, stored.licenseKey);
      if (!check.valid) {
        return {
          deviceId: this.deviceId,
          mode: 'expired',
          plan: stored.plan ?? 'none',
          activatedAt: stored.firstRunAt,
          expiresAt: stored.expiresAt ?? null,
          daysRemaining: 0,
          lastSeenAt: stored.lastSeenAt,
          licenseKeyMask: `${stored.licenseKey.slice(0, 14)}****`,
          valid: false,
          message: check.reason ?? 'License invalid.',
        };
      }
      const daysRemaining = check.expiresAt
        ? Math.max(0, Math.ceil((new Date(check.expiresAt).getTime() - nowMs) / 86_400_000))
        : 9999;
      return {
        deviceId: this.deviceId,
        mode: 'licensed',
        plan: check.plan ?? 'yearly',
        activatedAt: stored.firstRunAt,
        expiresAt: check.expiresAt ?? null,
        daysRemaining,
        lastSeenAt: stored.lastSeenAt,
        licenseKeyMask: `${stored.licenseKey.slice(0, 14)}****`,
        valid: true,
        message: check.plan === 'lifetime' ? 'Lifetime single-device license active.' : `License active (${daysRemaining} days remaining).`,
      };
    }

    const expMs = stored.expiresAt ? new Date(stored.expiresAt).getTime() : 0;
    const daysRemaining = Math.max(0, Math.ceil((expMs - nowMs) / 86_400_000));
    const active = daysRemaining > 0;

    return {
      deviceId: this.deviceId,
      mode: active ? 'trial' : 'expired',
      plan: 'trial_30',
      activatedAt: stored.firstRunAt,
      expiresAt: stored.expiresAt ?? null,
      daysRemaining,
      lastSeenAt: stored.lastSeenAt,
      licenseKeyMask: null,
      valid: active,
      message: active
        ? `30-day trial active (${daysRemaining} days left on this device).`
        : '30-day trial has expired. Enter a valid single-device license key.',
    };
  }

  activateKey(licenseKey: string): LicenseState {
    const check = verifyDeviceLicenseKey(this.deviceId, licenseKey);
    if (!check.valid) {
      throw new Error(check.reason ?? 'Invalid license key for this device.');
    }

    const nowIso = new Date().toISOString();
    const updated: Omit<StoredLicenseFile, 'signature'> = {
      deviceId: this.deviceId,
      firstRunAt: nowIso,
      lastSeenAt: nowIso,
      licenseKey: licenseKey.trim().toUpperCase(),
      plan: check.plan,
      expiresAt: check.expiresAt ?? null,
    };
    const full: StoredLicenseFile = { ...updated, signature: this.signState(updated) };
    fs.writeFileSync(this.filePath, JSON.stringify(full, null, 2), 'utf-8');
    return this.getStatus();
  }
}
