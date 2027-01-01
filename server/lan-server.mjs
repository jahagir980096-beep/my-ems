/* MY EMS — Zero-Dependency Local Network (LAN) Multi-Computer Server
 * Run on the school's main PC:  npm run lan:server
 * Other PCs on the same Wi-Fi / LAN open:  http://<MAIN-PC-IP>:4780
 * Atomic writes (temp -> fsync -> rename), pre-write backups, SHA-256 checksums,
 * and optimistic concurrency control (HTTP 409 on stale writes) to prevent data conflicts.
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const STATIC_DIR = path.resolve(ROOT_DIR, process.env.MY_EMS_STATIC_DIR || 'dist/renderer');
const DATA_DIR = path.resolve(ROOT_DIR, process.env.MY_EMS_LAN_DATA_DIR || 'MY_EMS_LAN_DATA');
const BACKUPS_DIR = path.join(DATA_DIR, 'backups');
const STATE_FILE = path.join(DATA_DIR, 'state.json');
const PORT = Number(process.env.MY_EMS_LAN_PORT || 4780);
const PASSCODE = String(process.env.MY_EMS_LAN_PASSCODE || '').trim();

fs.mkdirSync(BACKUPS_DIR, { recursive: true });

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
};

function sha256(str) {
  return crypto.createHash('sha256').update(str, 'utf8').digest('hex');
}

function getLanIps() {
  const out = [];
  const ifaces = os.networkInterfaces();
  for (const name of Object.keys(ifaces)) {
    for (const info of ifaces[name] || []) {
      if (info && info.family === 'IPv4' && !info.internal) out.push(info.address);
    }
  }
  return out;
}

function isAllowedOrigin(origin) {
  if (!origin) return false;
  try {
    const u = new URL(origin);
    const h = u.hostname;
    if (h === 'localhost' || h === '127.0.0.1' || h === '::1') return true;
    if (/^10\./.test(h) || /^192\.168\./.test(h) || /^172\.(1[6-9]|2\d|3[01])\./.test(h)) return true;
    return false;
  } catch {
    return false;
  }
}

function setCors(req, res) {
  const origin = req.headers.origin;
  if (origin && isAllowedOrigin(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, X-MYEMS-Passcode');
    res.setHeader('Access-Control-Allow-Methods', 'GET, PUT, POST, OPTIONS');
  }
}

function verifyPasscode(req) {
  if (!PASSCODE) return true;
  const supplied = String(req.headers['x-myems-passcode'] || '');
  const a = Buffer.from(supplied, 'utf8');
  const b = Buffer.from(PASSCODE, 'utf8');
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

function atomicWriteJson(targetPath, obj) {
  const tmpPath = `${targetPath}.${process.pid}.${Date.now()}.tmp`;
  const payload = JSON.stringify(obj);
  const fd = fs.openSync(tmpPath, 'w');
  try {
    fs.writeFileSync(fd, payload, 'utf8');
    fs.fsyncSync(fd);
  } finally {
    fs.closeSync(fd);
  }
  fs.renameSync(tmpPath, targetPath);
  return payload;
}

function readServerRecord() {
  if (!fs.existsSync(STATE_FILE)) {
    return { version: 0, updatedAt: null, checksum: null, snapshot: null };
  }
  try {
    const raw = fs.readFileSync(STATE_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || typeof parsed.version !== 'number') {
      throw new Error('Invalid server state structure');
    }
    return parsed;
  } catch {
    const files = fs.existsSync(BACKUPS_DIR)
      ? fs.readdirSync(BACKUPS_DIR).filter((f) => f.endsWith('.json')).sort().reverse()
      : [];
    for (const f of files) {
      try {
        const b = JSON.parse(fs.readFileSync(path.join(BACKUPS_DIR, f), 'utf8'));
        if (b && b.data && typeof b.data.version === 'number') return b.data;
      } catch { /* try older backup */ }
    }
    return { version: 0, updatedAt: null, checksum: null, snapshot: null };
  }
}

function createServerBackup(reason = 'manual') {
  if (!fs.existsSync(STATE_FILE)) return null;
  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  const rand = crypto.randomBytes(2).toString('hex');
  const safeReason = String(reason).replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 32);
  const filename = `lan_${safeReason}_${stamp}_${rand}.json`;
  const dest = path.join(BACKUPS_DIR, filename);
  const raw = fs.readFileSync(STATE_FILE, 'utf8');
  const sum = sha256(raw);
  atomicWriteJson(dest, { reason: safeReason, createdAt: new Date().toISOString(), checksum: sum, data: JSON.parse(raw) });
  // Keep latest 60 server backups
  const files = fs.readdirSync(BACKUPS_DIR).filter((f) => f.endsWith('.json')).sort().reverse();
  for (const old of files.slice(60)) {
    try { fs.unlinkSync(path.join(BACKUPS_DIR, old)); } catch { /* ignore */ }
  }
  return { filename, sizeBytes: fs.statSync(dest).size, checksum: sum };
}

function sendJson(res, status, data) {
  const body = JSON.stringify(data);
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(body);
}

function readBody(req, maxBytes = 25 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    req.on('data', (chunk) => {
      total += chunk.length;
      if (total > maxBytes) {
        req.destroy();
        reject(new Error('Payload too large'));
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'no-referrer');
  setCors(req, res);
  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  let pathname;
  try {
    const reqUrl = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
    pathname = reqUrl.pathname;
  } catch {
    sendJson(res, 400, { ok: false, error: 'Malformed request URL.' });
    return;
  }

  if (pathname.startsWith('/api/lan/')) {
    if (pathname === '/api/lan/status' && req.method === 'GET') {
      const rec = readServerRecord();
      const authed = verifyPasscode(req);
      const backups = fs.existsSync(BACKUPS_DIR) ? fs.readdirSync(BACKUPS_DIR).filter((f) => f.endsWith('.json')).length : 0;
      const payload = {
        ok: true,
        app: 'MY EMS LAN Server',
        version: rec.version,
        passcodeRequired: Boolean(PASSCODE),
        serverTime: new Date().toISOString(),
      };
      if (authed) {
        payload.updatedAt = rec.updatedAt;
        payload.checksum = rec.checksum;
        payload.backupsCount = backups;
        payload.lanUrls = getLanIps().map((ip) => `http://${ip}:${PORT}`);
      }
      sendJson(res, 200, payload);
      return;
    }

    if (!verifyPasscode(req)) {
      sendJson(res, 401, { ok: false, error: 'Invalid LAN passcode.' });
      return;
    }

    if (pathname === '/api/lan/state' && req.method === 'GET') {
      sendJson(res, 200, { ok: true, ...readServerRecord() });
      return;
    }

    if (pathname === '/api/lan/state' && req.method === 'PUT') {
      try {
        const rawBody = await readBody(req);
        const body = JSON.parse(rawBody);
        const expectedVersion = Number(body.expectedVersion);
        if (!Number.isInteger(expectedVersion) || expectedVersion < 0) {
          sendJson(res, 400, { ok: false, error: 'Valid non-negative integer expectedVersion is required.' });
          return;
        }
        const snapshot = body.snapshot;
        if (!snapshot || typeof snapshot !== 'object' || Array.isArray(snapshot)) {
          sendJson(res, 400, { ok: false, error: 'Missing snapshot object.' });
          return;
        }
        const snapJson = JSON.stringify(snapshot);
        const computedSum = sha256(snapJson);
        if (body.checksum && String(body.checksum) !== computedSum) {
          sendJson(res, 400, { ok: false, error: 'Checksum mismatch! Upload may be incomplete or corrupted.' });
          return;
        }
        const current = readServerRecord();
        if (expectedVersion !== current.version) {
          sendJson(res, 409, {
            ok: false,
            error: 'Data conflict: another computer updated the database. Pull latest data first.',
            latest: current,
          });
          return;
        }
        if (current.version > 0) createServerBackup('pre_write');
        const nextVersion = current.version + 1;
        const nextRec = {
          version: nextVersion,
          updatedAt: new Date().toISOString(),
          updatedBy: String(body.clientName || 'LAN-Client').slice(0, 60),
          checksum: computedSum,
          snapshot,
        };
        atomicWriteJson(STATE_FILE, nextRec);
        sendJson(res, 200, { ok: true, version: nextRec.version, updatedAt: nextRec.updatedAt, checksum: nextRec.checksum });
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Write failed';
        sendJson(res, msg === 'Payload too large' ? 413 : 400, { ok: false, error: msg });
      }
      return;
    }

    if (pathname === '/api/lan/backups' && req.method === 'GET') {
      const files = fs.readdirSync(BACKUPS_DIR).filter((f) => f.endsWith('.json')).sort().reverse();
      sendJson(res, 200, {
        ok: true,
        backups: files.map((f) => ({ filename: f, sizeBytes: fs.statSync(path.join(BACKUPS_DIR, f)).size })),
      });
      return;
    }

    if (pathname === '/api/lan/backup' && req.method === 'POST') {
      const created = createServerBackup('manual');
      sendJson(res, 200, { ok: true, backup: created });
      return;
    }

    sendJson(res, 404, { ok: false, error: 'LAN API route not found.' });
    return;
  }

  // Serve static offline-ready app with strict path confinement & safe decoding
  let safePath;
  try {
    safePath = decodeURIComponent(pathname === '/' ? '/index.html' : pathname);
  } catch {
    res.writeHead(400);
    res.end('Bad Request');
    return;
  }
  const resolved = path.resolve(STATIC_DIR, '.' + safePath);
  if (resolved !== STATIC_DIR && !resolved.startsWith(STATIC_DIR + path.sep)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }
  const filePath = fs.existsSync(resolved) && fs.statSync(resolved).isFile()
    ? resolved
    : path.join(STATIC_DIR, 'index.html');
  if (!fs.existsSync(filePath)) {
    res.writeHead(404);
    res.end('Build not found. Run npm run build first.');
    return;
  }
  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
  fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, '0.0.0.0', () => {
  const ips = getLanIps();
  console.log(`MY EMS LAN Server running on http://localhost:${PORT}`);
  for (const ip of ips) console.log(`  LAN Access: http://${ip}:${PORT}`);
  console.log(`  Data Folder: ${DATA_DIR}`);
  console.log(`  Passcode Protection: ${PASSCODE ? 'ENABLED' : 'OFF (set MY_EMS_LAN_PASSCODE to enable)'}`);
});
