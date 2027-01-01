#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const pkgPath = path.join(rootDir, 'package.json');
const appJsPath = path.join(rootDir, 'public', 'my-ems-app.js');
const updateSvcPath = path.join(rootDir, 'src', 'main', 'services', 'update-service.ts');

function parseSemver(v) {
  const m = String(v || '').trim().replace(/^v/i, '').match(/^(\d+)\.(\d+)\.(\d+)$/);
  if (!m) return [1, 0, 0];
  return [Number(m[1]), Number(m[2]), Number(m[3])];
}

function compareSemver(a, b) {
  const pa = parseSemver(a);
  const pb = parseSemver(b);
  for (let i = 0; i < 3; i++) {
    if (pa[i] !== pb[i]) return pa[i] - pb[i];
  }
  return 0;
}

const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
const currentVersion = pkg.version || '1.0.0';
const args = process.argv.slice(2);

let nextVersion = currentVersion;

if (args[0] === '--bump') {
  const [maj, min, pat] = parseSemver(currentVersion);
  nextVersion = `${maj}.${min}.${pat + 1}`;
} else if (args[0] === '--ci-run') {
  const runNum = Math.max(1, Number.parseInt(args[1] || '1', 10) || 1);
  const latestTagArg = (args[2] || '').trim();
  const baseVer = latestTagArg && compareSemver(latestTagArg, currentVersion) > 0 ? latestTagArg : currentVersion;
  const [maj, min, pat] = parseSemver(baseVer);
  const nextPatch = Math.max(pat + 1, runNum);
  nextVersion = `${maj}.${min}.${nextPatch}`;
} else if (args[0]) {
  const cleaned = args[0].trim().replace(/^v/i, '');
  if (!/^\d+\.\d+\.\d+$/.test(cleaned)) {
    console.error(`Invalid semver version: ${args[0]}`);
    process.exit(1);
  }
  nextVersion = cleaned;
}

// 1. Update package.json
if (pkg.version !== nextVersion) {
  pkg.version = nextVersion;
  fs.writeFileSync(pkgPath, `${JSON.stringify(pkg, null, 2)}\n`, 'utf8');
}

// 2. Sync public/my-ems-app.js
if (fs.existsSync(appJsPath)) {
  const appJs = fs.readFileSync(appJsPath, 'utf8');
  const nextAppJs = appJs.replace(/const APP_VERSION = '[^']*';/, `const APP_VERSION = '${nextVersion}';`);
  if (nextAppJs !== appJs) fs.writeFileSync(appJsPath, nextAppJs, 'utf8');
}

// 3. Sync src/main/services/update-service.ts
if (fs.existsSync(updateSvcPath)) {
  const svc = fs.readFileSync(updateSvcPath, 'utf8');
  const nextSvc = svc.replace(/export const APP_VERSION = '[^']*';/, `export const APP_VERSION = '${nextVersion}';`);
  if (nextSvc !== svc) fs.writeFileSync(updateSvcPath, nextSvc, 'utf8');
}

process.stdout.write(nextVersion);
