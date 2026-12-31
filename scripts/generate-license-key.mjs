#!/usr/bin/env node
/**
 * MY EMS — Single-Device License Key Generator
 * Developer: जाहागिर (Jahagir) | Code: 980096100
 *
 * Usage:
 *   node scripts/generate-license-key.mjs <DEVICE_ID> [trial_30|yearly|lifetime]
 *
 * Example:
 *   node scripts/generate-license-key.mjs EMS-DEV-A1B2-C3D4-E5F6 trial_30
 */

import crypto from 'node:crypto';

const secret =
  process.env.MY_EMS_LICENSE_SECRET || 'MY-EMS-980096100-JAHAGIR-DEVICE-LOCK-V1';

const [, , deviceIdArg, planArg = 'trial_30'] = process.argv;

if (!deviceIdArg) {
  console.error('Usage: node scripts/generate-license-key.mjs <DEVICE_ID> [trial_30|yearly|lifetime]');
  process.exit(1);
}

if (!['trial_30', 'yearly', 'lifetime'].includes(planArg)) {
  console.error('Invalid plan. Choose one of: trial_30, yearly, lifetime');
  process.exit(1);
}

const deviceId = deviceIdArg.trim().toUpperCase();
const now = new Date();
let expiryTag = 'LIFE';
if (planArg === 'trial_30') {
  expiryTag = new Date(now.getTime() + 30 * 86_400_000).toISOString().slice(0, 10).replace(/-/g, '');
} else if (planArg === 'yearly') {
  expiryTag = new Date(now.getTime() + 365 * 86_400_000).toISOString().slice(0, 10).replace(/-/g, '');
}

const planCode = planArg === 'trial_30' ? 'T30' : planArg === 'yearly' ? 'YR1' : 'LFT';
const payload = `${deviceId}|${planCode}|${expiryTag}`;
const sig = crypto.createHmac('sha256', secret).update(payload).digest('hex').toUpperCase().slice(0, 12);
const key = `MYEMS-${planCode}-${expiryTag}-${sig}`;

console.log('=====================================');
console.log('MY EMS Single-Device License Key');
console.log('Developer : जाहागिर (Jahagir)');
console.log('Contact   : +977 9800961009');
console.log('Device ID :', deviceId);
console.log('Plan      :', planArg);
console.log('Expires   :', expiryTag === 'LIFE' ? 'Never (Lifetime)' : expiryTag);
console.log('KEY       :', key);
console.log('=====================================');
