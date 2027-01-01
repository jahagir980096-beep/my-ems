/* MY EMS — Complete Offline-First Engine & ERP Modules
 * Loaded after /public/my-ems-app.js and /public/my-ems-modules.js
 * Provides: IndexedDB durable mirror, SHA-256 verification, AES-256-GCM encrypted backups,
 * Daily/Weekly/Monthly auto-backup scheduler, USB/External HDD save, Session Lock,
 * PBKDF2 local admin password, PWA install prompt + Offline badge,
 * Hostel Management, Inventory Management, Daily Cashbook, LAN Multi-PC Sync & Optional Online Sync status.
 */

// ==================== 1. OFFLINE CONSTANTS & STATE INIT ====================
const OFFLINE_IDB_NAME = 'my_ems_offline_db_v1';
const OFFLINE_IDB_STORE = 'snapshots';
const OFFLINE_SCHEDULE_KEY = 'my_ems_backup_schedule_v1';
const OFFLINE_SECURITY_KEY = 'my_ems_security_v1';
const OFFLINE_LAN_KEY = 'my_ems_lan_config_v1';

let offlineSessionLocked = false;
let offlineLockTimer = null;
let pwaDeferredPrompt = null;
let pwaInstalled = false;
let pwaShowIOSGuide = false;
let offlineReadyFlag = false;
let lanStatusInfo = null;
let idbAvailable = typeof indexedDB !== 'undefined';

function ensureOfflineState() {
  if (!Array.isArray(state.hostelRooms)) state.hostelRooms = [];
  if (!Array.isArray(state.hostelAllocations)) state.hostelAllocations = [];
  if (!Array.isArray(state.inventoryItems)) state.inventoryItems = [];
  if (!Array.isArray(state.inventoryLogs)) state.inventoryLogs = [];
  if (!state.cashbookOpening || typeof state.cashbookOpening !== 'object') state.cashbookOpening = {};
  if (!state.cashbookDate) state.cashbookDate = typeof getTodayAd === 'function' ? getTodayAd() : new Date().toISOString().slice(0, 10);
  if (!state.backupSchedule || typeof state.backupSchedule !== 'object') {
    state.backupSchedule = { daily: true, weekly: true, monthly: true, lastDaily: '', lastWeekly: '', lastMonthly: '' };
  }
  if (typeof state.sessionLockMinutes !== 'number') state.sessionLockMinutes = 15;
  if (!state.lanConfig || typeof state.lanConfig !== 'object') {
    state.lanConfig = { serverUrl: '', clientName: 'PC-1', version: 0, lastSyncedAt: '', autoSync: false };
  }
}

function offText(en, ne) { return state.lang === 'ne' ? ne : en; }
function offEsc(v) { return typeof modEsc === 'function' ? modEsc(v) : String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

// ==================== 2. PURE-JS + WEB CRYPTO SHA-256 & AES-256-GCM ====================
function sha256Pure(str) {
  const bytes = new TextEncoder().encode(String(str));
  const K = [
    0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
    0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
    0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
    0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
    0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
    0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
    0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
    0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2,
  ];
  const rrot = (x, n) => (x >>> n) | (x << (32 - n));
  const l = bytes.length;
  const paddedLen = Math.ceil((l + 9) / 64) * 64;
  const msg = new Uint8Array(paddedLen);
  msg.set(bytes);
  msg[l] = 0x80;
  const bitLenHi = Math.floor((l * 8) / 0x100000000);
  const bitLenLo = (l * 8) >>> 0;
  const dv = new DataView(msg.buffer);
  dv.setUint32(paddedLen - 8, bitLenHi, false);
  dv.setUint32(paddedLen - 4, bitLenLo, false);
  let h0=0x6a09e667,h1=0xbb67ae85,h2=0x3c6ef372,h3=0xa54ff53a,h4=0x510e527f,h5=0x9b05688c,h6=0x1f83d9ab,h7=0x5be0cd19;
  const w = new Uint32Array(64);
  for (let i = 0; i < paddedLen; i += 64) {
    for (let j = 0; j < 16; j++) w[j] = dv.getUint32(i + j * 4, false);
    for (let j = 16; j < 64; j++) {
      const s0 = rrot(w[j-15],7)^rrot(w[j-15],18)^(w[j-15]>>>3);
      const s1 = rrot(w[j-2],17)^rrot(w[j-2],19)^(w[j-2]>>>10);
      w[j] = (w[j-16]+s0+w[j-7]+s1) >>> 0;
    }
    let a=h0,b=h1,c=h2,d=h3,e=h4,f=h5,g=h6,h=h7;
    for (let j = 0; j < 64; j++) {
      const S1 = rrot(e,6)^rrot(e,11)^rrot(e,25);
      const ch = (e&f)^((~e)&g);
      const t1 = (h+S1+ch+K[j]+w[j]) >>> 0;
      const S0 = rrot(a,2)^rrot(a,13)^rrot(a,22);
      const maj = (a&b)^(a&c)^(b&c);
      const t2 = (S0+maj) >>> 0;
      h=g; g=f; f=e; e=(d+t1)>>>0; d=c; c=b; b=a; a=(t1+t2)>>>0;
    }
    h0=(h0+a)>>>0; h1=(h1+b)>>>0; h2=(h2+c)>>>0; h3=(h3+d)>>>0;
    h4=(h4+e)>>>0; h5=(h5+f)>>>0; h6=(h6+g)>>>0; h7=(h7+h)>>>0;
  }
  return [h0,h1,h2,h3,h4,h5,h6,h7].map(x => x.toString(16).padStart(8,'0')).join('');
}

function bytesToBase64(u8) {
  let s = '';
  for (let i = 0; i < u8.length; i++) s += String.fromCharCode(u8[i]);
  return btoa(s);
}
function base64ToBytes(b64) {
  const s = atob(b64);
  const out = new Uint8Array(s.length);
  for (let i = 0; i < s.length; i++) out[i] = s.charCodeAt(i);
  return out;
}

async function encryptPayloadAes(jsonStr, passphrase) {
  if (!globalThis.crypto || !globalThis.crypto.subtle) {
    throw new Error('Encrypted backups require localhost or HTTPS browser context.');
  }
  const enc = new TextEncoder();
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const keyMat = await crypto.subtle.importKey('raw', enc.encode(passphrase), 'PBKDF2', false, ['deriveKey']);
  const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: 100000, hash: 'SHA-256' }, keyMat, { name: 'AES-GCM', length: 256 }, false, ['encrypt']);
  const cipher = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, enc.encode(jsonStr)));
  return JSON.stringify({
    format: 'MY_EMS_ENCRYPTED_BACKUP_V1',
    alg: 'AES-256-GCM',
    kdf: 'PBKDF2-SHA256-100K',
    salt: bytesToBase64(salt),
    iv: bytesToBase64(iv),
    checksum: sha256Pure(jsonStr),
    data: bytesToBase64(cipher),
    createdAt: new Date().toISOString(),
  }, null, 2);
}

async function decryptPayloadAes(encFileText, passphrase) {
  if (!globalThis.crypto || !globalThis.crypto.subtle) {
    throw new Error('Encrypted restore requires localhost or HTTPS browser context.');
  }
  const pkg = JSON.parse(encFileText);
  if (pkg.format !== 'MY_EMS_ENCRYPTED_BACKUP_V1') throw new Error('Invalid encrypted backup file.');
  const enc = new TextEncoder();
  const keyMat = await crypto.subtle.importKey('raw', enc.encode(passphrase), 'PBKDF2', false, ['deriveKey']);
  const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt: base64ToBytes(pkg.salt), iterations: 100000, hash: 'SHA-256' }, keyMat, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
  const plainBuf = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: base64ToBytes(pkg.iv) }, key, base64ToBytes(pkg.data));
  const plainText = new TextDecoder().decode(plainBuf);
  if (pkg.checksum && sha256Pure(plainText) !== pkg.checksum) {
    throw new Error('Checksum mismatch! Backup file may be corrupted.');
  }
  return plainText;
}

// ==================== 3. INDEXEDDB DURABLE MIRROR ====================
function openOfflineIdb() {
  return new Promise((resolve, reject) => {
    if (!idbAvailable) return reject(new Error('IndexedDB unavailable'));
    const req = indexedDB.open(OFFLINE_IDB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(OFFLINE_IDB_STORE)) db.createObjectStore(OFFLINE_IDB_STORE);
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

function idbPut(key, val) {
  if (!idbAvailable) return Promise.resolve(false);
  return openOfflineIdb().then(db => new Promise((resolve) => {
    const tx = db.transaction(OFFLINE_IDB_STORE, 'readwrite');
    tx.objectStore(OFFLINE_IDB_STORE).put(val, key);
    tx.oncomplete = () => { db.close(); resolve(true); };
    tx.onerror = () => { db.close(); resolve(false); };
  })).catch(() => false);
}

function idbGet(key) {
  if (!idbAvailable) return Promise.resolve(null);
  return openOfflineIdb().then(db => new Promise((resolve) => {
    const tx = db.transaction(OFFLINE_IDB_STORE, 'readonly');
    const r = tx.objectStore(OFFLINE_IDB_STORE).get(key);
    r.onsuccess = () => { db.close(); resolve(r.result || null); };
    r.onerror = () => { db.close(); resolve(null); };
  })).catch(() => null);
}

// ==================== 3B. MULTI-ACCOUNT ISOLATED LOCAL STORAGE ====================
const OFFLINE_ACCOUNTS_KEY = 'my_ems_accounts_v1';
let activeLocalAccountUser = ''; // '' or 'admin' uses legacy AUTOSAVE_KEY to protect existing data

function getLocalAccounts() {
  try {
    const arr = JSON.parse(localStorage.getItem(OFFLINE_ACCOUNTS_KEY) || '[]');
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
}

function saveLocalAccounts(list) {
  try {
    localStorage.setItem(OFFLINE_ACCOUNTS_KEY, JSON.stringify(list));
  } catch { /* ignore quota */ }
}

function getSafeAccountSlug(username) {
  return String(username || '').trim().toLowerCase().replace(/[^a-z0-9_.-]/g, '');
}

function getAccountDataKey(username) {
  const slug = getSafeAccountSlug(username);
  if (!slug || slug === 'admin') return AUTOSAVE_KEY;
  return `my_ems_acct_data_${slug}`;
}

function resetWorkspaceToCleanForNewAccount(schoolName, instType, fullName) {
  state.students = [];
  state.teachers = [];
  state.selectedStudent = null;
  state.selectedTeacher = null;
  state.resultStudentId = null;
  state.lookupResult = null;
  state.lookupQuery = '';
  state.sections = [];
  state.customSubjects = [];
  state.routines = [];
  state.homeworks = [];
  state.calendarEvents = [];
  state.studentAttendance = {};
  state.teacherAttendance = {};
  state.expenses = [];
  state.books = [];
  state.bookIssues = [];
  state.buses = [];
  state.studentTransport = [];
  state.hostelRooms = [];
  state.hostelAllocations = [];
  state.inventoryItems = [];
  state.inventoryLogs = [];
  state.notices = [];
  state.auditLogs = [];
  state.loginHistory = [];
  state.users = [];
  state.cashbookOpening = {};
  state.examPublished = {};
  state.savedToles = [];
  state.institution = {
    ...state.institution,
    name: schoolName || (instType === 'madrasa' ? 'My Madrasa' : 'My School'),
    type: instType === 'madrasa' ? 'madrasa' : 'school',
    principal: fullName || '',
    logo: '',
  };
  if (state.addr) state.addr.tole = '';
}

function loadAccountWorkspace(username) {
  const key = getAccountDataKey(username);
  const raw = localStorage.getItem(key);
  if (raw) {
    try {
      applySnapshot(JSON.parse(raw));
      return true;
    } catch { /* fall through */ }
  }
  return false;
}

function handleCreateAccount(e) {
  if (e) e.preventDefault();
  const schoolName = (document.getElementById('reg-school')?.value || '').trim();
  const instType = document.getElementById('reg-type')?.value === 'madrasa' ? 'madrasa' : 'school';
  const fullName = (document.getElementById('reg-fullname')?.value || '').trim();
  const username = (document.getElementById('reg-user')?.value || '').trim();
  const pass = (document.getElementById('reg-pass')?.value || '').trim();
  const confirmPass = (document.getElementById('reg-confirm')?.value || '').trim();

  if (!schoolName) return showToast(offText('Please enter School / Madrasa name.', 'कृपया विद्यालय / मदरसाको नाम लेख्नुहोस्।'));
  if (!/^[a-zA-Z0-9_.-]{3,32}$/.test(username)) {
    return showToast(offText('Username must be 3–32 letters/numbers only.', 'Username ३–३२ अक्षर/अंक मात्र हुनुपर्छ।'));
  }
  const lowerUser = username.toLowerCase();
  if (['admin', 'guest', 'guest-demo'].includes(lowerUser)) {
    return showToast(offText('That username is reserved. Please pick another.', 'यो Username सुरक्षित छ, अर्को नाम राख्नुहोस्।'));
  }
  if (pass.length < 4) return showToast(offText('Password must be at least 4 characters.', 'पासवर्ड कम्तिमा ४ अक्षरको हुनुपर्छ।'));
  if (pass !== confirmPass) return showToast(offText('Passwords do not match!', 'दुवै पासवर्ड मिलेनन्!'));

  const accounts = getLocalAccounts();
  if (accounts.some(a => a.lowerUser === lowerUser)) {
    return showToast(offText(`Username "${username}" already exists!`, `Username "${username}" पहिले नै छ!`));
  }

  const salt = generateSecureSalt();
  const account = {
    username,
    lowerUser,
    fullName: fullName || username,
    schoolName,
    instType,
    salt,
    hash: hashOfflinePass(pass, salt, 2),
    hashVersion: 2,
    createdAt: new Date().toISOString(),
  };
  accounts.push(account);
  saveLocalAccounts(accounts);

  activeLocalAccountUser = lowerUser;
  state.isGuestDemo = false;
  resetWorkspaceToCleanForNewAccount(schoolName, instType, fullName);
  state.user.username = username;
  state.activeRole = 'super_admin';
  state.loggedIn = true;
  state.authMode = 'login';
  state.tab = 'dashboard';
  if (typeof recordLogin === 'function') recordLogin(username, 'super_admin');
  autoSaveState();
  resetSessionIdleTimer();
  showToast(offText(`Account created! Welcome ${fullName || username} ✓`, `खाता बन्यो! स्वागत छ ${fullName || username} ✓`));
  render();
}

function logoutActiveAccount() {
  state.loggedIn = false;
  activeLocalAccountUser = '';
  state.tab = 'dashboard';
  // Reload legacy admin snapshot on logout so login screen reflects clean default context
  try {
    const raw = localStorage.getItem(AUTOSAVE_KEY);
    if (raw) applySnapshot(JSON.parse(raw));
  } catch { /* ignore */ }
  render();
}

// Wrap autoSaveState so every save writes to the active account's isolated storage + IndexedDB
if (typeof autoSaveState === 'function' && !globalThis.__MY_EMS_AUTOSAVE_WRAPPED__) {
  const _origAutoSave = autoSaveState;
  globalThis.__MY_EMS_AUTOSAVE_WRAPPED__ = true;
  autoSaveState = function() {
    if (state && state.isGuestDemo) return;
    ensureOfflineState();
    const isCustomAccount = activeLocalAccountUser && activeLocalAccountUser !== 'admin';
    if (isCustomAccount) {
      try {
        const snap = buildFullSnapshotObj();
        const raw = JSON.stringify(snap);
        const key = getAccountDataKey(activeLocalAccountUser);
        localStorage.setItem(key, raw);
        state.lastAutoSavedAt = snap.savedAt;
        const record = { raw, checksum: sha256Pure(raw), savedAt: snap.savedAt };
        idbPut(`acct:${activeLocalAccountUser}`, record);
      } catch { /* non-blocking */ }
      return;
    }
    _origAutoSave();
    try {
      const snap = buildFullSnapshotObj();
      const raw = JSON.stringify(snap);
      const record = { raw, checksum: sha256Pure(raw), savedAt: snap.savedAt };
      idbPut('primary', record);
      idbPut('recovery', record);
      runScheduledAutoBackups(snap, raw);
    } catch { /* keep non-blocking */ }
  };
}

// Recover from IndexedDB if localStorage was cleared or damaged
async function recoverFromIdbIfNeeded() {
  try {
    const rec = await idbGet('primary') || await idbGet('recovery');
    if (!rec || !rec.raw) return;
    if (rec.checksum && sha256Pure(rec.raw) !== rec.checksum) return;
    const localRaw = localStorage.getItem(AUTOSAVE_KEY);
    if (!localRaw) {
      applySnapshot(JSON.parse(rec.raw));
      localStorage.setItem(AUTOSAVE_KEY, rec.raw);
      localStorage.setItem(RECOVERY_KEY, rec.raw);
      if (typeof render === 'function') render();
      showToast(offText('Database recovered automatically from local IndexedDB ✓', 'डाटा सुरक्षित IndexedDB बाट रिस्टोर भयो ✓'));
    }
  } catch { /* ignore */ }
}

// ==================== 4. AUTO BACKUP SCHEDULER, VERIFY, ENCRYPTED & USB EXPORT ====================
function runScheduledAutoBackups(snap, raw) {
  try {
    const sched = JSON.parse(localStorage.getItem(OFFLINE_SCHEDULE_KEY) || '{}');
    const cfg = { daily: true, weekly: true, monthly: true, ...sched };
    const now = new Date();
    const dayKey = now.toISOString().slice(0, 10);
    const monthKey = now.toISOString().slice(0, 7);
    const weekNum = Math.floor(now.getTime() / (7 * 86400000));
    const weekKey = `${now.getUTCFullYear()}-W${weekNum}`;
    const hasData = (snap.students && snap.students.length) || (snap.teachers && snap.teachers.length) || (snap.inventoryItems && snap.inventoryItems.length) || (snap.hostelRooms && snap.hostelRooms.length);
    if (!hasData) return;

    let changed = false;
    const saveEntry = (label) => {
      const list = getBackupHistory();
      const checksum = sha256Pure(raw);
      list.unshift({
        id: Date.now() + Math.floor(Math.random() * 100),
        filename: `MY_EMS_${label.replace(/\s+/g, '_')}_${dayKey}.json`,
        label,
        savedAt: snap.savedAt,
        sizeKb: Math.max(1, Math.round(raw.length / 1024)),
        studentsCount: (snap.students || []).length,
        teachersCount: (snap.teachers || []).length,
        drive: state.storageDrive,
        checksum,
        snapshotJson: raw,
      });
      saveBackupHistory(list);
      idbPut('last_verified_backup', { label, checksum, savedAt: snap.savedAt, raw });
    };

    if (cfg.daily && cfg.lastDaily !== dayKey) { cfg.lastDaily = dayKey; saveEntry('Auto Daily'); changed = true; }
    if (cfg.weekly && cfg.lastWeekly !== weekKey) { cfg.lastWeekly = weekKey; saveEntry('Auto Weekly'); changed = true; }
    if (cfg.monthly && cfg.lastMonthly !== monthKey) { cfg.lastMonthly = monthKey; saveEntry('Auto Monthly'); changed = true; }
    if (changed) localStorage.setItem(OFFLINE_SCHEDULE_KEY, JSON.stringify(cfg));
  } catch { /* ignore */ }
}

function getScheduleConfig() {
  try { return { daily: true, weekly: true, monthly: true, ...JSON.parse(localStorage.getItem(OFFLINE_SCHEDULE_KEY) || '{}') }; }
  catch { return { daily: true, weekly: true, monthly: true }; }
}
function toggleBackupSchedule(key) {
  const cfg = getScheduleConfig();
  cfg[key] = !cfg[key];
  localStorage.setItem(OFFLINE_SCHEDULE_KEY, JSON.stringify(cfg));
  render();
}

function verifyBackupHistoryItem(id) {
  const target = getBackupHistory().find(b => b.id === id);
  if (!target) return showToast('Backup entry not found.');
  const calc = sha256Pure(target.snapshotJson || '');
  if (target.checksum && target.checksum !== calc) {
    return showToast(`⚠ Checksum FAILED for ${target.filename}`);
  }
  try {
    const parsed = JSON.parse(target.snapshotJson);
    if (!parsed || typeof parsed !== 'object') throw new Error('bad');
    target.checksum = calc;
    const all = getBackupHistory().map(b => b.id === id ? { ...b, checksum: calc, verified: true } : b);
    saveBackupHistory(all);
    showToast(`✓ Verified (${calc.slice(0, 12)}…) — Backup Healthy`);
    render();
  } catch {
    showToast(`⚠ Corrupted backup JSON in ${target.filename}`);
  }
}

async function saveEncryptedBackup() {
  const pass = prompt(offText('Enter a strong password to encrypt this backup (remember it for restore!):', 'ब्याकअप सुरक्षित राख्न पासवर्ड राख्नुहोस् (रिस्टोर गर्दा चाहिन्छ):'));
  if (!pass || pass.length < 4) return showToast('Password must be at least 4 characters.');
  try {
    const raw = JSON.stringify(buildFullSnapshotObj(), null, 2);
    const encText = await encryptPayloadAes(raw, pass);
    const fname = `MY_EMS_ENCRYPTED_${getTodayAd()}.myems.enc`;
    await saveFileWithPickerOrDownload(fname, encText, 'application/octet-stream');
    if (typeof logAudit === 'function') logAudit('ENCRYPTED_BACKUP', 'backups', fname);
    showToast(`✓ Encrypted backup saved: ${fname}`);
  } catch (err) {
    showToast(err instanceof Error ? err.message : 'Encryption failed.');
  }
}

async function handleEncryptedRestoreFile(input) {
  const f = input.files && input.files[0];
  if (!f) return;
  const pass = prompt(offText('Enter password to decrypt and verify this backup:', 'ब्याकअप खोल्न पासवर्ड हाल्नुहोस्:'));
  if (!pass) return;
  try {
    const text = await f.text();
    const plain = await decryptPayloadAes(text, pass);
    const parsed = JSON.parse(plain);
    if (!parsed || typeof parsed !== 'object' || (!Array.isArray(parsed.students) && parsed.app !== 'MY EMS')) {
      throw new Error('Invalid MY EMS backup structure.');
    }
    recordBackupSnapshot('Pre-Restore Safety Backup', false);
    applySnapshot(parsed);
    autoSaveState();
    render();
    showToast(`✓ Verified & restored encrypted backup: ${f.name}`);
  } catch {
    showToast('Failed to decrypt! Check password or file integrity.');
  }
}

async function saveFileWithPickerOrDownload(filename, content, mimeType) {
  try {
    if (typeof window.showSaveFilePicker === 'function') {
      const handle = await window.showSaveFilePicker({ suggestedName: filename });
      const writable = await handle.createWritable();
      await writable.write(content);
      await writable.close();
      return true;
    }
  } catch (err) {
    if (err && err.name === 'AbortError') return false;
  }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([content], { type: mimeType }));
  a.download = filename;
  a.click();
  return true;
}

async function exportUsbBackup() {
  const snap = buildFullSnapshotObj();
  const raw = JSON.stringify({ ...snap, checksum: sha256Pure(JSON.stringify(snap)) }, null, 2);
  const fname = `MY_EMS_USB_BACKUP_${getTodayAd()}.json`;
  const ok = await saveFileWithPickerOrDownload(fname, raw, 'application/json');
  if (ok) {
    if (typeof logAudit === 'function') logAudit('USB_BACKUP', 'backups', fname);
    showToast(offText(`USB / Drive Backup saved: ${fname} ✓`, `USB / ड्राइभ ब्याकअप सेभ भयो: ${fname} ✓`));
  }
}

// ==================== 5. OFFLINE SECURITY: PASSWORD HASH & SESSION LOCK ====================
function getSecurityConfig() {
  try { return JSON.parse(localStorage.getItem(OFFLINE_SECURITY_KEY) || '{}'); }
  catch { return {}; }
}

function hashOfflinePass(pass, saltHex, version) {
  if (version === 2) {
    let h = sha256Pure(`${saltHex}::MYEMS::V2::${pass}`);
    for (let i = 0; i < 1000; i++) {
      h = sha256Pure(`${h}:${saltHex}:${i}`);
    }
    return h;
  }
  return sha256Pure(`${saltHex}::MYEMS::${pass}`);
}

function generateSecureSalt() {
  if (globalThis.crypto && typeof globalThis.crypto.getRandomValues === 'function') {
    const arr = new Uint8Array(16);
    globalThis.crypto.getRandomValues(arr);
    return Array.from(arr).map(b => b.toString(16).padStart(2, '0')).join('');
  }
  return `${Date.now().toString(16)}_${Math.random().toString(16).slice(2)}`;
}

function verifyOfflinePass(pass, cfg) {
  if (!cfg || !cfg.adminHash || !cfg.adminSalt) return true;
  const ver = cfg.hashVersion === 2 ? 2 : 1;
  return hashOfflinePass(pass, cfg.adminSalt, ver) === cfg.adminHash;
}

function setLocalAdminPassword(e) {
  if (e) e.preventDefault();
  const pass = (document.getElementById('sec-new-pass')?.value || '').trim();
  const confirmPass = (document.getElementById('sec-confirm-pass')?.value || '').trim();
  if (pass.length < 4) return showToast('Password must be at least 4 characters.');
  if (pass !== confirmPass) return showToast('Passwords do not match.');
  const salt = generateSecureSalt();
  const cfg = getSecurityConfig();
  cfg.adminHash = hashOfflinePass(pass, salt, 2);
  cfg.adminSalt = salt;
  cfg.hashVersion = 2;
  cfg.updatedAt = new Date().toISOString();
  localStorage.setItem(OFFLINE_SECURITY_KEY, JSON.stringify(cfg));
  if (typeof logAudit === 'function') logAudit('PASSWORD_SET', 'security', 'Local Admin password updated');
  showToast(offText('Local Admin Password saved securely ✓', 'स्थानीय एडमिन पासवर्ड सुरक्षित सेभ भयो ✓'));
  render();
}

function lockSessionNow() {
  offlineSessionLocked = true;
  if (typeof logAudit === 'function') logAudit('SESSION_LOCK', 'security', 'Session locked');
  render();
}

function unlockSession(e) {
  if (e) e.preventDefault();
  const pass = (document.getElementById('unlock-pass')?.value || '').trim();
  if (activeLocalAccountUser && activeLocalAccountUser !== 'admin') {
    const acct = getLocalAccounts().find(a => a.lowerUser === activeLocalAccountUser);
    if (acct && hashOfflinePass(pass, acct.salt, acct.hashVersion === 2 ? 2 : 1) === acct.hash) {
      offlineSessionLocked = false;
      resetSessionIdleTimer();
      render();
      showToast(offText('Session unlocked ✓', 'सेसन खुल्यो ✓'));
      return;
    }
    showToast(offText('Wrong password!', 'गलत पासवर्ड!'));
    return;
  }
  const cfg = getSecurityConfig();
  if (!cfg.adminHash || !cfg.adminSalt) {
    offlineSessionLocked = false;
    render();
    return;
  }
  if (verifyOfflinePass(pass, cfg)) {
    offlineSessionLocked = false;
    resetSessionIdleTimer();
    render();
    showToast(offText('Session unlocked ✓', 'सेसन खुल्यो ✓'));
  } else {
    showToast(offText('Wrong password!', 'गलत पासवर्ड!'));
  }
}

function resetSessionIdleTimer() {
  if (offlineLockTimer) clearTimeout(offlineLockTimer);
  ensureOfflineState();
  const mins = Number(state.sessionLockMinutes) || 0;
  if (mins > 0 && state.loggedIn && !offlineSessionLocked) {
    offlineLockTimer = setTimeout(() => { lockSessionNow(); }, mins * 60 * 1000);
  }
}

if (typeof document !== 'undefined' && document.addEventListener) {
  for (const ev of ['click', 'keydown', 'mousemove', 'touchstart']) {
    document.addEventListener(ev, () => { if (!offlineSessionLocked) resetSessionIdleTimer(); }, { passive: true });
  }
}

// Wrap handleLogin & enterGuest so created accounts & custom admin password are enforced cleanly
if (typeof handleLogin === 'function' && !globalThis.__MY_EMS_LOGIN_WRAPPED__) {
  const _origLogin = handleLogin;
  globalThis.__MY_EMS_LOGIN_WRAPPED__ = true;
  handleLogin = function(e) {
    e.preventDefault();
    const user = (document.getElementById('login-user')?.value || '').trim() || 'admin';
    const pass = (document.getElementById('login-pass')?.value || '').trim();
    const lowerUser = user.toLowerCase();
    const acct = getLocalAccounts().find(a => a.lowerUser === lowerUser);

    if (acct) {
      const ver = acct.hashVersion === 2 ? 2 : 1;
      if (hashOfflinePass(pass, acct.salt, ver) !== acct.hash) {
        return showToast(offText('Wrong password for this account!', 'यस खाताको पासवर्ड गलत छ!'));
      }
      activeLocalAccountUser = acct.lowerUser;
      state.isGuestDemo = false;
      if (!loadAccountWorkspace(acct.lowerUser)) {
        resetWorkspaceToCleanForNewAccount(acct.schoolName, acct.instType, acct.fullName);
      }
      state.user.username = acct.username;
      state.activeRole = 'super_admin';
      state.loggedIn = true;
      state.tab = 'dashboard';
      if (typeof recordLogin === 'function') recordLogin(acct.username, 'super_admin');
      autoSaveState();
      resetSessionIdleTimer();
      showToast(offText(`Welcome ${acct.fullName || acct.username}!`, `स्वागत छ ${acct.fullName || acct.username}!`));
      render();
      return;
    }

    const cfg = getSecurityConfig();
    if (cfg.adminHash && cfg.adminSalt) {
      if (!verifyOfflinePass(pass, cfg)) {
        return showToast(offText('Invalid Admin Password!', 'गलत एडमिन पासवर्ड!'));
      }
    }
    activeLocalAccountUser = '';
    loadAccountWorkspace('admin');
    _origLogin(e);
    resetSessionIdleTimer();
  };
}
if (typeof enterGuest === 'function' && !globalThis.__MY_EMS_GUEST_WRAPPED__) {
  const _origGuest = enterGuest;
  globalThis.__MY_EMS_GUEST_WRAPPED__ = true;
  enterGuest = function(type) {
    const cfg = getSecurityConfig();
    if (cfg.adminHash && cfg.adminSalt) {
      return showToast(offText('Please sign in with your Admin password.', 'कृपया एडमिन पासवर्ड हालेर लगइन गर्नुहोस्।'));
    }
    _origGuest(type);
    resetSessionIdleTimer();
  };
}

function renderSessionLockOverlay() {
  if (!offlineSessionLocked) return '';
  return `
    <div class="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/75 backdrop-blur-md p-3 sm:p-4 overflow-y-auto">
      <div class="glass-strong w-full max-w-sm max-h-[92dvh] overflow-y-auto rounded-3xl p-5 sm:p-6 text-center space-y-4">
        <img src="./my-ems-logo.png" alt="MY EMS" class="mx-auto h-20 w-20 rounded-full bg-white p-1 shadow border border-blue-200 object-contain" />
        <div>
          <h2 class="text-lg font-extrabold text-pink-950">🔒 ${offText('Session Locked', 'सेसन लक गरिएको छ')}</h2>
          <p class="text-xs text-pink-900/70">${offText('Your data is safe. Enter your password to resume.', 'तपाईंको डाटा सुरक्षित छ। खोल्न पासवर्ड हाल्नुहोस्।')}</p>
        </div>
        <form onsubmit="unlockSession(event)" class="space-y-2.5 text-xs">
          ${typeof passwordFieldHtml === 'function'
            ? passwordFieldHtml('unlock-pass', offText('Enter Password', 'पासवर्ड हाल्नुहोस्'), 'text-center', '', true)
            : `<input id="unlock-pass" type="password" required placeholder="${offText('Enter Password', 'पासवर्ड हाल्नुहोस्')}" class="glass-input w-full rounded-xl px-3.5 py-2.5 text-sm text-center" />`}
          <button type="submit" class="pink-btn w-full rounded-xl py-2.5 text-sm font-bold">${offText('Unlock', 'खोल्नुहोस्')}</button>
        </form>
      </div>
    </div>
  `;
}

// ==================== 6. HOSTEL MANAGEMENT MODULE ====================
function addHostelRoom(e) {
  e.preventDefault();
  ensureOfflineState();
  const building = (document.getElementById('hs-bld')?.value || '').trim();
  const roomNo = (document.getElementById('hs-room')?.value || '').trim();
  const type = document.getElementById('hs-type')?.value || 'Boys';
  const capacity = Math.max(1, Number(document.getElementById('hs-cap')?.value) || 1);
  const monthlyFee = Math.max(0, Math.round(Number(document.getElementById('hs-fee')?.value) || 0));
  if (!roomNo) return;
  state.hostelRooms.unshift({ id: Date.now(), building: building || 'Main Block', roomNo, type, capacity, monthlyFee, archived: false });
  if (typeof logAudit === 'function') logAudit('CREATE', 'hostel', `Room ${building} ${roomNo} added`);
  autoSaveState();
  render();
  showToast(offText(`Hostel room saved: ${roomNo} ✓`, `होस्टेल कोठा सेभ भयो: ${roomNo} ✓`));
}

function allocateStudentHostel(e) {
  e.preventDefault();
  ensureOfflineState();
  const studentId = Number(document.getElementById('ha-st')?.value);
  const roomId = Number(document.getElementById('ha-room')?.value);
  const bedNo = (document.getElementById('ha-bed')?.value || '').trim();
  const checkIn = document.getElementById('ha-date')?.value || getTodayAd();
  const st = state.students.find(s => s.id === studentId);
  const rm = state.hostelRooms.find(r => r.id === roomId && !r.archived);
  if (!st || !rm) return showToast('Select student and room.');
  const occupied = state.hostelAllocations.filter(a => !a.archived && a.roomId === roomId).length;
  if (occupied >= rm.capacity) return showToast(`Room ${rm.roomNo} is full (${occupied}/${rm.capacity}).`);
  state.hostelAllocations = state.hostelAllocations.filter(a => a.studentId !== studentId || a.archived);
  state.hostelAllocations.unshift({
    id: Date.now(), studentId, studentName: st.name, studentIdNo: st.idNo, cls: st.cls,
    roomId, building: rm.building, roomNo: rm.roomNo, bedNo, checkIn, bsCheckIn: adToBs(checkIn) || '',
    monthlyFee: rm.monthlyFee, phone: st.phone || '', archived: false,
  });
  if (typeof logAudit === 'function') logAudit('HOSTEL_ALLOC', 'hostel', `${st.name} -> ${rm.roomNo}`);
  autoSaveState();
  render();
  showToast(offText(`Allocated ${st.name} to Room ${rm.roomNo} ✓`, `होस्टेल कोठा तोकियो ✓`));
}

function printHostelReport() {
  ensureOfflineState();
  const rows = state.hostelAllocations.filter(a => !a.archived);
  const html = `
    <div class="mx-auto max-w-4xl bg-white p-6 rounded-2xl text-slate-900">
      ${buildLetterheadHeaderHtml('HOSTEL OCCUPANCY & ALLOCATION REPORT')}
      <table class="w-full border-collapse border border-slate-300 text-xs">
        <thead class="bg-pink-50"><tr><th class="border border-slate-300 p-2">Room</th><th class="border border-slate-300 p-2 text-start">Student</th><th class="border border-slate-300 p-2">Class</th><th class="border border-slate-300 p-2">Bed</th><th class="border border-slate-300 p-2">Check-In (AD/BS)</th><th class="border border-slate-300 p-2 text-end">Monthly Fee</th></tr></thead>
        <tbody>${rows.length ? rows.map(r => `<tr><td class="border border-slate-300 p-2 font-bold">${offEsc(r.building)} - ${offEsc(r.roomNo)}</td><td class="border border-slate-300 p-2 font-semibold">${offEsc(r.studentName)}</td><td class="border border-slate-300 p-2 text-center">${offEsc(r.cls)}</td><td class="border border-slate-300 p-2 text-center">${offEsc(r.bedNo || '-')}</td><td class="border border-slate-300 p-2">${offEsc(r.checkIn)} (${offEsc(r.bsCheckIn)})</td><td class="border border-slate-300 p-2 text-end font-bold">${fmtNpr(r.monthlyFee)}</td></tr>`).join('') : `<tr><td colspan="6" class="border border-slate-300 p-4 text-center text-slate-400">No hostel allocations yet.</td></tr>`}</tbody>
      </table>
    </div>
  `;
  openPrintModal(offText('Hostel Report', 'होस्टेल रिपोर्ट'), html, 'A4');
}

function renderHostelTab() {
  ensureOfflineState();
  const sub = getSubTab('hostel', 'rooms');
  const rooms = state.hostelRooms.filter(r => !r.archived);
  const allocs = state.hostelAllocations.filter(a => !a.archived);
  const editOk = typeof can !== 'function' || can('hostel', 'edit');

  const content = sub === 'rooms' ? `
    ${editOk ? `<form onsubmit="addHostelRoom(event)" class="glass-strong rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-6 gap-2.5 text-xs items-end">
      <label><span class="font-bold">Building</span><input id="hs-bld" value="Main Block" class="glass-input mt-1 w-full rounded-xl px-3 py-2" /></label>
      <label><span class="font-bold">Room No *</span><input id="hs-room" required placeholder="101" class="glass-input mt-1 w-full rounded-xl px-3 py-2 font-mono" /></label>
      <label><span class="font-bold">Type</span><select id="hs-type" class="glass-input mt-1 w-full rounded-xl px-3 py-2"><option>Boys</option><option>Girls</option><option>Mixed</option></select></label>
      <label><span class="font-bold">Capacity</span><input id="hs-cap" type="number" min="1" value="4" class="glass-input mt-1 w-full rounded-xl px-3 py-2" /></label>
      <label><span class="font-bold">Monthly Fee</span><input id="hs-fee" type="number" min="0" value="4500" class="glass-input mt-1 w-full rounded-xl px-3 py-2 font-bold" /></label>
      <button type="submit" class="pink-btn rounded-xl py-2 font-bold">+ Add Room</button>
    </form>` : ''}
    <div class="glass rounded-2xl p-4 overflow-x-auto text-xs">
      <table class="w-full text-start"><thead class="border-b border-pink-200"><tr><th class="py-2 text-start">Building / Room</th><th class="py-2 text-start">Type</th><th class="py-2 text-center">Occupied / Cap</th><th class="py-2 text-end">Monthly Fee</th><th class="py-2 text-start">Action</th></tr></thead>
      <tbody class="divide-y divide-pink-100">${!rooms.length ? `<tr><td colspan="5" class="py-6 text-center text-pink-900/60">${t('noData')}</td></tr>` : rooms.map(r => {
        const occ = allocs.filter(a => a.roomId === r.id).length;
        return `<tr><td class="py-2 font-bold">${offEsc(r.building)} — ${offEsc(r.roomNo)}</td><td class="py-2">${offEsc(r.type)}</td><td class="py-2 text-center font-bold">${occ} / ${r.capacity}</td><td class="py-2 text-end font-bold">${fmtNpr(r.monthlyFee)}</td><td class="py-2">${editOk ? `<button type="button" onclick="archiveByCollection('hostelRooms',${r.id},'hostel','${escAttr(r.roomNo)}')" class="text-rose-700 font-bold">Archive</button>` : '-'}</td></tr>`;
      }).join('')}</tbody></table>
    </div>
  ` : `
    ${editOk ? `<form onsubmit="allocateStudentHostel(event)" class="glass-strong rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-5 gap-2.5 text-xs items-end">
      <label><span class="font-bold">Student *</span><select id="ha-st" required class="glass-input mt-1 w-full rounded-xl px-3 py-2">${!state.students.length ? `<option value="">No students</option>` : state.students.map(s => `<option value="${s.id}">${offEsc(s.idNo)} — ${offEsc(s.name)}</option>`).join('')}</select></label>
      <label><span class="font-bold">Room *</span><select id="ha-room" required class="glass-input mt-1 w-full rounded-xl px-3 py-2">${!rooms.length ? `<option value="">No rooms</option>` : rooms.map(r => `<option value="${r.id}">${offEsc(r.building)} - ${offEsc(r.roomNo)} (${r.capacity})</option>`).join('')}</select></label>
      <label><span class="font-bold">Bed No</span><input id="ha-bed" placeholder="B1" class="glass-input mt-1 w-full rounded-xl px-3 py-2" /></label>
      <label><span class="font-bold">Check-In</span><input id="ha-date" type="date" value="${getTodayAd()}" class="glass-input mt-1 w-full rounded-xl px-3 py-2" /></label>
      <button type="submit" class="pink-btn rounded-xl py-2 font-bold">Allocate</button>
    </form>` : ''}
    <div class="glass rounded-2xl p-4 space-y-2 overflow-x-auto text-xs">
      <div class="flex justify-end gap-2">
        <button type="button" onclick="printHostelReport()" class="pink-btn rounded-xl px-3 py-1.5 font-bold">🖨️ A4 Print</button>
        <button type="button" onclick="downloadExcelTable('MY_EMS_hostel.xls','Hostel Allocation',['Room','Student','Class','Bed','Check-In','Fee'],state.hostelAllocations.filter(x=>!x.archived).map(r=>[r.building+' '+r.roomNo,r.studentName,r.cls,r.bedNo,r.checkIn,r.monthlyFee]))" class="rounded-xl border border-emerald-400 bg-white px-3 py-1.5 font-bold text-emerald-800">Excel</button>
      </div>
      <table class="w-full text-start"><thead class="border-b border-pink-200"><tr><th class="py-2 text-start">Room</th><th class="py-2 text-start">Student</th><th class="py-2 text-start">Bed</th><th class="py-2 text-start">Check-In</th><th class="py-2 text-end">Fee</th><th class="py-2 text-start">Action</th></tr></thead>
      <tbody class="divide-y divide-pink-100">${!allocs.length ? `<tr><td colspan="6" class="py-6 text-center text-pink-900/60">${t('noData')}</td></tr>` : allocs.map(a => `<tr><td class="py-2 font-bold">${offEsc(a.building)}-${offEsc(a.roomNo)}</td><td class="py-2">${offEsc(a.studentName)} (${offEsc(a.cls)})</td><td class="py-2">${offEsc(a.bedNo || '-')}</td><td class="py-2">${offEsc(a.checkIn)} (${offEsc(a.bsCheckIn)})</td><td class="py-2 text-end font-bold">${fmtNpr(a.monthlyFee)}</td><td class="py-2">${editOk ? `<button type="button" onclick="archiveByCollection('hostelAllocations',${a.id},'hostel','${escAttr(a.studentName)}')" class="text-rose-700 font-bold">Check Out</button>` : '-'}</td></tr>`).join('')}</tbody></table>
    </div>
  `;

  return `
    <div class="space-y-4">
      <div class="glass-strong rounded-2xl p-3 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div class="font-extrabold text-pink-950 text-sm">🏠 ${offText('Hostel Management', 'होस्टेल व्यवस्थापन')}</div>
        <div class="flex gap-1.5">
          <button type="button" onclick="setSubTab('hostel','rooms')" class="rounded-xl px-3 py-1.5 font-bold ${sub === 'rooms' ? 'pink-btn' : 'border border-pink-200 bg-white/80'}">${offText('Rooms', 'कोठाहरू')}</button>
          <button type="button" onclick="setSubTab('hostel','alloc')" class="rounded-xl px-3 py-1.5 font-bold ${sub === 'alloc' ? 'pink-btn' : 'border border-pink-200 bg-white/80'}">${offText('Student Allocation', 'विद्यार्थी बाँडफाँट')}</button>
        </div>
      </div>
      ${content}
    </div>
  `;
}

// ==================== 7. INVENTORY & ASSET MANAGEMENT MODULE ====================
function addInventoryItem(e) {
  e.preventDefault();
  ensureOfflineState();
  const code = (document.getElementById('inv-code')?.value || '').trim().toUpperCase() || `INV-${String(state.inventoryItems.length + 1).padStart(3, '0')}`;
  const name = (document.getElementById('inv-name')?.value || '').trim();
  const category = document.getElementById('inv-cat')?.value || 'General';
  const unit = (document.getElementById('inv-unit')?.value || 'pcs').trim();
  const qty = Math.max(0, Number(document.getElementById('inv-qty')?.value) || 0);
  const minQty = Math.max(0, Number(document.getElementById('inv-min')?.value) || 2);
  const unitCost = Math.max(0, Number(document.getElementById('inv-cost')?.value) || 0);
  const location = (document.getElementById('inv-loc')?.value || '').trim();
  if (!name) return;
  state.inventoryItems.unshift({ id: Date.now(), code, name, category, unit, qty, minQty, unitCost, location, archived: false });
  if (typeof logAudit === 'function') logAudit('CREATE', 'inventory', `Added ${name} (${qty} ${unit})`);
  autoSaveState();
  render();
  showToast(offText(`Inventory item saved: ${name} ✓`, `सामान सेभ भयो: ${name} ✓`));
}

function recordInventoryMove(e) {
  e.preventDefault();
  ensureOfflineState();
  const itemId = Number(document.getElementById('im-item')?.value);
  const moveType = document.getElementById('im-type')?.value || 'IN';
  const qty = Math.max(1, Number(document.getElementById('im-qty')?.value) || 1);
  const party = (document.getElementById('im-party')?.value || '').trim();
  const date = document.getElementById('im-date')?.value || getTodayAd();
  const note = (document.getElementById('im-note')?.value || '').trim();
  const item = state.inventoryItems.find(x => x.id === itemId && !x.archived);
  if (!item) return showToast('Select an inventory item.');
  if (moveType === 'OUT' && item.qty < qty) return showToast(`Insufficient stock! Available: ${item.qty} ${item.unit}`);
  item.qty = moveType === 'IN' ? item.qty + qty : item.qty - qty;
  state.inventoryLogs.unshift({ id: Date.now(), itemId, code: item.code, name: item.name, moveType, qty, unit: item.unit, party, date, bsDate: adToBs(date) || '', note });
  if (typeof logAudit === 'function') logAudit(`STOCK_${moveType}`, 'inventory', `${item.name}: ${qty} ${item.unit}`);
  autoSaveState();
  render();
  showToast(offText(`Stock ${moveType} saved ✓`, `स्टक अपडेट भयो ✓`));
}

function printInventoryReport() {
  ensureOfflineState();
  const items = state.inventoryItems.filter(i => !i.archived);
  const totalVal = items.reduce((a, i) => a + i.qty * i.unitCost, 0);
  const html = `
    <div class="mx-auto max-w-4xl bg-white p-6 rounded-2xl text-slate-900">
      ${buildLetterheadHeaderHtml('INVENTORY & ASSET STOCK REPORT')}
      <table class="w-full border-collapse border border-slate-300 text-xs">
        <thead class="bg-pink-50"><tr><th class="border border-slate-300 p-2">Code</th><th class="border border-slate-300 p-2 text-start">Item</th><th class="border border-slate-300 p-2">Category</th><th class="border border-slate-300 p-2">Qty</th><th class="border border-slate-300 p-2 text-end">Unit Cost</th><th class="border border-slate-300 p-2 text-end">Total Value</th></tr></thead>
        <tbody>${items.length ? items.map(i => `<tr><td class="border border-slate-300 p-2 font-mono">${offEsc(i.code)}</td><td class="border border-slate-300 p-2 font-semibold">${offEsc(i.name)}</td><td class="border border-slate-300 p-2">${offEsc(i.category)}</td><td class="border border-slate-300 p-2 text-center font-bold">${i.qty} ${offEsc(i.unit)}</td><td class="border border-slate-300 p-2 text-end">${fmtNpr(i.unitCost)}</td><td class="border border-slate-300 p-2 text-end font-bold">${fmtNpr(i.qty * i.unitCost)}</td></tr>`).join('') : `<tr><td colspan="6" class="border border-slate-300 p-4 text-center text-slate-400">No items yet.</td></tr>`}</tbody>
        <tfoot><tr class="bg-pink-50 font-extrabold"><td colspan="5" class="border border-slate-300 p-2 text-end">Total Value</td><td class="border border-slate-300 p-2 text-end">${fmtNpr(totalVal)}</td></tr></tfoot>
      </table>
    </div>
  `;
  openPrintModal(offText('Inventory Report', 'स्टक रिपोर्ट'), html, 'A4');
}

function renderInventoryTab() {
  ensureOfflineState();
  const sub = getSubTab('inventory', 'items');
  const items = state.inventoryItems.filter(i => !i.archived);
  const lowCount = items.filter(i => i.qty <= i.minQty).length;
  const totalVal = items.reduce((a, i) => a + i.qty * i.unitCost, 0);
  const editOk = typeof can !== 'function' || can('inventory', 'edit');

  const content = sub === 'items' ? `
    ${editOk ? `<form onsubmit="addInventoryItem(event)" class="glass-strong rounded-2xl p-4 grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs items-end">
      <label><span class="font-bold">Code</span><input id="inv-code" placeholder="INV-001" class="glass-input mt-1 w-full rounded-xl px-3 py-2 font-mono" /></label>
      <label><span class="font-bold">Item Name *</span><input id="inv-name" required placeholder="Whiteboard Marker" class="glass-input mt-1 w-full rounded-xl px-3 py-2" /></label>
      <label><span class="font-bold">Category</span><select id="inv-cat" class="glass-input mt-1 w-full rounded-xl px-3 py-2"><option>Furniture</option><option>Stationery</option><option>Lab Equipment</option><option>Sports</option><option>Electronics</option><option>Uniform</option><option>Kitchen</option><option>General</option></select></label>
      <label><span class="font-bold">Unit</span><input id="inv-unit" value="pcs" class="glass-input mt-1 w-full rounded-xl px-3 py-2" /></label>
      <label><span class="font-bold">Opening Qty</span><input id="inv-qty" type="number" min="0" value="0" class="glass-input mt-1 w-full rounded-xl px-3 py-2 font-bold" /></label>
      <label><span class="font-bold">Low Alert Qty</span><input id="inv-min" type="number" min="0" value="5" class="glass-input mt-1 w-full rounded-xl px-3 py-2" /></label>
      <label><span class="font-bold">Unit Cost (NPR)</span><input id="inv-cost" type="number" min="0" value="0" class="glass-input mt-1 w-full rounded-xl px-3 py-2" /></label>
      <label><span class="font-bold">Location / Store</span><input id="inv-loc" placeholder="Store Room" class="glass-input mt-1 w-full rounded-xl px-3 py-2" /></label>
      <button type="submit" class="pink-btn col-span-2 sm:col-span-4 rounded-xl py-2 font-bold">+ Add Stock Item</button>
    </form>` : ''}
    <div class="glass rounded-2xl p-4 space-y-2 overflow-x-auto text-xs">
      <div class="flex flex-wrap justify-between items-center gap-2">
        <span>Total Value: <b>${fmtNpr(totalVal)}</b> • Low Stock Alerts: <b class="${lowCount ? 'text-rose-700' : 'text-emerald-700'}">${lowCount}</b></span>
        <div class="flex gap-2">
          <button type="button" onclick="printInventoryReport()" class="pink-btn rounded-xl px-3 py-1.5 font-bold">🖨️ A4 Print</button>
          <button type="button" onclick="downloadExcelTable('MY_EMS_inventory.xls','Inventory Stock',['Code','Name','Category','Qty','Unit','Cost','Location'],state.inventoryItems.filter(x=>!x.archived).map(i=>[i.code,i.name,i.category,i.qty,i.unit,i.unitCost,i.location]))" class="rounded-xl border border-emerald-400 bg-white px-3 py-1.5 font-bold text-emerald-800">Excel</button>
        </div>
      </div>
      <table class="w-full text-start"><thead class="border-b border-pink-200"><tr><th class="py-2 text-start">Code</th><th class="py-2 text-start">Name</th><th class="py-2 text-start">Category</th><th class="py-2 text-center">Qty</th><th class="py-2 text-end">Value</th><th class="py-2 text-start">Action</th></tr></thead>
      <tbody class="divide-y divide-pink-100">${!items.length ? `<tr><td colspan="6" class="py-6 text-center text-pink-900/60">${t('noData')}</td></tr>` : items.map(i => `<tr><td class="py-2 font-mono font-bold">${offEsc(i.code)}</td><td class="py-2 font-semibold">${offEsc(i.name)} ${i.qty <= i.minQty ? `<span class="rounded bg-rose-100 px-1.5 py-0.5 text-[10px] font-bold text-rose-800">LOW</span>` : ''}</td><td class="py-2">${offEsc(i.category)}</td><td class="py-2 text-center font-bold">${i.qty} ${offEsc(i.unit)}</td><td class="py-2 text-end font-bold">${fmtNpr(i.qty * i.unitCost)}</td><td class="py-2">${editOk ? `<button type="button" onclick="archiveByCollection('inventoryItems',${i.id},'inventory','${escAttr(i.name)}')" class="text-rose-700 font-bold">Archive</button>` : '-'}</td></tr>`).join('')}</tbody></table>
    </div>
  ` : `
    ${editOk ? `<form onsubmit="recordInventoryMove(event)" class="glass-strong rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs items-end">
      <label><span class="font-bold">Item *</span><select id="im-item" required class="glass-input mt-1 w-full rounded-xl px-3 py-2">${!items.length ? `<option value="">No items</option>` : items.map(i => `<option value="${i.id}">${offEsc(i.code)} — ${offEsc(i.name)} (${i.qty} ${offEsc(i.unit)})</option>`).join('')}</select></label>
      <label><span class="font-bold">Type</span><select id="im-type" class="glass-input mt-1 w-full rounded-xl px-3 py-2 font-bold"><option value="IN">Stock IN (Purchase)</option><option value="OUT">Stock OUT (Issue)</option></select></label>
      <label><span class="font-bold">Quantity *</span><input id="im-qty" type="number" min="1" value="1" required class="glass-input mt-1 w-full rounded-xl px-3 py-2 font-bold" /></label>
      <label><span class="font-bold">Supplier / Issued To</span><input id="im-party" placeholder="Class / Staff / Vendor" class="glass-input mt-1 w-full rounded-xl px-3 py-2" /></label>
      <label><span class="font-bold">Date</span><input id="im-date" type="date" value="${getTodayAd()}" class="glass-input mt-1 w-full rounded-xl px-3 py-2" /></label>
      <button type="submit" class="pink-btn rounded-xl py-2 font-bold">Save Stock Movement</button>
    </form>` : ''}
    <div class="glass rounded-2xl p-4 overflow-x-auto text-xs">
      <table class="w-full text-start"><thead class="border-b border-pink-200"><tr><th class="py-2 text-start">Date</th><th class="py-2 text-start">Type</th><th class="py-2 text-start">Item</th><th class="py-2 text-center">Qty</th><th class="py-2 text-start">Party / Dept</th></tr></thead>
      <tbody class="divide-y divide-pink-100">${!state.inventoryLogs.length ? `<tr><td colspan="5" class="py-6 text-center text-pink-900/60">${t('noData')}</td></tr>` : state.inventoryLogs.map(l => `<tr><td class="py-2">${offEsc(l.date)} (${offEsc(l.bsDate)})</td><td class="py-2 font-bold ${l.moveType === 'IN' ? 'text-emerald-700' : 'text-rose-700'}">${l.moveType}</td><td class="py-2 font-semibold">${offEsc(l.code)} — ${offEsc(l.name)}</td><td class="py-2 text-center font-bold">${l.qty} ${offEsc(l.unit)}</td><td class="py-2">${offEsc(l.party || '-')}</td></tr>`).join('')}</tbody></table>
    </div>
  `;

  return `
    <div class="space-y-4">
      <div class="glass-strong rounded-2xl p-3 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div class="font-extrabold text-pink-950 text-sm">📦 ${offText('Inventory & Asset Management', 'स्टोर र इन्भेन्टरी व्यवस्थापन')}</div>
        <div class="flex gap-1.5">
          <button type="button" onclick="setSubTab('inventory','items')" class="rounded-xl px-3 py-1.5 font-bold ${sub === 'items' ? 'pink-btn' : 'border border-pink-200 bg-white/80'}">${offText('Stock Items', 'सामान सूची')}</button>
          <button type="button" onclick="setSubTab('inventory','moves')" class="rounded-xl px-3 py-1.5 font-bold ${sub === 'moves' ? 'pink-btn' : 'border border-pink-200 bg-white/80'}">${offText('Stock In / Out', 'आवत / जावत')}</button>
        </div>
      </div>
      ${content}
    </div>
  `;
}

// ==================== 8. DAILY CASHBOOK & ACCOUNTING LEDGER ====================
function getDailyCashbook(dateStr) {
  ensureOfflineState();
  const d = dateStr || getTodayAd();
  const opening = Number(state.cashbookOpening[d]) || 0;
  const inflows = [];
  const outflows = [];
  const modeTotals = {};

  for (const s of state.students) {
    for (const p of (s.payments || [])) {
      if (p.date === d) {
        const amt = Math.round(Number(p.amount) || 0);
        const mode = p.mode || 'Cash';
        inflows.push({ ref: p.receiptNo, label: `${s.name} (${p.category || 'Fee'})`, mode, amount: amt });
        modeTotals[mode] = (modeTotals[mode] || 0) + amt;
      }
    }
  }
  for (const tc of state.teachers) {
    for (const p of (tc.payments || [])) {
      if (p.date === d) outflows.push({ ref: p.receiptNo, label: `Salary: ${tc.name}`, mode: 'Cash', amount: Math.round(Number(p.amount) || 0) });
    }
  }
  for (const ex of (state.expenses || [])) {
    if (!ex.archived && ex.date === d) outflows.push({ ref: ex.category, label: ex.title, mode: ex.mode || 'Cash', amount: Math.round(Number(ex.amount) || 0) });
  }
  const totalIn = inflows.reduce((a, b) => a + b.amount, 0);
  const totalOut = outflows.reduce((a, b) => a + b.amount, 0);
  return { date: d, bsDate: adToBs(d) || '', opening, inflows, outflows, totalIn, totalOut, closing: opening + totalIn - totalOut, modeTotals };
}

function printDailyCashbook(dateStr) {
  const cb = getDailyCashbook(dateStr);
  const html = `
    <div class="mx-auto max-w-4xl bg-white p-6 rounded-2xl text-slate-900">
      ${buildLetterheadHeaderHtml(`DAILY CASHBOOK — ${cb.date} AD (${cb.bsDate} BS)`)}
      <div class="grid grid-cols-4 gap-2 mb-4 text-xs text-center">
        <div class="rounded border p-2"><div>Opening</div><b class="text-sm">${fmtNpr(cb.opening)}</b></div>
        <div class="rounded border border-emerald-300 bg-emerald-50 p-2"><div>Cash In</div><b class="text-sm text-emerald-800">${fmtNpr(cb.totalIn)}</b></div>
        <div class="rounded border border-rose-300 bg-rose-50 p-2"><div>Cash Out</div><b class="text-sm text-rose-800">${fmtNpr(cb.totalOut)}</b></div>
        <div class="rounded border border-blue-300 bg-blue-50 p-2"><div>Closing</div><b class="text-sm text-blue-900">${fmtNpr(cb.closing)}</b></div>
      </div>
      <div class="grid grid-cols-2 gap-4 text-xs">
        <table class="w-full border-collapse border border-slate-300"><thead class="bg-emerald-50"><tr><th class="border p-1.5 text-start">Cash In (Income)</th><th class="border p-1.5 text-end">Amount</th></tr></thead><tbody>${cb.inflows.length ? cb.inflows.map(r => `<tr><td class="border p-1.5">${offEsc(r.label)} <span class="text-slate-500">(${offEsc(r.mode)})</span></td><td class="border p-1.5 text-end font-bold">${fmtNpr(r.amount)}</td></tr>`).join('') : `<tr><td colspan="2" class="border p-3 text-center text-slate-400">None</td></tr>`}</tbody></table>
        <table class="w-full border-collapse border border-slate-300"><thead class="bg-rose-50"><tr><th class="border p-1.5 text-start">Cash Out (Expenses)</th><th class="border p-1.5 text-end">Amount</th></tr></thead><tbody>${cb.outflows.length ? cb.outflows.map(r => `<tr><td class="border p-1.5">${offEsc(r.label)}</td><td class="border p-1.5 text-end font-bold">${fmtNpr(r.amount)}</td></tr>`).join('') : `<tr><td colspan="2" class="border p-3 text-center text-slate-400">None</td></tr>`}</tbody></table>
      </div>
    </div>
  `;
  openPrintModal(`Daily Cashbook — ${cb.date}`, html, 'A4');
}

function renderCashbookPanel() {
  ensureOfflineState();
  const cb = getDailyCashbook(state.cashbookDate);
  return `
    <div class="glass-strong rounded-2xl p-4 space-y-3 text-xs">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="font-extrabold text-pink-950 text-sm">📒 ${offText('Daily Cashbook', 'दैनिक क्यासबुक')} (${offEsc(cb.bsDate)} BS)</div>
        <div class="flex flex-wrap items-center gap-2">
          <input type="date" value="${escAttr(cb.date)}" onchange="state.cashbookDate=this.value;render()" class="glass-input rounded-xl px-2.5 py-1.5 font-bold" />
          <label class="flex items-center gap-1 font-bold">Opening: <input type="number" value="${cb.opening}" onchange="state.cashbookOpening['${escAttr(cb.date)}']=Number(this.value)||0;autoSaveState();render()" class="glass-input w-24 rounded-lg px-2 py-1 font-bold" /></label>
          <button type="button" onclick="printDailyCashbook('${escAttr(cb.date)}')" class="pink-btn rounded-xl px-3 py-1.5 font-bold">🖨️ A4 Cashbook</button>
        </div>
      </div>
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
        <div class="glass rounded-xl p-2.5"><div class="text-slate-600">Opening</div><div class="text-sm font-extrabold">${fmtNpr(cb.opening)}</div></div>
        <div class="glass rounded-xl p-2.5"><div class="text-emerald-700">Cash In</div><div class="text-sm font-extrabold text-emerald-800">${fmtNpr(cb.totalIn)}</div></div>
        <div class="glass rounded-xl p-2.5"><div class="text-rose-700">Cash Out</div><div class="text-sm font-extrabold text-rose-800">${fmtNpr(cb.totalOut)}</div></div>
        <div class="glass rounded-xl p-2.5"><div class="text-blue-800">Closing</div><div class="text-sm font-extrabold text-blue-900">${fmtNpr(cb.closing)}</div></div>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div class="rounded-xl border border-emerald-200 bg-white/80 p-3">
          <div class="font-bold text-emerald-800 mb-1">Cash In (${cb.inflows.length})</div>
          ${!cb.inflows.length ? `<div class="text-slate-400">No fee collections on ${cb.date}</div>` : cb.inflows.map(r => `<div class="flex justify-between py-1 border-b border-emerald-50"><span>${offEsc(r.label)} (${offEsc(r.mode)})</span><b>${fmtNpr(r.amount)}</b></div>`).join('')}
        </div>
        <div class="rounded-xl border border-rose-200 bg-white/80 p-3">
          <div class="font-bold text-rose-800 mb-1">Cash Out (${cb.outflows.length})</div>
          ${!cb.outflows.length ? `<div class="text-slate-400">No salaries/expenses on ${cb.date}</div>` : cb.outflows.map(r => `<div class="flex justify-between py-1 border-b border-rose-50"><span>${offEsc(r.label)}</span><b>${fmtNpr(r.amount)}</b></div>`).join('')}
        </div>
      </div>
    </div>
  `;
}

// ==================== 9. LAN MULTI-COMPUTER SYNC & OPTIONAL ONLINE SYNC ====================
function getLanBaseUrl() {
  ensureOfflineState();
  return (state.lanConfig.serverUrl || '').trim().replace(/\/$/, '') || '';
}

function getLanHeaders() {
  const h = { 'Content-Type': 'application/json' };
  const pass = sessionStorage.getItem('my_ems_lan_pass') || '';
  if (pass) h['X-MYEMS-Passcode'] = pass;
  return h;
}

async function testLanServer() {
  const base = getLanBaseUrl();
  try {
    const res = await fetch(`${base}/api/lan/status`, { headers: getLanHeaders() });
    const data = await res.json();
    if (!data.ok) throw new Error(data.error || 'Server error');
    lanStatusInfo = data;
    showToast(`✓ LAN Connected (v${data.version}, ${data.backupsCount} backups)`);
    render();
  } catch (err) {
    lanStatusInfo = { ok: false, error: 'Not reachable (run npm run lan:server on Main PC)' };
    showToast('LAN server not reachable — Offline mode continues safely.');
    render();
  }
}

async function lanPullState() {
  const base = getLanBaseUrl();
  try {
    const res = await fetch(`${base}/api/lan/state`, { headers: getLanHeaders() });
    const data = await res.json();
    if (!res.ok || !data.ok) throw new Error(data.error || 'Pull failed');
    if (data.snapshot) {
      recordBackupSnapshot('Pre-LAN-Pull Safety Backup', false);
      applySnapshot(data.snapshot);
      state.lanConfig.version = data.version;
      state.lanConfig.lastSyncedAt = new Date().toISOString();
      autoSaveState();
      render();
      showToast(`✓ Pulled latest LAN data (v${data.version})`);
    } else {
      showToast('LAN database is empty. Push from this PC to initialize it.');
    }
  } catch (err) {
    showToast(err instanceof Error ? err.message : 'LAN pull failed.');
  }
}

async function lanPushState() {
  const base = getLanBaseUrl();
  try {
    const snap = buildFullSnapshotObj();
    const res = await fetch(`${base}/api/lan/state`, {
      method: 'PUT',
      headers: getLanHeaders(),
      body: JSON.stringify({
        expectedVersion: Number(state.lanConfig.version) || 0,
        clientName: state.lanConfig.clientName || 'PC-1',
        checksum: sha256Pure(JSON.stringify(snap)),
        snapshot: snap,
      }),
    });
    const data = await res.json();
    if (res.status === 409) {
      showToast('⚠ Conflict detected! Another PC updated the data. Pull first before pushing.');
      return;
    }
    if (!res.ok || !data.ok) throw new Error(data.error || 'Push failed');
    state.lanConfig.version = data.version;
    state.lanConfig.lastSyncedAt = new Date().toISOString();
    autoSaveState();
    render();
    showToast(`✓ Synced to LAN Server (v${data.version})`);
  } catch (err) {
    showToast(err instanceof Error ? err.message : 'LAN push failed.');
  }
}

function renderOfflineAndLanPanel() {
  ensureOfflineState();
  const sched = getScheduleConfig();
  const sec = getSecurityConfig();
  const online = typeof navigator !== 'undefined' ? navigator.onLine : false;
  return `
    <div class="space-y-4 text-xs">
      <div class="glass-strong rounded-2xl p-5 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h2 class="text-base font-extrabold text-pink-950">🛡️ ${offText('Offline Database, Encrypted Backup & USB Export', 'अफलाइन डाटाबेस, एन्क्रिप्टेड ब्याकअप र USB')}</h2>
          <span class="rounded-full px-3 py-1 font-bold ${online ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}">${online ? '● Online (Optional)' : '● Offline Mode Active'}</span>
        </div>
        <div class="flex flex-wrap gap-2">
          <button type="button" onclick="exportUsbBackup()" class="pink-btn rounded-xl px-4 py-2 font-bold">🔌 ${offText('Backup to USB / External HDD', 'USB / हार्ड ड्राइभ ब्याकअप')}</button>
          <button type="button" onclick="saveEncryptedBackup()" class="rounded-xl border-2 border-indigo-500 bg-white px-4 py-2 font-bold text-indigo-800">🔐 ${offText('Encrypted Backup (.myems.enc)', 'एन्क्रिप्टेड ब्याकअप')}</button>
          <label class="cursor-pointer rounded-xl border border-indigo-300 bg-indigo-50 px-4 py-2 font-bold text-indigo-900">
            ↩ ${offText('Restore Encrypted File', 'एन्क्रिप्टेड रिस्टोर')}
            <input type="file" accept=".enc,.json" onchange="handleEncryptedRestoreFile(this)" class="hidden" />
          </label>
        </div>
        <div class="flex flex-wrap gap-4 pt-2 border-t border-pink-200">
          <label class="flex items-center gap-1.5 font-bold"><input type="checkbox" ${sched.daily ? 'checked' : ''} onchange="toggleBackupSchedule('daily')" /> Auto Daily Backup</label>
          <label class="flex items-center gap-1.5 font-bold"><input type="checkbox" ${sched.weekly ? 'checked' : ''} onchange="toggleBackupSchedule('weekly')" /> Auto Weekly Backup</label>
          <label class="flex items-center gap-1.5 font-bold"><input type="checkbox" ${sched.monthly ? 'checked' : ''} onchange="toggleBackupSchedule('monthly')" /> Auto Monthly Backup</label>
        </div>
        <div class="text-[11px] text-slate-600">IndexedDB Mirror: <b>${idbAvailable ? 'Active (Power-Fail Safe)' : 'Fallback localStorage'}</b> • Service Worker: <b>${offlineReadyFlag ? 'Offline Ready ✓' : 'Caching…'}</b></div>
      </div>

      <div class="glass-strong rounded-2xl p-5 space-y-3">
        <h3 class="text-sm font-extrabold text-pink-950">🔒 ${offText('Offline Security & Auto Session Lock', 'अफलाइन सुरक्षा र अटो सेसन लक')}</h3>
        <form onsubmit="setLocalAdminPassword(event)" class="grid grid-cols-1 sm:grid-cols-4 gap-2 items-end">
          <label><span class="font-bold">New Admin Password</span><div class="relative mt-1"><input id="sec-new-pass" type="password" required class="glass-input w-full rounded-xl pl-3 pr-10 py-2" /><button type="button" onclick="togglePasswordVisibility('sec-new-pass',this)" aria-label="Show password" class="absolute inset-y-0 end-0 flex w-9 items-center justify-center text-sm">👁️</button></div></label>
          <label><span class="font-bold">Confirm Password</span><div class="relative mt-1"><input id="sec-confirm-pass" type="password" required class="glass-input w-full rounded-xl pl-3 pr-10 py-2" /><button type="button" onclick="togglePasswordVisibility('sec-confirm-pass',this)" aria-label="Show password" class="absolute inset-y-0 end-0 flex w-9 items-center justify-center text-sm">👁️</button></div></label>
          <label><span class="font-bold">Auto Lock Timeout</span><select onchange="state.sessionLockMinutes=Number(this.value);autoSaveState();resetSessionIdleTimer()" class="glass-input mt-1 w-full rounded-xl px-3 py-2 font-bold">${[[0,'Off'],[5,'5 min'],[15,'15 min'],[30,'30 min'],[60,'60 min']].map(([v,l]) => `<option value="${v}" ${state.sessionLockMinutes===v?'selected':''}>${l}</option>`).join('')}</select></label>
          <button type="submit" class="pink-btn rounded-xl py-2 font-bold">${sec.adminHash ? 'Update Password' : 'Set Admin Password'}</button>
        </form>
        <div class="flex items-center justify-between">
          <span class="text-slate-600">${sec.adminHash ? '✓ Custom Admin Password Active (Salted SHA-256)' : 'Default local login active — set a custom password above.'}</span>
          <button type="button" onclick="lockSessionNow()" class="rounded-xl border border-pink-300 bg-white px-3 py-1.5 font-bold">🔒 Lock Now</button>
        </div>
      </div>

      <div class="glass-strong rounded-2xl p-5 space-y-3">
        <h3 class="text-sm font-extrabold text-pink-950">🌐 ${offText('Local Network (LAN) Multi-Computer Sync', 'स्थानीय नेटवर्क (LAN) बहु-कम्प्युटर सिंक')}</h3>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <input value="${escAttr(state.lanConfig.serverUrl || '')}" onchange="state.lanConfig.serverUrl=this.value.trim();autoSaveState()" placeholder="Same-origin or http://192.168.1.10:4780" class="glass-input rounded-xl px-3 py-2 font-mono" />
          <input value="${escAttr(state.lanConfig.clientName || 'PC-1')}" onchange="state.lanConfig.clientName=this.value.trim();autoSaveState()" placeholder="PC Name (e.g. Accountant PC)" class="glass-input rounded-xl px-3 py-2" />
          <input type="password" onchange="sessionStorage.setItem('my_ems_lan_pass',this.value)" placeholder="LAN Passcode (if set)" class="glass-input rounded-xl px-3 py-2" />
        </div>
        <div class="flex flex-wrap gap-2">
          <button type="button" onclick="testLanServer()" class="rounded-xl border border-blue-400 bg-blue-50 px-3 py-2 font-bold text-blue-900">🔌 Test LAN Server</button>
          <button type="button" onclick="lanPullState()" class="rounded-xl border border-emerald-400 bg-emerald-50 px-3 py-2 font-bold text-emerald-900">↓ Pull Latest</button>
          <button type="button" onclick="lanPushState()" class="pink-btn rounded-xl px-3 py-2 font-bold">↑ Push (Conflict-Safe)</button>
        </div>
        ${lanStatusInfo ? `<div class="rounded-xl bg-white/85 border border-blue-200 p-2 font-mono text-[11px]">${lanStatusInfo.ok ? `Connected • v${lanStatusInfo.version} • ${(lanStatusInfo.lanUrls || []).join(' | ')}` : offEsc(lanStatusInfo.error || 'Offline')}</div>` : ''}
        <div class="text-[11px] text-slate-600">Run <b>npm run lan:server</b> on the Main PC (Admin). Other PCs (Admission, Accountant, Exam, Teachers) open the LAN IP URL without internet.</div>
      </div>

      <div class="glass rounded-2xl p-4 space-y-2">
        <div class="font-extrabold text-pink-950">☁️ ${offText('Optional Online Services (Never Required Offline)', 'वैकल्पिक अनलाइन सेवाहरू (अफलाइनमा अनिवार्य छैन)')}</div>
        <div class="flex flex-wrap gap-2 text-[11px]">
          ${['Cloud Backup', 'Parent Portal', 'SMS Notification', 'Email', 'Online Payment', 'Remote Access'].map(s => `<span class="rounded-full border border-slate-300 bg-white/80 px-2.5 py-1 font-semibold">${s} • ${online ? 'Available' : 'Paused (Offline)'}</span>`).join('')}
        </div>
      </div>
    </div>
  `;
}

// ==================== 10. PWA INSTALL & OFFLINE STATUS BADGE ====================
if (typeof window !== 'undefined' && window.addEventListener) {
  pwaInstalled = window.matchMedia && window.matchMedia('(display-mode: standalone)').matches;
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); pwaDeferredPrompt = e; if (typeof render === 'function') render(); });
  window.addEventListener('appinstalled', () => { pwaInstalled = true; pwaDeferredPrompt = null; if (typeof render === 'function') render(); });
  window.addEventListener('online', () => { if (typeof render === 'function') render(); });
  window.addEventListener('offline', () => { if (typeof render === 'function') render(); });
  window.addEventListener('my-ems-offline-ready', () => { offlineReadyFlag = true; if (typeof render === 'function') render(); });
}

async function triggerPwaInstall() {
  if (pwaDeferredPrompt) {
    await pwaDeferredPrompt.prompt();
    const res = await pwaDeferredPrompt.userChoice;
    if (res && res.outcome === 'accepted') pwaInstalled = true;
    pwaDeferredPrompt = null;
    render();
    return;
  }
  const ua = (navigator.userAgent || '').toLowerCase();
  if (/iphone|ipad|ipod/.test(ua)) { pwaShowIOSGuide = true; render(); }
}

function renderPwaInstallControl() {
  if (pwaInstalled) return '';
  const ua = typeof navigator !== 'undefined' ? (navigator.userAgent || '').toLowerCase() : '';
  const isIOS = /iphone|ipad|ipod/.test(ua);
  if (pwaDeferredPrompt) {
    return `<button type="button" onclick="triggerPwaInstall()" class="rounded-xl bg-blue-800 text-white px-2.5 py-1.5 text-[11px] font-bold shadow hover:bg-blue-900">⬇ Install App</button>`;
  }
  if (isIOS) {
    return `<button type="button" onclick="triggerPwaInstall()" class="rounded-xl border border-blue-300 bg-white/90 px-2.5 py-1.5 text-[11px] font-bold text-blue-900">Install iOS</button>`;
  }
  return '';
}

function renderIOSInstallModal() {
  if (!pwaShowIOSGuide) return '';
  return `
    <div class="fixed inset-0 z-[90] flex items-center justify-center bg-black/50 p-3 sm:p-4 overflow-y-auto">
      <div class="glass-strong w-full max-w-sm max-h-[92dvh] overflow-y-auto rounded-2xl p-5 space-y-3 text-xs">
        <h3 class="text-base font-extrabold text-pink-950">Install MY EMS on iPhone / iPad</h3>
        <p class="leading-6">1. Tap the <b>Share</b> button in Safari.<br/>2. Choose <b>Add to Home Screen</b>.<br/>3. Open MY EMS offline anytime.</p>
        <button type="button" onclick="pwaShowIOSGuide=false;render()" class="pink-btn w-full rounded-xl py-2 font-bold">Close</button>
      </div>
    </div>
  `;
}

// Wrap renderFeesTab to add Daily Cashbook sub-tab cleanly
if (typeof renderFeesTab === 'function' && !globalThis.__MY_EMS_FEES_WRAPPED__) {
  const _origFees = renderFeesTab;
  globalThis.__MY_EMS_FEES_WRAPPED__ = true;
  renderFeesTab = function() {
    ensureOfflineState();
    const base = _origFees();
    return base + `<div class="mt-4">${renderCashbookPanel()}</div>`;
  };
}

// Initialize on load
if (typeof state !== 'undefined') {
  ensureOfflineState();
  resetSessionIdleTimer();
  recoverFromIdbIfNeeded();
  if (typeof render === 'function' && document.getElementById('app')) render();
}
