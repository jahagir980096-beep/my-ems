/* MY EMS — Nepal School Management System Extended Modules
 * Companion script to /public/my-ems-app.js (loaded with defer after it).
 * Zero dummy/demo data • Offline-first localStorage • Dual BS/AD dates • EN/NE (+UR fallback)
 */

// ==================== 1. BS / AD DATE CONVERTER (2070-2090 BS) ====================
const BS_MONTH_DATA = {
  2070: [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 30, 30],
  2071: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2072: [31, 32, 31, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  2073: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  2074: [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
  2075: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2076: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
  2077: [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  2078: [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
  2079: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2080: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
  2081: [31, 31, 32, 32, 31, 30, 30, 30, 29, 30, 30, 30],
  2082: [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 30, 30],
  2083: [31, 31, 32, 31, 31, 30, 30, 30, 29, 30, 30, 30],
  2084: [31, 31, 32, 31, 31, 30, 30, 30, 29, 30, 30, 30],
  2085: [31, 32, 31, 32, 30, 31, 30, 30, 29, 30, 30, 30],
  2086: [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 30, 30],
  2087: [31, 31, 32, 31, 31, 31, 30, 30, 29, 30, 30, 30],
  2088: [30, 31, 32, 32, 30, 31, 30, 30, 29, 30, 30, 30],
  2089: [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 30, 30],
  2090: [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 30, 30],
};

const BS_REF_AD = Date.UTC(2013, 3, 14); // 2070-01-01 BS === 2013-04-14 AD
const BS_MS_DAY = 86400000;
const BS_MONTH_NAMES = {
  en: ['Baisakh', 'Jestha', 'Ashadh', 'Shrawan', 'Bhadra', 'Ashwin', 'Kartik', 'Mangsir', 'Poush', 'Magh', 'Falgun', 'Chaitra'],
  ne: ['वैशाख', 'जेठ', 'असार', 'साउन', 'भदौ', 'असोज', 'कात्तिक', 'मंसिर', 'पुस', 'माघ', 'फागुन', 'चैत'],
  ur: ['بیساکھ', 'جیٹھ', 'اساڑھ', 'ساون', 'بھادوں', 'اسوج', 'کارتک', 'مگھر', 'پوس', 'ماگھ', 'پھاگن', 'چیت'],
};

function bsPad2(n) { return String(n).padStart(2, '0'); }

function adToBs(adDateStr) {
  if (!adDateStr) return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(adDateStr).trim());
  if (!match) return null;
  const targetUtc = Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  let diffDays = Math.round((targetUtc - BS_REF_AD) / BS_MS_DAY);
  if (diffDays < 0) return null;
  for (let bsYear = 2070; bsYear <= 2090; bsYear++) {
    const months = BS_MONTH_DATA[bsYear];
    for (let m = 0; m < 12; m++) {
      if (diffDays < months[m]) {
        return `${bsYear}-${bsPad2(m + 1)}-${bsPad2(diffDays + 1)}`;
      }
      diffDays -= months[m];
    }
  }
  return null;
}

function bsToAd(bsDateStr) {
  if (!bsDateStr) return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(bsDateStr).trim());
  if (!match) return null;
  const bsYear = Number(match[1]);
  const bsMonth = Number(match[2]);
  const bsDay = Number(match[3]);
  if (bsYear < 2070 || bsYear > 2090 || bsMonth < 1 || bsMonth > 12) return null;
  const targetMonths = BS_MONTH_DATA[bsYear];
  if (!targetMonths || bsDay < 1 || bsDay > targetMonths[bsMonth - 1]) return null;
  let totalDays = 0;
  for (let y = 2070; y < bsYear; y++) totalDays += BS_MONTH_DATA[y].reduce((s, d) => s + d, 0);
  for (let m = 0; m < bsMonth - 1; m++) totalDays += targetMonths[m];
  totalDays += bsDay - 1;
  const ad = new Date(BS_REF_AD + totalDays * BS_MS_DAY);
  return `${ad.getUTCFullYear()}-${bsPad2(ad.getUTCMonth() + 1)}-${bsPad2(ad.getUTCDate())}`;
}

function getTodayAd() {
  const now = new Date();
  return `${now.getFullYear()}-${bsPad2(now.getMonth() + 1)}-${bsPad2(now.getDate())}`;
}

function getTodayBs() {
  return adToBs(getTodayAd()) || '';
}

function bsPretty(bsDateStr) {
  if (!bsDateStr) return '';
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(bsDateStr);
  if (!m) return bsDateStr;
  const names = BS_MONTH_NAMES[state.lang] || BS_MONTH_NAMES.en;
  const mn = names[Number(m[2]) - 1] || m[2];
  return `${m[1]} ${mn} ${Number(m[3])} BS`;
}

function formatDualDate(adDateStr) {
  const d = adDateStr || getTodayAd();
  const bs = adToBs(d);
  return bs ? `${d} AD (${bs} BS)` : `${d} AD`;
}

// ==================== 2. SAFE HELPERS & THEME ====================
function modText(en, ne) {
  return state.lang === 'ne' ? ne : en;
}

function modEsc(v) {
  return String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function ensureModState() {
  if (!Array.isArray(state.sections)) state.sections = [];
  if (!Array.isArray(state.customSubjects)) state.customSubjects = [];
  if (!Array.isArray(state.routines)) state.routines = [];
  if (!Array.isArray(state.homeworks)) state.homeworks = [];
  if (!Array.isArray(state.calendarEvents)) state.calendarEvents = [];
  if (!state.studentAttendance || typeof state.studentAttendance !== 'object') state.studentAttendance = {};
  if (!state.teacherAttendance || typeof state.teacherAttendance !== 'object') state.teacherAttendance = {};
  if (!Array.isArray(state.expenses)) state.expenses = [];
  if (!Array.isArray(state.books)) state.books = [];
  if (!Array.isArray(state.bookIssues)) state.bookIssues = [];
  if (!Array.isArray(state.buses)) state.buses = [];
  if (!Array.isArray(state.studentTransport)) state.studentTransport = [];
  if (!Array.isArray(state.notices)) state.notices = [];
  if (!Array.isArray(state.auditLogs)) state.auditLogs = [];
  if (!Array.isArray(state.loginHistory)) state.loginHistory = [];
  if (!Array.isArray(state.users)) state.users = [];
  if (!state.rolePermissions || typeof state.rolePermissions !== 'object') state.rolePermissions = JSON.parse(JSON.stringify(DEFAULT_ROLE_PERMS));
  if (!state.activeRole) state.activeRole = 'super_admin';
  if (!state.examTerm) state.examTerm = 'First Terminal';
  if (!state.examPublished || typeof state.examPublished !== 'object') state.examPublished = {};
  if (typeof state.darkMode !== 'boolean') state.darkMode = false;
  if (!state.modSubTabs || typeof state.modSubTabs !== 'object') state.modSubTabs = {};
  if (!state.attDate) state.attDate = getTodayAd();
  if (!state.attMonth) state.attMonth = getTodayAd().slice(0, 7);
  if (!state.attClass) state.attClass = 'ALL';
  if (!state.finePerDay) state.finePerDay = 5;
  if (!state.reportFilterMonth) state.reportFilterMonth = getTodayAd().slice(0, 7);
}

function getSubTab(mod, def) {
  ensureModState();
  return state.modSubTabs[mod] || def;
}

function setSubTab(mod, val) {
  ensureModState();
  state.modSubTabs[mod] = val;
  render();
}

function applyTheme() {
  try {
    document.documentElement.classList.toggle('dark', Boolean(state.darkMode));
  } catch { /* ignore in minimal test envs */ }
}

function toggleDarkMode() {
  state.darkMode = !state.darkMode;
  applyTheme();
  autoSaveState();
  render();
}

function downloadExcelTable(filename, title, headers, rows) {
  const ths = headers.map(h => `<th style="background:#fce7f3;padding:6px;border:1px solid #999;">${modEsc(h)}</th>`).join('');
  const trs = rows.map(r => `<tr>${r.map(c => `<td style="padding:5px;border:1px solid #bbb;">${modEsc(c)}</td>`).join('')}</tr>`).join('');
  const html = `<html><head><meta charset="utf-8"><title>${modEsc(title)}</title></head><body>` +
    `<h2>${modEsc(state.institution.name)}</h2>` +
    `<h4>${modEsc(title)} — ${modEsc(formatDualDate(getTodayAd()))}</h4>` +
    `<table border="1" style="border-collapse:collapse;"><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table></body></html>`;
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([html], { type: 'application/vnd.ms-excel' }));
  a.download = filename;
  a.click();
  showToast(modText(`Excel downloaded: ${filename}`, `एक्सेल डाउनलोड भयो: ${filename}`));
}

// ==================== 3. RBAC, ROLES, AUDIT LOGS & SECURITY ====================
const SYSTEM_ROLES = [
  { id: 'super_admin', en: 'Super Admin', ne: 'सुपर एडमिन' },
  { id: 'school_admin', en: 'School Admin', ne: 'विद्यालय एडमिन' },
  { id: 'principal', en: 'Principal', ne: 'प्रधानाध्यापक' },
  { id: 'accountant', en: 'Accountant', ne: 'लेखापाल' },
  { id: 'teacher', en: 'Teacher', ne: 'शिक्षक' },
  { id: 'librarian', en: 'Librarian', ne: 'पुस्तकालयाध्यक्ष' },
  { id: 'receptionist', en: 'Receptionist', ne: 'रिसेप्सनिस्ट' },
  { id: 'parent', en: 'Parent', ne: 'अभिभावक' },
  { id: 'student', en: 'Student', ne: 'विद्यार्थी' },
];

const MODULE_META = [
  { id: 'dashboard', en: 'Dashboard', ne: 'ड्यासबोर्ड' },
  { id: 'students', en: 'Admission & Students', ne: 'भर्ना र विद्यार्थी' },
  { id: 'attendance', en: 'Attendance', ne: 'हाजिरी' },
  { id: 'fees', en: 'Fees & Accounting', ne: 'शुल्क र लेखा' },
  { id: 'academic', en: 'Academic & Routine', ne: 'शैक्षिक र रुटिन' },
  { id: 'results', en: 'Exams & GPA', ne: 'परीक्षा र GPA' },
  { id: 'teachers', en: 'Teachers & Salary', ne: 'शिक्षक र तलब' },
  { id: 'library', en: 'Library', ne: 'पुस्तकालय' },
  { id: 'transport', en: 'Transport', ne: 'यातायात' },
  { id: 'hostel', en: 'Hostel', ne: 'होस्टेल' },
  { id: 'inventory', en: 'Inventory', ne: 'स्टोर / इन्भेन्टरी' },
  { id: 'notices', en: 'Notices', ne: 'सूचना' },
  { id: 'reports', en: 'Reports Center', ne: 'रिपोर्ट केन्द्र' },
  { id: 'certificates', en: 'Certificates', ne: 'प्रमाणपत्र' },
  { id: 'promote', en: 'Promote Class', ne: 'कक्षा पदोन्नति' },
  { id: 'lookup', en: 'ID Lookup', ne: 'ID खोज' },
  { id: 'setup', en: 'School Setup', ne: 'विद्यालय सेटअप' },
  { id: 'admin', en: 'Users & Security', ne: 'युजर र सुरक्षा' },
  { id: 'export', en: 'Backup / Restore', ne: 'ब्याकअप / रिस्टोर' },
  { id: 'about', en: 'About & Updates', ne: 'अबाउट र अपडेट' },
];

function buildRolePermsMap(viewList, editList, printList) {
  const out = {};
  for (const m of MODULE_META) {
    out[m.id] = {
      view: viewList === '*' || viewList.includes(m.id),
      edit: editList === '*' || editList.includes(m.id),
      print: printList === '*' || printList.includes(m.id),
    };
  }
  return out;
}

const DEFAULT_ROLE_PERMS = {
  super_admin: buildRolePermsMap('*', '*', '*'),
  school_admin: buildRolePermsMap('*', '*', '*'),
  principal: buildRolePermsMap('*', ['academic', 'attendance', 'results', 'notices', 'certificates', 'promote', 'setup'], '*'),
  accountant: buildRolePermsMap(['dashboard', 'students', 'fees', 'teachers', 'hostel', 'inventory', 'reports', 'lookup', 'notices', 'about'], ['fees', 'teachers'], ['dashboard', 'fees', 'teachers', 'reports']),
  teacher: buildRolePermsMap(['dashboard', 'students', 'attendance', 'academic', 'results', 'notices', 'lookup', 'about'], ['attendance', 'academic', 'results'], ['attendance', 'academic', 'results', 'notices']),
  librarian: buildRolePermsMap(['dashboard', 'students', 'library', 'notices', 'reports', 'lookup', 'about'], ['library'], ['library', 'reports']),
  receptionist: buildRolePermsMap(['dashboard', 'students', 'lookup', 'notices', 'transport', 'hostel', 'about'], ['students', 'notices'], ['students', 'notices']),
  parent: buildRolePermsMap(['dashboard', 'attendance', 'results', 'fees', 'notices', 'academic'], [], ['results', 'fees', 'notices']),
  student: buildRolePermsMap(['dashboard', 'attendance', 'results', 'academic', 'library', 'notices'], [], ['results', 'academic', 'notices']),
};

function getActiveRole() {
  ensureModState();
  return state.activeRole || 'super_admin';
}

function getRoleLabel(roleId) {
  const r = SYSTEM_ROLES.find(x => x.id === roleId);
  return r ? (state.lang === 'ne' ? r.ne : r.en) : roleId;
}

function can(moduleKey, action = 'view') {
  ensureModState();
  const role = getActiveRole();
  if (role === 'super_admin') return true;
  const perms = (state.rolePermissions && state.rolePermissions[role]) || DEFAULT_ROLE_PERMS[role] || {};
  const m = perms[moduleKey];
  if (!m) return false;
  return Boolean(m[action]);
}

function logAudit(action, moduleKey, detail) {
  ensureModState();
  state.auditLogs.unshift({
    id: Date.now() + Math.floor(Math.random() * 1000),
    at: new Date().toISOString(),
    adDate: getTodayAd(),
    bsDate: getTodayBs(),
    user: (state.user && state.user.username) || 'admin',
    role: getActiveRole(),
    action: String(action || 'UPDATE'),
    module: String(moduleKey || 'system'),
    detail: String(detail || ''),
  });
  if (state.auditLogs.length > 300) state.auditLogs = state.auditLogs.slice(0, 300);
}

function recordLogin(username, role) {
  ensureModState();
  state.loginHistory.unshift({
    id: Date.now(),
    at: new Date().toISOString(),
    adDate: getTodayAd(),
    bsDate: getTodayBs(),
    user: username || 'admin',
    role: role || getActiveRole(),
    device: typeof DEVICE_ID !== 'undefined' ? DEVICE_ID : 'WEB',
  });
  if (state.loginHistory.length > 100) state.loginHistory = state.loginHistory.slice(0, 100);
  logAudit('LOGIN', 'auth', `${username || 'admin'} (${role || getActiveRole()}) logged in`);
}

function switchActiveRole(roleId) {
  ensureModState();
  state.activeRole = roleId;
  logAudit('ROLE_SWITCH', 'admin', `Active role switched to ${getRoleLabel(roleId)}`);
  if (!can(state.tab, 'view')) state.tab = 'dashboard';
  autoSaveState();
  render();
  showToast(modText(`Active Role: ${getRoleLabel(roleId)}`, `सक्रिय भूमिका: ${getRoleLabel(roleId)}`));
}

// ==================== 4. NEPAL CDC GPA GRADING & EXAM TERMS ====================
const EXAM_TERMS = [
  'Unit Test',
  'First Terminal',
  'Second Terminal',
  'Third Terminal',
  'Final Examination',
  'Practical Examination',
  'SEE',
  'Class 11/12 Board',
];

const FEE_CATEGORIES = ['Admission', 'Monthly', 'Annual', 'Exam', 'Transport', 'Computer', 'Library', 'Hostel', 'Other'];
const PAYMENT_MODES = ['Cash', 'Bank Transfer', 'eSewa', 'Khalti', 'Fonepay'];
const EXPENSE_CATEGORIES = ['Salary', 'Electricity / Water', 'Stationery', 'Maintenance', 'Rent', 'Transport Fuel', 'Event / Exam', 'Internet / Phone', 'Other'];
const ROUTINE_DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

function subjectGradePoint(pct) {
  if (pct >= 90) return { gp: 4.0, grade: 'A+' };
  if (pct >= 80) return { gp: 3.6, grade: 'A' };
  if (pct >= 70) return { gp: 3.2, grade: 'B+' };
  if (pct >= 60) return { gp: 2.8, grade: 'B' };
  if (pct >= 50) return { gp: 2.4, grade: 'C+' };
  if (pct >= 40) return { gp: 2.0, grade: 'C' };
  if (pct >= 35) return { gp: 1.6, grade: 'D' };
  return { gp: 0.0, grade: 'NG' };
}

function calculateNepalGpa(marks) {
  const entered = (marks || []).filter(m => m.obtained !== '' && m.obtained !== null && m.obtained !== undefined);
  if (!entered.length) return null;
  let totalFull = 0;
  let totalObt = 0;
  let gpSum = 0;
  let failed = false;
  const rows = entered.map(m => {
    const full = Number(m.full) || 100;
    const pass = Number(m.pass) || Math.round(full * 0.35);
    const th = m.theory !== undefined && m.theory !== '' ? Number(m.theory) : null;
    const pr = m.practical !== undefined && m.practical !== '' ? Number(m.practical) : null;
    const obt = (th !== null || pr !== null) ? ((th || 0) + (pr || 0)) : Number(m.obtained);
    const pct = full > 0 ? (obt / full) * 100 : 0;
    const subFail = obt < pass;
    if (subFail) failed = true;
    const g = subFail ? { gp: 0.0, grade: 'NG' } : subjectGradePoint(pct);
    totalFull += full;
    totalObt += obt;
    gpSum += g.gp;
    return { ...m, computedObt: obt, subPct: Number(pct.toFixed(1)), gp: g.gp, grade: g.grade, subFail };
  });
  const pct = totalFull > 0 ? Number(((totalObt / totalFull) * 100).toFixed(1)) : 0;
  const gpa = failed ? Number((gpSum / rows.length).toFixed(2)) : Number((gpSum / rows.length).toFixed(2));
  const overall = failed ? { grade: 'NG' } : subjectGradePoint(pct);
  const division = failed ? 'Fail / NG' : pct >= 80 ? 'Distinction' : pct >= 60 ? 'First Division' : pct >= 45 ? 'Second Division' : 'Third Division';
  return {
    totalFull,
    totalObt,
    pct,
    gpa: failed ? 0.0 : gpa,
    grade: overall.grade,
    division,
    status: failed ? 'FAIL' : 'PASS',
    rows,
  };
}

function getAllSubjectsMerged() {
  ensureModState();
  const base = typeof getSubjects === 'function' ? getSubjects() : [];
  const custom = state.customSubjects.filter(s => !s.archived).map(s => ({
    code: s.code,
    name: s.name,
    full: (Number(s.theoryFull) || 0) + (Number(s.practicalFull) || 0) || Number(s.full) || 100,
    pass: Number(s.pass) || 35,
    theoryFull: Number(s.theoryFull) || 0,
    practicalFull: Number(s.practicalFull) || 0,
    custom: true,
    cls: s.cls || 'ALL',
  }));
  return [...base, ...custom];
}

function saveStudentTermHistory(st, term, sum) {
  if (!st || !sum) return;
  if (!Array.isArray(st.examHistory)) st.examHistory = [];
  const key = `${term}|${state.institution.academicYear || ''}`;
  const rec = {
    key,
    term,
    academicYear: state.institution.academicYear || '',
    date: getTodayAd(),
    bsDate: getTodayBs(),
    totalFull: sum.totalFull,
    totalObt: sum.totalObt,
    pct: sum.pct,
    gpa: sum.gpa,
    grade: sum.grade,
    division: sum.division,
    status: sum.status,
    marks: (st.marks || []).map(m => ({ ...m })),
  };
  const idx = st.examHistory.findIndex(h => h.key === key);
  if (idx >= 0) st.examHistory[idx] = rec;
  else st.examHistory.unshift(rec);
}

function toggleExamPublish(term) {
  ensureModState();
  state.examPublished[term] = !state.examPublished[term];
  logAudit('PUBLISH_RESULT', 'results', `${term}: ${state.examPublished[term] ? 'Published' : 'Unpublished'}`);
  autoSaveState();
  render();
  showToast(`${term} ${state.examPublished[term] ? 'Published ✓' : 'Set to Draft'}`);
}

// ==================== 5. SCHOOL PROFILE & PRINTABLE LETTERHEAD ====================
function readSchoolLogo(input) {
  const f = input.files && input.files[0];
  if (!f) return;
  const r = new FileReader();
  r.onload = () => {
    state.institution.logo = r.result;
    logAudit('UPDATE_LOGO', 'setup', 'School logo updated');
    autoSaveState();
    render();
    showToast(modText('School logo updated ✓', 'विद्यालयको लोगो अपडेट भयो ✓'));
  };
  r.readAsDataURL(f);
}

function removeSchoolLogo() {
  state.institution.logo = '';
  logAudit('REMOVE_LOGO', 'setup', 'School logo removed');
  autoSaveState();
  render();
}

function saveSchoolProfile(e) {
  if (e) e.preventDefault();
  const v = (id) => (document.getElementById(id)?.value || '').trim();
  state.institution.name = v('sp-name') || state.institution.name;
  state.institution.address = v('sp-address') || state.institution.address;
  state.institution.phone = v('sp-phone') || state.institution.phone;
  state.institution.email = v('sp-email');
  state.institution.website = v('sp-website');
  state.institution.regNo = v('sp-reg');
  state.institution.panNo = v('sp-pan');
  state.institution.schoolCategory = v('sp-category') || 'private';
  state.institution.schoolLevel = v('sp-level') || 'ECD – Class 12';
  state.institution.academicYear = v('sp-year') || state.institution.academicYear;
  state.institution.principal = v('sp-principal') || state.institution.principal;
  state.institution.manager = v('sp-manager');
  state.institution.tagline = v('sp-tagline');
  logAudit('UPDATE_PROFILE', 'setup', `Updated school profile: ${state.institution.name}`);
  autoSaveState();
  render();
  showToast(modText('School profile saved ✓', 'विद्यालयको विवरण सेभ भयो ✓'));
}

function buildLetterheadHeaderHtml(subtitle = '') {
  const inst = state.institution || {};
  const logoHtml = inst.logo
    ? `<img src="${inst.logo}" alt="Logo" class="h-16 w-16 rounded-full object-contain border border-blue-200 bg-white p-0.5" />`
    : `<img src="./my-ems-logo.png" alt="MY EMS" class="h-16 w-16 rounded-full object-contain border border-blue-200 bg-white p-0.5" />`;
  const metaParts = [];
  if (inst.regNo) metaParts.push(`Reg No: ${modEsc(inst.regNo)}`);
  if (inst.panNo) metaParts.push(`PAN: ${modEsc(inst.panNo)}`);
  if (inst.schoolLevel) metaParts.push(`Level: ${modEsc(inst.schoolLevel)}`);
  return `
    <div class="border-b-2 border-pink-600 pb-3 mb-4 flex items-center justify-between gap-4">
      ${logoHtml}
      <div class="flex-1 text-center">
        <div class="text-xl font-extrabold text-slate-900 tracking-wide">${modEsc(inst.name || 'School Name')}</div>
        ${inst.tagline ? `<div class="text-[11px] italic text-slate-600">${modEsc(inst.tagline)}</div>` : ''}
        <div class="text-xs text-slate-700">${modEsc(inst.address || '')}${inst.phone ? ` • Tel: ${modEsc(inst.phone)}` : ''}${inst.email ? ` • ${modEsc(inst.email)}` : ''}</div>
        ${metaParts.length ? `<div class="text-[10px] font-semibold text-slate-500 mt-0.5">${metaParts.join(' | ')}</div>` : ''}
        ${subtitle ? `<div class="mt-1.5 inline-block rounded-full bg-pink-600 px-3 py-0.5 text-[10px] font-extrabold uppercase tracking-widest text-white">${modEsc(subtitle)}</div>` : ''}
      </div>
      <div class="w-14 text-end text-[10px] font-mono text-slate-500">
        <div>${modEsc(inst.academicYear || '')}</div>
        <div>${modEsc(getTodayBs() || '')}</div>
      </div>
    </div>
  `;
}

function openLetterheadPrint() {
  const inst = state.institution || {};
  const html = `
    <div class="mx-auto max-w-3xl rounded-2xl border border-slate-300 bg-white p-8 shadow min-h-[240mm] flex flex-col justify-between text-slate-900">
      <div>
        ${buildLetterheadHeaderHtml()}
        <div class="flex justify-between text-xs font-semibold mb-10">
          <span>Ref No: ___________________</span>
          <span>Date: <b>${modEsc(formatDualDate(getTodayAd()))}</b></span>
        </div>
        <div class="space-y-4 text-sm leading-7 text-slate-500 min-h-[140mm]">
          <p>To,</p>
          <p>_____________________________<br/>_____________________________</p>
          <p><b>Subject:</b> ____________________________________________</p>
        </div>
      </div>
      <div class="border-t border-slate-300 pt-3 flex justify-between items-end text-[11px] text-slate-700">
        <div>${inst.website ? modEsc(inst.website) : modEsc(inst.email || '')}</div>
        <div class="text-center">_____________________<br/><b>${modEsc(inst.principal || 'Principal')}</b><br/>${modEsc(inst.manager ? `Manager: ${inst.manager}` : 'Official Stamp')}</div>
      </div>
    </div>
  `;
  openPrintModal(modText('School Letterhead', 'विद्यालय लेटरहेड'), html, 'A4');
}

function renderSchoolProfileFormHtml() {
  const inst = state.institution || {};
  const cats = [
    ['private', modText('Private', 'निजी')],
    ['government', modText('Government', 'सरकारी')],
    ['institutional', modText('Institutional', 'संस्थागत')],
    ['madrasa', modText('Madrasa', 'मदरसा')],
  ];
  return `
    <div class="glass-strong rounded-2xl p-5 space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h2 class="text-lg font-extrabold text-pink-950">🏫 ${modText('School Profile & Printable Letterhead', 'विद्यालयको विवरण र प्रिन्ट गर्न मिल्ने लेटरहेड')}</h2>
        <button type="button" onclick="openLetterheadPrint()" class="pink-btn rounded-xl px-4 py-2 text-xs font-bold">🖨️ ${modText('Print Letterhead', 'लेटरहेड प्रिन्ट')}</button>
      </div>
      <form onsubmit="saveSchoolProfile(event)" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
        <label class="block"><span class="font-bold">${modText('School Name', 'विद्यालयको नाम')} *</span>
          <input id="sp-name" required value="${escAttr(inst.name)}" class="glass-input mt-1 w-full rounded-xl px-3 py-2 font-bold" /></label>
        <label class="block"><span class="font-bold">${modText('Address', 'ठेगाना')}</span>
          <input id="sp-address" value="${escAttr(inst.address)}" class="glass-input mt-1 w-full rounded-xl px-3 py-2" /></label>
        <label class="block"><span class="font-bold">${modText('Phone Number', 'सम्पर्क नम्बर')}</span>
          <input id="sp-phone" value="${escAttr(inst.phone)}" class="glass-input mt-1 w-full rounded-xl px-3 py-2" /></label>
        <label class="block"><span class="font-bold">${modText('Email', 'इमेल')}</span>
          <input id="sp-email" type="email" value="${escAttr(inst.email || '')}" class="glass-input mt-1 w-full rounded-xl px-3 py-2" /></label>
        <label class="block"><span class="font-bold">${modText('Website', 'वेबसाइट')}</span>
          <input id="sp-website" value="${escAttr(inst.website || '')}" placeholder="https://" class="glass-input mt-1 w-full rounded-xl px-3 py-2" /></label>
        <label class="block"><span class="font-bold">${modText('Registration No', 'दर्ता नम्बर')}</span>
          <input id="sp-reg" value="${escAttr(inst.regNo || '')}" class="glass-input mt-1 w-full rounded-xl px-3 py-2 font-mono" /></label>
        <label class="block"><span class="font-bold">${modText('PAN Number', 'PAN नम्बर')}</span>
          <input id="sp-pan" value="${escAttr(inst.panNo || '')}" class="glass-input mt-1 w-full rounded-xl px-3 py-2 font-mono" /></label>
        <label class="block"><span class="font-bold">${modText('School Type', 'विद्यालयको प्रकार')}</span>
          <select id="sp-category" class="glass-input mt-1 w-full rounded-xl px-3 py-2 font-bold">
            ${cats.map(([v, l]) => `<option value="${v}" ${(inst.schoolCategory || inst.type) === v ? 'selected' : ''}>${l}</option>`).join('')}
          </select></label>
        <label class="block"><span class="font-bold">${modText('School Level', 'विद्यालयको तह')}</span>
          <input id="sp-level" value="${escAttr(inst.schoolLevel || 'ECD – Class 12')}" class="glass-input mt-1 w-full rounded-xl px-3 py-2" /></label>
        <label class="block"><span class="font-bold">${modText('Academic Year', 'शैक्षिक सत्र / वर्ष')}</span>
          <input id="sp-year" value="${escAttr(inst.academicYear || '2083/2084')}" class="glass-input mt-1 w-full rounded-xl px-3 py-2 font-mono font-bold" /></label>
        <label class="block"><span class="font-bold">${modText('Principal Name', 'प्रधानाध्यापक')}</span>
          <input id="sp-principal" value="${escAttr(inst.principal || '')}" class="glass-input mt-1 w-full rounded-xl px-3 py-2" /></label>
        <label class="block"><span class="font-bold">${modText('Manager / Coordinator', 'व्यवस्थापक')}</span>
          <input id="sp-manager" value="${escAttr(inst.manager || '')}" class="glass-input mt-1 w-full rounded-xl px-3 py-2" /></label>
        <label class="block sm:col-span-2"><span class="font-bold">${modText('Tagline / Motto', 'आदर्श वाक्य')}</span>
          <input id="sp-tagline" value="${escAttr(inst.tagline || '')}" class="glass-input mt-1 w-full rounded-xl px-3 py-2" /></label>
        <div class="flex items-end gap-2">
          <button type="submit" class="pink-btn w-full rounded-xl px-4 py-2 font-bold">✓ ${modText('Save School Profile', 'विवरण सेभ गर्नुहोस्')}</button>
        </div>
      </form>
      <div class="flex flex-wrap items-center gap-3 border-t border-pink-200 pt-3 text-xs">
        ${inst.logo ? `<img src="${inst.logo}" alt="Logo" class="h-14 w-14 rounded-xl object-contain border border-pink-200 bg-white p-1" />` : `<div class="h-14 w-14 rounded-xl border border-dashed border-pink-300 flex items-center justify-center text-pink-400">LOGO</div>`}
        <div class="space-y-1">
          <div class="font-bold">${modText('School Logo', 'विद्यालयको लोगो')}</div>
          <div class="flex flex-wrap items-center gap-2">
            <input type="file" accept="image/*" onchange="readSchoolLogo(this)" class="text-[11px]" />
            ${inst.logo ? `<button type="button" onclick="removeSchoolLogo()" class="rounded-lg border border-rose-300 bg-white px-2.5 py-1 font-bold text-rose-700">${modText('Remove', 'हटाउनुहोस्')}</button>` : ''}
          </div>
        </div>
      </div>
    </div>
  `;
}

// ==================== 6. ACADEMIC MANAGEMENT (Sections, Subjects, Routine, Homework, Calendar) ====================
function addSectionRecord(e) {
  e.preventDefault();
  ensureModState();
  const cls = document.getElementById('sec-class')?.value || getClasses()[0];
  const name = (document.getElementById('sec-name')?.value || '').trim().toUpperCase();
  const room = (document.getElementById('sec-room')?.value || '').trim();
  const teacher = (document.getElementById('sec-teacher')?.value || '').trim();
  if (!name) return;
  state.sections.unshift({ id: Date.now(), cls, name, room, teacher, archived: false });
  logAudit('CREATE', 'academic', `Section ${cls} - ${name} added`);
  autoSaveState();
  render();
  showToast(modText(`Section ${cls} (${name}) added ✓`, `सेक्सन ${cls} (${name}) थपियो ✓`));
}

function addCustomSubjectRecord(e) {
  e.preventDefault();
  ensureModState();
  const code = (document.getElementById('sub-code')?.value || '').trim().toUpperCase();
  const name = (document.getElementById('sub-name')?.value || '').trim();
  const cls = document.getElementById('sub-class')?.value || 'ALL';
  const theoryFull = Math.max(0, Number(document.getElementById('sub-th')?.value) || 0);
  const practicalFull = Math.max(0, Number(document.getElementById('sub-pr')?.value) || 0);
  const pass = Math.max(0, Number(document.getElementById('sub-pass')?.value) || 35);
  const teacher = (document.getElementById('sub-teacher')?.value || '').trim();
  const stream = document.getElementById('sub-stream')?.value || 'CDC';
  if (!code || !name) return;
  state.customSubjects.unshift({ id: Date.now(), code, name, cls, stream, theoryFull, practicalFull, full: theoryFull + practicalFull || 100, pass, teacher, archived: false });
  logAudit('CREATE', 'academic', `Subject ${code} - ${name} added`);
  autoSaveState();
  render();
  showToast(modText(`Subject saved: ${name} ✓`, `विषय सेभ भयो: ${name} ✓`));
}

function addRoutineRecord(e) {
  e.preventDefault();
  ensureModState();
  const day = document.getElementById('rt-day')?.value || 'Sunday';
  const period = (document.getElementById('rt-period')?.value || '').trim();
  const time = (document.getElementById('rt-time')?.value || '').trim();
  const cls = document.getElementById('rt-class')?.value || getClasses()[0];
  const section = (document.getElementById('rt-sec')?.value || 'A').trim();
  const subject = (document.getElementById('rt-sub')?.value || '').trim();
  const teacher = (document.getElementById('rt-teacher')?.value || '').trim();
  if (!period || !subject) return;
  state.routines.push({ id: Date.now(), day, period, time, cls, section, subject, teacher, archived: false });
  logAudit('CREATE', 'academic', `Routine ${day} P${period} ${cls}`);
  autoSaveState();
  render();
  showToast(modText('Routine period added ✓', 'रुटिन पिरियड थपियो ✓'));
}

function printRoutineReport() {
  ensureModState();
  const active = state.routines.filter(r => !r.archived);
  const html = `
    <div class="mx-auto max-w-4xl bg-white p-6 rounded-2xl text-slate-900">
      ${buildLetterheadHeaderHtml('WEEKLY CLASS ROUTINE / TIMETABLE')}
      <table class="w-full border-collapse border border-slate-300 text-xs">
        <thead class="bg-pink-50"><tr><th class="border border-slate-300 p-2">Day</th><th class="border border-slate-300 p-2">Period</th><th class="border border-slate-300 p-2">Time</th><th class="border border-slate-300 p-2">Class / Sec</th><th class="border border-slate-300 p-2">Subject</th><th class="border border-slate-300 p-2">Teacher</th></tr></thead>
        <tbody>${active.length ? active.map(r => `<tr><td class="border border-slate-300 p-2 font-bold">${modEsc(r.day)}</td><td class="border border-slate-300 p-2 text-center">${modEsc(r.period)}</td><td class="border border-slate-300 p-2">${modEsc(r.time)}</td><td class="border border-slate-300 p-2">${modEsc(r.cls)} - ${modEsc(r.section)}</td><td class="border border-slate-300 p-2 font-semibold">${modEsc(r.subject)}</td><td class="border border-slate-300 p-2">${modEsc(r.teacher || '-')}</td></tr>`).join('') : `<tr><td colspan="6" class="border border-slate-300 p-4 text-center text-slate-400">No routine records yet.</td></tr>`}</tbody>
      </table>
    </div>
  `;
  openPrintModal(modText('Weekly Routine', 'साप्ताहिक रुटिन'), html, 'A4-landscape');
}

function addHomeworkRecord(e) {
  e.preventDefault();
  ensureModState();
  const cls = document.getElementById('hw-class')?.value || getClasses()[0];
  const section = (document.getElementById('hw-sec')?.value || 'A').trim();
  const subject = (document.getElementById('hw-sub')?.value || '').trim();
  const title = (document.getElementById('hw-title')?.value || '').trim();
  const dueDate = document.getElementById('hw-due')?.value || getTodayAd();
  const desc = (document.getElementById('hw-desc')?.value || '').trim();
  if (!title) return;
  state.homeworks.unshift({ id: Date.now(), cls, section, subject, title, desc, assignedDate: getTodayAd(), dueDate, bsDueDate: adToBs(dueDate) || '', archived: false });
  logAudit('CREATE', 'academic', `Homework added: ${title} (${cls})`);
  autoSaveState();
  render();
  showToast(modText('Homework added ✓', 'गृहकार्य थपियो ✓'));
}

function addCalendarEventRecord(e) {
  e.preventDefault();
  ensureModState();
  const title = (document.getElementById('ev-title')?.value || '').trim();
  const type = document.getElementById('ev-type')?.value || 'Event';
  const startDate = document.getElementById('ev-start')?.value || getTodayAd();
  const endDate = document.getElementById('ev-end')?.value || startDate;
  const note = (document.getElementById('ev-note')?.value || '').trim();
  if (!title) return;
  state.calendarEvents.unshift({ id: Date.now(), title, type, startDate, endDate, bsStart: adToBs(startDate) || '', bsEnd: adToBs(endDate) || '', note, archived: false });
  logAudit('CREATE', 'academic', `Calendar event: ${title} (${type})`);
  autoSaveState();
  render();
  showToast(modText('Calendar event saved ✓', 'पात्रो कार्यक्रम सेभ भयो ✓'));
}

function archiveByCollection(colKey, id, modKey, label) {
  ensureModState();
  if (!confirm(modText(`Archive "${label}"?`, `"${label}" लाई अर्काइभ गर्ने हो?`))) return;
  const arr = state[colKey];
  if (!Array.isArray(arr)) return;
  const item = arr.find(x => x.id === id);
  if (!item) return;
  item.archived = true;
  item.archivedAt = new Date().toISOString();
  logAudit('ARCHIVE', modKey, `Archived: ${label}`);
  autoSaveState();
  render();
  showToast(modText(`Archived: ${label}`, `अर्काइभ भयो: ${label}`));
}

function renderAcademicTab() {
  ensureModState();
  const sub = getSubTab('academic', 'sections');
  const classes = getClasses();
  const teachers = state.teachers || [];
  const allSubs = getAllSubjectsMerged();
  const tabs = [
    ['sections', modText('Sections', 'सेक्सन')],
    ['subjects', modText('Subjects (CDC)', 'विषय (CDC)')],
    ['routine', modText('Weekly Routine', 'साप्ताहिक रुटिन')],
    ['homework', modText('Homework', 'गृहकार्य')],
    ['calendar', modText('Academic Calendar', 'शैक्षिक पात्रो')],
  ];
  const editOk = can('academic', 'edit');

  let content = '';
  if (sub === 'sections') {
    const active = state.sections.filter(x => !x.archived);
    content = `
      ${editOk ? `<form onsubmit="addSectionRecord(event)" class="glass-strong rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-5 gap-2.5 text-xs items-end">
        <label><span class="font-bold">${modText('Class', 'कक्षा')}</span><select id="sec-class" class="glass-input mt-1 w-full rounded-xl px-3 py-2">${classes.map(c => `<option value="${escAttr(c)}">${modEsc(c)}</option>`).join('')}</select></label>
        <label><span class="font-bold">${modText('Section (A/B/C)', 'सेक्सन')} *</span><input id="sec-name" required placeholder="A" class="glass-input mt-1 w-full rounded-xl px-3 py-2" /></label>
        <label><span class="font-bold">${modText('Room No', 'कोठा नं')}</span><input id="sec-room" placeholder="101" class="glass-input mt-1 w-full rounded-xl px-3 py-2" /></label>
        <label><span class="font-bold">${modText('Class Teacher', 'कक्षा शिक्षक')}</span><input id="sec-teacher" list="mod-teacher-list" placeholder="Teacher" class="glass-input mt-1 w-full rounded-xl px-3 py-2" /></label>
        <button type="submit" class="pink-btn rounded-xl py-2 font-bold">+ ${modText('Add Section', 'सेक्सन थप्नुहोस्')}</button>
      </form>` : ''}
      <div class="glass rounded-2xl p-4 overflow-x-auto text-xs">
        <table class="w-full text-start"><thead class="border-b border-pink-200"><tr><th class="py-2 text-start">Class</th><th class="py-2 text-start">Section</th><th class="py-2 text-start">Room</th><th class="py-2 text-start">Class Teacher</th><th class="py-2 text-start">Action</th></tr></thead>
        <tbody class="divide-y divide-pink-100">${!active.length ? `<tr><td colspan="5" class="py-6 text-center text-pink-900/60">${t('noData')}</td></tr>` : active.map(s => `<tr><td class="py-2 font-bold">${modEsc(s.cls)}</td><td class="py-2">${modEsc(s.name)}</td><td class="py-2">${modEsc(s.room || '-')}</td><td class="py-2">${modEsc(s.teacher || '-')}</td><td class="py-2">${editOk ? `<button type="button" onclick="archiveByCollection('sections',${s.id},'academic','${escAttr(s.cls + ' ' + s.name)}')" class="text-rose-700 font-bold">Archive</button>` : '-'}</td></tr>`).join('')}</tbody></table>
      </div>
    `;
  } else if (sub === 'subjects') {
    const active = state.customSubjects.filter(x => !x.archived);
    content = `
      ${editOk ? `<form onsubmit="addCustomSubjectRecord(event)" class="glass-strong rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-4 gap-2.5 text-xs items-end">
        <label><span class="font-bold">Code *</span><input id="sub-code" required placeholder="NEP-11" class="glass-input mt-1 w-full rounded-xl px-3 py-2 font-mono" /></label>
        <label><span class="font-bold">${modText('Subject Name', 'विषयको नाम')} *</span><input id="sub-name" required placeholder="Optional Math" class="glass-input mt-1 w-full rounded-xl px-3 py-2" /></label>
        <label><span class="font-bold">${modText('Class', 'कक्षा')}</span><select id="sub-class" class="glass-input mt-1 w-full rounded-xl px-3 py-2"><option value="ALL">All Classes</option>${classes.map(c => `<option value="${escAttr(c)}">${modEsc(c)}</option>`).join('')}</select></label>
        <label><span class="font-bold">Stream</span><select id="sub-stream" class="glass-input mt-1 w-full rounded-xl px-3 py-2"><option value="CDC">CDC Nepal</option><option value="Madrasa">Madrasa</option><option value="Optional">Optional</option></select></label>
        <label><span class="font-bold">Theory Full</span><input id="sub-th" type="number" min="0" value="75" class="glass-input mt-1 w-full rounded-xl px-3 py-2" /></label>
        <label><span class="font-bold">Practical Full</span><input id="sub-pr" type="number" min="0" value="25" class="glass-input mt-1 w-full rounded-xl px-3 py-2" /></label>
        <label><span class="font-bold">Pass Marks</span><input id="sub-pass" type="number" min="0" value="35" class="glass-input mt-1 w-full rounded-xl px-3 py-2" /></label>
        <label><span class="font-bold">Teacher</span><input id="sub-teacher" list="mod-teacher-list" class="glass-input mt-1 w-full rounded-xl px-3 py-2" /></label>
        <button type="submit" class="pink-btn sm:col-span-4 rounded-xl py-2 font-bold">+ ${modText('Add Custom Subject', 'नयाँ विषय थप्नुहोस्')}</button>
      </form>` : ''}
      <div class="glass rounded-2xl p-4 overflow-x-auto text-xs">
        <div class="font-bold mb-2">${modText('Active Subjects (Default + Custom)', 'सक्रिय विषयहरू')} (${allSubs.length})</div>
        <table class="w-full text-start"><thead class="border-b border-pink-200"><tr><th class="py-2 text-start">Code</th><th class="py-2 text-start">Name</th><th class="py-2 text-start">Class</th><th class="py-2 text-start">Th / Pr / Total</th><th class="py-2 text-start">Pass</th><th class="py-2 text-start">Action</th></tr></thead>
        <tbody class="divide-y divide-pink-100">${getSubjects().map(s => `<tr><td class="py-1.5 font-mono font-bold">${modEsc(s.code)}</td><td class="py-1.5">${modEsc(s.name)}</td><td class="py-1.5">Default</td><td class="py-1.5">${s.full}</td><td class="py-1.5">${s.pass}</td><td class="py-1.5 text-slate-400">Built-in</td></tr>`).join('')}${active.map(s => `<tr><td class="py-1.5 font-mono font-bold">${modEsc(s.code)}</td><td class="py-1.5 font-semibold">${modEsc(s.name)}</td><td class="py-1.5">${modEsc(s.cls)} (${modEsc(s.stream)})</td><td class="py-1.5">${s.theoryFull} / ${s.practicalFull} / <b>${s.full}</b></td><td class="py-1.5">${s.pass}</td><td class="py-1.5">${editOk ? `<button type="button" onclick="archiveByCollection('customSubjects',${s.id},'academic','${escAttr(s.name)}')" class="text-rose-700 font-bold">Archive</button>` : '-'}</td></tr>`).join('')}</tbody></table>
      </div>
    `;
  } else if (sub === 'routine') {
    const active = state.routines.filter(x => !x.archived);
    content = `
      ${editOk ? `<form onsubmit="addRoutineRecord(event)" class="glass-strong rounded-2xl p-4 grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs items-end">
        <label><span class="font-bold">Day</span><select id="rt-day" class="glass-input mt-1 w-full rounded-xl px-3 py-2">${ROUTINE_DAYS.map(d => `<option>${d}</option>`).join('')}</select></label>
        <label><span class="font-bold">Period *</span><input id="rt-period" required placeholder="1st" class="glass-input mt-1 w-full rounded-xl px-3 py-2" /></label>
        <label><span class="font-bold">Time</span><input id="rt-time" placeholder="10:00 - 10:45" class="glass-input mt-1 w-full rounded-xl px-3 py-2" /></label>
        <label><span class="font-bold">Class</span><select id="rt-class" class="glass-input mt-1 w-full rounded-xl px-3 py-2">${classes.map(c => `<option value="${escAttr(c)}">${modEsc(c)}</option>`).join('')}</select></label>
        <label><span class="font-bold">Section</span><input id="rt-sec" value="A" class="glass-input mt-1 w-full rounded-xl px-3 py-2" /></label>
        <label><span class="font-bold">Subject *</span><input id="rt-sub" required list="mod-subject-list" class="glass-input mt-1 w-full rounded-xl px-3 py-2" /></label>
        <label><span class="font-bold">Teacher</span><input id="rt-teacher" list="mod-teacher-list" class="glass-input mt-1 w-full rounded-xl px-3 py-2" /></label>
        <button type="submit" class="pink-btn rounded-xl py-2 font-bold">+ Add Period</button>
      </form>` : ''}
      <div class="glass rounded-2xl p-4 space-y-2 overflow-x-auto text-xs">
        <div class="flex justify-between items-center"><span class="font-bold">${modText('Weekly Routine', 'साप्ताहिक रुटिन')} (${active.length})</span><button type="button" onclick="printRoutineReport()" class="pink-btn rounded-xl px-3 py-1.5 font-bold">🖨️ A4 Print Routine</button></div>
        <table class="w-full text-start"><thead class="border-b border-pink-200"><tr><th class="py-2 text-start">Day</th><th class="py-2 text-start">Period</th><th class="py-2 text-start">Time</th><th class="py-2 text-start">Class / Sec</th><th class="py-2 text-start">Subject</th><th class="py-2 text-start">Teacher</th><th class="py-2 text-start">Action</th></tr></thead>
        <tbody class="divide-y divide-pink-100">${!active.length ? `<tr><td colspan="7" class="py-6 text-center text-pink-900/60">${t('noData')}</td></tr>` : active.map(r => `<tr><td class="py-2 font-bold">${modEsc(r.day)}</td><td class="py-2">${modEsc(r.period)}</td><td class="py-2">${modEsc(r.time)}</td><td class="py-2">${modEsc(r.cls)}-${modEsc(r.section)}</td><td class="py-2 font-semibold">${modEsc(r.subject)}</td><td class="py-2">${modEsc(r.teacher || '-')}</td><td class="py-2">${editOk ? `<button type="button" onclick="archiveByCollection('routines',${r.id},'academic','${escAttr(r.day + ' ' + r.period)}')" class="text-rose-700 font-bold">Archive</button>` : '-'}</td></tr>`).join('')}</tbody></table>
      </div>
    `;
  } else if (sub === 'homework') {
    const active = state.homeworks.filter(x => !x.archived);
    content = `
      ${editOk ? `<form onsubmit="addHomeworkRecord(event)" class="glass-strong rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-4 gap-2.5 text-xs items-end">
        <label><span class="font-bold">Class</span><select id="hw-class" class="glass-input mt-1 w-full rounded-xl px-3 py-2">${classes.map(c => `<option value="${escAttr(c)}">${modEsc(c)}</option>`).join('')}</select></label>
        <label><span class="font-bold">Section</span><input id="hw-sec" value="A" class="glass-input mt-1 w-full rounded-xl px-3 py-2" /></label>
        <label><span class="font-bold">Subject</span><input id="hw-sub" list="mod-subject-list" class="glass-input mt-1 w-full rounded-xl px-3 py-2" /></label>
        <label><span class="font-bold">Due Date (AD)</span><input id="hw-due" type="date" value="${getTodayAd()}" class="glass-input mt-1 w-full rounded-xl px-3 py-2" /></label>
        <label class="sm:col-span-2"><span class="font-bold">Title *</span><input id="hw-title" required placeholder="Chapter 3 Exercise" class="glass-input mt-1 w-full rounded-xl px-3 py-2" /></label>
        <label class="sm:col-span-2"><span class="font-bold">Instructions</span><input id="hw-desc" placeholder="Details..." class="glass-input mt-1 w-full rounded-xl px-3 py-2" /></label>
        <button type="submit" class="pink-btn sm:col-span-4 rounded-xl py-2 font-bold">+ ${modText('Assign Homework', 'गृहकार्य दिनुहोस्')}</button>
      </form>` : ''}
      <div class="glass rounded-2xl p-4 overflow-x-auto text-xs">
        <table class="w-full text-start"><thead class="border-b border-pink-200"><tr><th class="py-2 text-start">Class</th><th class="py-2 text-start">Subject</th><th class="py-2 text-start">Title</th><th class="py-2 text-start">Due Date (AD / BS)</th><th class="py-2 text-start">Action</th></tr></thead>
        <tbody class="divide-y divide-pink-100">${!active.length ? `<tr><td colspan="5" class="py-6 text-center text-pink-900/60">${t('noData')}</td></tr>` : active.map(h => `<tr><td class="py-2 font-bold">${modEsc(h.cls)}-${modEsc(h.section)}</td><td class="py-2">${modEsc(h.subject)}</td><td class="py-2"><b>${modEsc(h.title)}</b><div class="text-slate-500">${modEsc(h.desc)}</div></td><td class="py-2">${modEsc(formatDualDate(h.dueDate))}</td><td class="py-2">${editOk ? `<button type="button" onclick="archiveByCollection('homeworks',${h.id},'academic','${escAttr(h.title)}')" class="text-rose-700 font-bold">Archive</button>` : '-'}</td></tr>`).join('')}</tbody></table>
      </div>
    `;
  } else {
    const active = state.calendarEvents.filter(x => !x.archived);
    content = `
      ${editOk ? `<form onsubmit="addCalendarEventRecord(event)" class="glass-strong rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-5 gap-2.5 text-xs items-end">
        <label class="sm:col-span-2"><span class="font-bold">${modText('Event Title', 'कार्यक्रमको नाम')} *</span><input id="ev-title" required placeholder="First Terminal Exam" class="glass-input mt-1 w-full rounded-xl px-3 py-2" /></label>
        <label><span class="font-bold">Type</span><select id="ev-type" class="glass-input mt-1 w-full rounded-xl px-3 py-2"><option>Exam</option><option>Holiday</option><option>Event</option><option>Meeting</option></select></label>
        <label><span class="font-bold">Start Date</span><input id="ev-start" type="date" value="${getTodayAd()}" class="glass-input mt-1 w-full rounded-xl px-3 py-2" /></label>
        <label><span class="font-bold">End Date</span><input id="ev-end" type="date" value="${getTodayAd()}" class="glass-input mt-1 w-full rounded-xl px-3 py-2" /></label>
        <label class="sm:col-span-4"><span class="font-bold">Note</span><input id="ev-note" placeholder="Details..." class="glass-input mt-1 w-full rounded-xl px-3 py-2" /></label>
        <button type="submit" class="pink-btn rounded-xl py-2 font-bold">+ Add Event</button>
      </form>` : ''}
      <div class="glass rounded-2xl p-4 overflow-x-auto text-xs">
        <table class="w-full text-start"><thead class="border-b border-pink-200"><tr><th class="py-2 text-start">Type</th><th class="py-2 text-start">Title</th><th class="py-2 text-start">Start (AD / BS)</th><th class="py-2 text-start">End</th><th class="py-2 text-start">Action</th></tr></thead>
        <tbody class="divide-y divide-pink-100">${!active.length ? `<tr><td colspan="5" class="py-6 text-center text-pink-900/60">${t('noData')}</td></tr>` : active.map(ev => `<tr><td class="py-2 font-bold">${modEsc(ev.type)}</td><td class="py-2"><b>${modEsc(ev.title)}</b><div class="text-slate-500">${modEsc(ev.note)}</div></td><td class="py-2">${modEsc(formatDualDate(ev.startDate))}</td><td class="py-2">${modEsc(ev.endDate)}</td><td class="py-2">${editOk ? `<button type="button" onclick="archiveByCollection('calendarEvents',${ev.id},'academic','${escAttr(ev.title)}')" class="text-rose-700 font-bold">Archive</button>` : '-'}</td></tr>`).join('')}</tbody></table>
      </div>
    `;
  }

  return `
    <div class="space-y-4">
      <datalist id="mod-teacher-list">${teachers.map(tc => `<option value="${escAttr(tc.name)}"></option>`).join('')}</datalist>
      <datalist id="mod-subject-list">${allSubs.map(s => `<option value="${escAttr(s.name)}"></option>`).join('')}</datalist>
      <div class="glass-strong rounded-2xl p-3 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div class="font-extrabold text-pink-950 text-sm">📚 ${modText('Class, Academic, Routine & Calendar', 'कक्षा, शैक्षिक, रुटिन र पात्रो')}</div>
        <div class="flex flex-wrap gap-1.5">
          ${tabs.map(([k, l]) => `<button type="button" onclick="setSubTab('academic','${k}')" class="rounded-xl px-3 py-1.5 font-bold ${sub === k ? 'pink-btn' : 'border border-pink-200 bg-white/80'}">${l}</button>`).join('')}
        </div>
      </div>
      ${content}
    </div>
  `;
}

// ==================== 7. ATTENDANCE MANAGEMENT ====================
function setStudentAttendance(studentId, status) {
  ensureModState();
  const d = state.attDate || getTodayAd();
  if (!state.studentAttendance[d]) state.studentAttendance[d] = {};
  state.studentAttendance[d][studentId] = { status, bsDate: adToBs(d) || '', markedAt: new Date().toISOString() };
  autoSaveState();
  render();
}

function markAllStudentsPresent() {
  ensureModState();
  const d = state.attDate || getTodayAd();
  if (!state.studentAttendance[d]) state.studentAttendance[d] = {};
  const list = state.students.filter(s => state.attClass === 'ALL' || s.cls === state.attClass);
  for (const s of list) {
    state.studentAttendance[d][s.id] = { status: 'Present', bsDate: adToBs(d) || '', markedAt: new Date().toISOString() };
  }
  logAudit('ATTENDANCE_BULK', 'attendance', `Marked ${list.length} students Present on ${d}`);
  autoSaveState();
  render();
  showToast(modText(`Marked ${list.length} students Present ✓`, `${list.length} विद्यार्थी उपस्थित ✓`));
}

function setTeacherAttendance(teacherId, status) {
  ensureModState();
  const d = state.attDate || getTodayAd();
  if (!state.teacherAttendance[d]) state.teacherAttendance[d] = {};
  state.teacherAttendance[d][teacherId] = { status, bsDate: adToBs(d) || '', markedAt: new Date().toISOString() };
  autoSaveState();
  render();
}

function markAllTeachersPresent() {
  ensureModState();
  const d = state.attDate || getTodayAd();
  if (!state.teacherAttendance[d]) state.teacherAttendance[d] = {};
  for (const tc of state.teachers) {
    state.teacherAttendance[d][tc.id] = { status: 'Present', bsDate: adToBs(d) || '', markedAt: new Date().toISOString() };
  }
  logAudit('TEACHER_ATTENDANCE_BULK', 'attendance', `Marked ${state.teachers.length} teachers Present on ${d}`);
  autoSaveState();
  render();
  showToast(modText('All teachers marked Present ✓', 'सबै शिक्षक उपस्थित ✓'));
}

function getAttendanceSummaryForMonth(monthPrefix, isTeacher = false) {
  ensureModState();
  const store = isTeacher ? state.teacherAttendance : state.studentAttendance;
  const people = isTeacher ? state.teachers : state.students;
  const days = Object.keys(store).filter(d => d.startsWith(monthPrefix));
  return people.map(p => {
    let P = 0, A = 0, L = 0, Lv = 0;
    for (const d of days) {
      const st = store[d]?.[p.id]?.status;
      if (st === 'Present') P++;
      else if (st === 'Absent') A++;
      else if (st === 'Late') L++;
      else if (st === 'Leave') Lv++;
    }
    const tot = P + A + L + Lv;
    const pct = tot > 0 ? Math.round(((P + L) / tot) * 100) : 0;
    return { id: p.id, idNo: p.idNo, name: p.name, group: isTeacher ? p.designation : p.cls, P, A, L, Lv, tot, pct };
  });
}

function printAttendanceReport(isTeacher = false) {
  const month = state.attMonth || getTodayAd().slice(0, 7);
  const rows = getAttendanceSummaryForMonth(month, isTeacher);
  const title = isTeacher ? `Teacher Monthly Attendance (${month})` : `Student Monthly Attendance (${month})`;
  const html = `
    <div class="mx-auto max-w-4xl bg-white p-6 rounded-2xl text-slate-900">
      ${buildLetterheadHeaderHtml(title)}
      <table class="w-full border-collapse border border-slate-300 text-xs">
        <thead class="bg-pink-50"><tr><th class="border border-slate-300 p-2">ID</th><th class="border border-slate-300 p-2 text-start">Name</th><th class="border border-slate-300 p-2">${isTeacher ? 'Role' : 'Class'}</th><th class="border border-slate-300 p-2">Present</th><th class="border border-slate-300 p-2">Absent</th><th class="border border-slate-300 p-2">Late</th><th class="border border-slate-300 p-2">Leave</th><th class="border border-slate-300 p-2">%</th></tr></thead>
        <tbody>${rows.length ? rows.map(r => `<tr><td class="border border-slate-300 p-2 font-mono">${modEsc(r.idNo)}</td><td class="border border-slate-300 p-2 font-semibold">${modEsc(r.name)}</td><td class="border border-slate-300 p-2 text-center">${modEsc(r.group)}</td><td class="border border-slate-300 p-2 text-center text-emerald-700 font-bold">${r.P}</td><td class="border border-slate-300 p-2 text-center text-rose-700 font-bold">${r.A}</td><td class="border border-slate-300 p-2 text-center">${r.L}</td><td class="border border-slate-300 p-2 text-center">${r.Lv}</td><td class="border border-slate-300 p-2 text-center font-bold">${r.pct}%</td></tr>`).join('') : `<tr><td colspan="8" class="border border-slate-300 p-4 text-center text-slate-400">No records.</td></tr>`}</tbody>
      </table>
    </div>
  `;
  openPrintModal(title, html, 'A4');
}

function renderAttendanceTab() {
  ensureModState();
  const sub = getSubTab('attendance', 'students');
  const d = state.attDate || getTodayAd();
  const editOk = can('attendance', 'edit');
  const statusList = [
    ['Present', 'P', 'bg-emerald-600 text-white border-emerald-700'],
    ['Absent', 'A', 'bg-rose-600 text-white border-rose-700'],
    ['Late', 'L', 'bg-amber-600 text-white border-amber-700'],
    ['Leave', 'Lv', 'bg-sky-600 text-white border-sky-700'],
  ];

  let content = '';
  if (sub === 'students') {
    const dayMap = state.studentAttendance[d] || {};
    const list = state.students.filter(s => state.attClass === 'ALL' || s.cls === state.attClass);
    content = `
      <div class="glass-strong rounded-2xl p-4 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div class="flex flex-wrap items-center gap-2">
          <input type="date" value="${d}" onchange="state.attDate=this.value;render()" class="glass-input rounded-xl px-3 py-1.5 font-bold" />
          <span class="rounded-lg bg-pink-50 border border-pink-200 px-2.5 py-1 font-bold text-pink-900">${modEsc(adToBs(d) || '')} BS</span>
          <select onchange="state.attClass=this.value;render()" class="glass-input rounded-xl px-3 py-1.5 font-bold">
            <option value="ALL" ${state.attClass === 'ALL' ? 'selected' : ''}>All Classes</option>
            ${getClasses().map(c => `<option value="${escAttr(c)}" ${state.attClass === c ? 'selected' : ''}>${modEsc(c)}</option>`).join('')}
          </select>
        </div>
        ${editOk && list.length ? `<button type="button" onclick="markAllStudentsPresent()" class="pink-btn rounded-xl px-4 py-1.5 font-bold">✓ ${modText('Mark All Present', 'सबै उपस्थित')}</button>` : ''}
      </div>
      <div class="glass rounded-2xl p-4 overflow-x-auto text-xs">
        <table class="w-full text-start"><thead class="border-b border-pink-200"><tr><th class="py-2 text-start">ID</th><th class="py-2 text-start">Name</th><th class="py-2 text-start">Class / Roll</th><th class="py-2 text-start">Status</th></tr></thead>
        <tbody class="divide-y divide-pink-100">${!list.length ? `<tr><td colspan="4" class="py-6 text-center text-pink-900/60">${t('noData')}</td></tr>` : list.map(s => {
          const cur = dayMap[s.id]?.status || '';
          return `<tr><td class="py-2 font-mono font-bold">${modEsc(s.idNo)}</td><td class="py-2 font-semibold">${modEsc(s.name)}</td><td class="py-2">${modEsc(s.cls)} (Roll ${modEsc(s.roll)})</td><td class="py-2"><div class="flex flex-wrap gap-1">${statusList.map(([val, short, activeCls]) => `<button type="button" ${editOk ? `onclick="setStudentAttendance(${s.id},'${val}')"` : 'disabled'} class="rounded-lg border px-2.5 py-1 font-bold ${cur === val ? activeCls : 'bg-white border-slate-300 text-slate-700'}">${val}</button>`).join('')}</div></td></tr>`;
        }).join('')}</tbody></table>
      </div>
    `;
  } else if (sub === 'teachers') {
    const dayMap = state.teacherAttendance[d] || {};
    content = `
      <div class="glass-strong rounded-2xl p-4 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div class="flex flex-wrap items-center gap-2">
          <input type="date" value="${d}" onchange="state.attDate=this.value;render()" class="glass-input rounded-xl px-3 py-1.5 font-bold" />
          <span class="rounded-lg bg-pink-50 border border-pink-200 px-2.5 py-1 font-bold text-pink-900">${modEsc(adToBs(d) || '')} BS</span>
        </div>
        ${editOk && state.teachers.length ? `<button type="button" onclick="markAllTeachersPresent()" class="pink-btn rounded-xl px-4 py-1.5 font-bold">✓ ${modText('Mark All Present', 'सबै उपस्थित')}</button>` : ''}
      </div>
      <div class="glass rounded-2xl p-4 overflow-x-auto text-xs">
        <table class="w-full text-start"><thead class="border-b border-pink-200"><tr><th class="py-2 text-start">ID</th><th class="py-2 text-start">Teacher</th><th class="py-2 text-start">Designation</th><th class="py-2 text-start">Status</th></tr></thead>
        <tbody class="divide-y divide-pink-100">${!state.teachers.length ? `<tr><td colspan="4" class="py-6 text-center text-pink-900/60">${t('noData')}</td></tr>` : state.teachers.map(tc => {
          const cur = dayMap[tc.id]?.status || '';
          return `<tr><td class="py-2 font-mono font-bold">${modEsc(tc.idNo)}</td><td class="py-2 font-semibold">${modEsc(tc.name)}</td><td class="py-2">${modEsc(tc.designation)}</td><td class="py-2"><div class="flex flex-wrap gap-1">${statusList.map(([val, short, activeCls]) => `<button type="button" ${editOk ? `onclick="setTeacherAttendance(${tc.id},'${val}')"` : 'disabled'} class="rounded-lg border px-2.5 py-1 font-bold ${cur === val ? activeCls : 'bg-white border-slate-300 text-slate-700'}">${val}</button>`).join('')}</div></td></tr>`;
        }).join('')}</tbody></table>
      </div>
    `;
  } else {
    const rows = getAttendanceSummaryForMonth(state.attMonth, false);
    content = `
      <div class="glass-strong rounded-2xl p-4 flex flex-wrap items-center justify-between gap-2 text-xs">
        <input type="month" value="${state.attMonth}" onchange="state.attMonth=this.value;render()" class="glass-input rounded-xl px-3 py-1.5 font-bold" />
        <div class="flex flex-wrap gap-2">
          <button type="button" onclick="printAttendanceReport(false)" class="pink-btn rounded-xl px-3 py-1.5 font-bold">🖨️ Student Report</button>
          <button type="button" onclick="printAttendanceReport(true)" class="rounded-xl border border-pink-300 bg-white px-3 py-1.5 font-bold">🖨️ Teacher Report</button>
        </div>
      </div>
      <div class="glass rounded-2xl p-4 overflow-x-auto text-xs">
        <table class="w-full text-start"><thead class="border-b border-pink-200"><tr><th class="py-2 text-start">ID</th><th class="py-2 text-start">Name</th><th class="py-2 text-start">Class</th><th class="py-2 text-center">Present</th><th class="py-2 text-center">Absent</th><th class="py-2 text-center">Late</th><th class="py-2 text-center">Leave</th><th class="py-2 text-center">%</th></tr></thead>
        <tbody class="divide-y divide-pink-100">${!rows.length ? `<tr><td colspan="8" class="py-6 text-center text-pink-900/60">${t('noData')}</td></tr>` : rows.map(r => `<tr><td class="py-2 font-mono font-bold">${modEsc(r.idNo)}</td><td class="py-2 font-semibold">${modEsc(r.name)}</td><td class="py-2">${modEsc(r.group)}</td><td class="py-2 text-center text-emerald-700 font-bold">${r.P}</td><td class="py-2 text-center text-rose-700 font-bold">${r.A}</td><td class="py-2 text-center">${r.L}</td><td class="py-2 text-center">${r.Lv}</td><td class="py-2 text-center font-bold">${r.pct}%</td></tr>`).join('')}</tbody></table>
      </div>
    `;
  }

  return `
    <div class="space-y-4">
      <div class="glass-strong rounded-2xl p-3 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div class="font-extrabold text-pink-950 text-sm">🗓️ ${modText('Student & Teacher Attendance', 'विद्यार्थी र शिक्षक हाजिरी')}</div>
        <div class="flex flex-wrap gap-1.5">
          <button type="button" onclick="setSubTab('attendance','students')" class="rounded-xl px-3 py-1.5 font-bold ${sub === 'students' ? 'pink-btn' : 'border border-pink-200 bg-white/80'}">${modText('Students', 'विद्यार्थी')}</button>
          <button type="button" onclick="setSubTab('attendance','teachers')" class="rounded-xl px-3 py-1.5 font-bold ${sub === 'teachers' ? 'pink-btn' : 'border border-pink-200 bg-white/80'}">${modText('Teachers', 'शिक्षक')}</button>
          <button type="button" onclick="setSubTab('attendance','summary')" class="rounded-xl px-3 py-1.5 font-bold ${sub === 'summary' ? 'pink-btn' : 'border border-pink-200 bg-white/80'}">${modText('Monthly Summary', 'मासिक सारांश')}</button>
        </div>
      </div>
      ${content}
    </div>
  `;
}

// ==================== 8. FEES, NEPAL PAYMENT MODES & ACCOUNTING ====================
function collectDetailedFee(e) {
  e.preventDefault();
  ensureModState();
  const sid = Number(document.getElementById('fee-st-id')?.value);
  const st = state.students.find(s => s.id === sid);
  if (!st) return showToast(modText('Please select a student.', 'कृपया विद्यार्थी छान्नुहोस्।'));
  const category = document.getElementById('fee-cat')?.value || 'Monthly';
  const amount = Math.max(0, Math.round(Number(document.getElementById('fee-amt')?.value) || 0));
  const discount = Math.max(0, Math.round(Number(document.getElementById('fee-disc')?.value) || 0));
  const scholarship = Math.max(0, Math.round(Number(document.getElementById('fee-schol')?.value) || 0));
  const mode = document.getElementById('fee-mode')?.value || 'Cash';
  const txnRef = (document.getElementById('fee-ref')?.value || '').trim();
  const date = document.getElementById('fee-date')?.value || getTodayAd();
  const paidBy = (document.getElementById('fee-by')?.value || st.guardian || 'Guardian').trim();
  if (amount <= 0 && discount <= 0 && scholarship <= 0) return showToast('Enter amount, discount or scholarship.');
  if (discount > 0) st.discount = (Number(st.discount) || 0) + discount;
  if (scholarship > 0) st.scholarship = (Number(st.scholarship) || 0) + scholarship;
  if (!Array.isArray(st.payments)) st.payments = [];
  if (amount > 0) {
    st.payments.unshift({
      date,
      bsDate: adToBs(date) || '',
      amount,
      category,
      mode,
      txnRef,
      discount,
      scholarship,
      receiptNo: `RCP-${String(Date.now()).slice(-6)}`,
      paidBy,
    });
  }
  logAudit('FEE_PAYMENT', 'fees', `${st.name} (${st.idNo}): ${fmtNpr(amount)} via ${mode} [${category}]`);
  autoSaveState();
  render();
  showToast(modText(`Payment saved: ${fmtNpr(amount)} (${mode}) ✓`, `शुल्क सेभ भयो: ${fmtNpr(amount)} (${mode}) ✓`));
  if (amount > 0) openFeeReceiptPrint(st.id);
}

function addExpenseRecord(e) {
  e.preventDefault();
  ensureModState();
  const category = document.getElementById('exp-cat')?.value || 'Other';
  const title = (document.getElementById('exp-title')?.value || '').trim();
  const amount = Math.max(0, Math.round(Number(document.getElementById('exp-amt')?.value) || 0));
  const mode = document.getElementById('exp-mode')?.value || 'Cash';
  const date = document.getElementById('exp-date')?.value || getTodayAd();
  const note = (document.getElementById('exp-note')?.value || '').trim();
  if (!title || amount <= 0) return;
  state.expenses.unshift({ id: Date.now(), category, title, amount, mode, date, bsDate: adToBs(date) || '', note, archived: false });
  logAudit('EXPENSE', 'fees', `${title}: ${fmtNpr(amount)} (${category})`);
  autoSaveState();
  render();
  showToast(modText(`Expense saved: ${fmtNpr(amount)} ✓`, `खर्च सेभ भयो: ${fmtNpr(amount)} ✓`));
}

function printDueFeeReport() {
  const dueRows = state.students.map(s => ({ s, f: getStudentFeeTotals(s) })).filter(x => x.f.due > 0);
  const totalDue = dueRows.reduce((a, x) => a + x.f.due, 0);
  const html = `
    <div class="mx-auto max-w-4xl bg-white p-6 rounded-2xl text-slate-900">
      ${buildLetterheadHeaderHtml('DUE FEE REPORT')}
      <table class="w-full border-collapse border border-slate-300 text-xs">
        <thead class="bg-pink-50"><tr><th class="border border-slate-300 p-2">ID</th><th class="border border-slate-300 p-2 text-start">Student</th><th class="border border-slate-300 p-2">Class</th><th class="border border-slate-300 p-2 text-end">Total</th><th class="border border-slate-300 p-2 text-end">Paid</th><th class="border border-slate-300 p-2 text-end">Due</th></tr></thead>
        <tbody>${dueRows.length ? dueRows.map(x => `<tr><td class="border border-slate-300 p-2 font-mono">${modEsc(x.s.idNo)}</td><td class="border border-slate-300 p-2 font-semibold">${modEsc(x.s.name)}</td><td class="border border-slate-300 p-2 text-center">${modEsc(x.s.cls)}</td><td class="border border-slate-300 p-2 text-end">${fmtNpr(x.f.totalFee)}</td><td class="border border-slate-300 p-2 text-end text-emerald-700">${fmtNpr(x.f.paid)}</td><td class="border border-slate-300 p-2 text-end text-rose-700 font-bold">${fmtNpr(x.f.due)}</td></tr>`).join('') : `<tr><td colspan="6" class="border border-slate-300 p-4 text-center text-slate-400">No due balances.</td></tr>`}</tbody>
        <tfoot><tr class="bg-rose-50 font-extrabold"><td colspan="5" class="border border-slate-300 p-2 text-end">Total Due</td><td class="border border-slate-300 p-2 text-end text-rose-800">${fmtNpr(totalDue)}</td></tr></tfoot>
      </table>
    </div>
  `;
  openPrintModal(modText('Due Fee Report', 'बाँकी शुल्क रिपोर्ट'), html, 'A4');
}

function getMonthlyAccounting(monthPrefix) {
  ensureModState();
  const m = monthPrefix || getTodayAd().slice(0, 7);
  let feeIncome = 0;
  for (const s of state.students) {
    for (const p of (s.payments || [])) {
      if ((p.date || '').startsWith(m)) feeIncome += Math.round(Number(p.amount) || 0);
    }
  }
  let salaryExpense = 0;
  for (const tc of state.teachers) {
    for (const p of (tc.payments || [])) {
      if ((p.date || '').startsWith(m)) salaryExpense += Math.round(Number(p.amount) || 0);
    }
  }
  const otherExpense = state.expenses.filter(e => !e.archived && (e.date || '').startsWith(m)).reduce((a, b) => a + (Number(b.amount) || 0), 0);
  return { month: m, feeIncome, salaryExpense, otherExpense, totalExpense: salaryExpense + otherExpense, net: feeIncome - (salaryExpense + otherExpense) };
}

function renderFeesTab() {
  ensureModState();
  const sub = getSubTab('fees', 'collect');
  const editOk = can('fees', 'edit');
  const acc = getMonthlyAccounting(getTodayAd().slice(0, 7));
  const dueRows = state.students.map(s => ({ s, f: getStudentFeeTotals(s) })).filter(x => x.f.due > 0);
  const activeExp = state.expenses.filter(x => !x.archived);
  const allPayments = [];
  for (const s of state.students) {
    for (const p of (s.payments || [])) allPayments.push({ student: s, p });
  }
  allPayments.sort((a, b) => String(b.p.date || '').localeCompare(String(a.p.date || '')));

  let content = '';
  if (sub === 'collect') {
    content = `
      ${editOk ? `<form onsubmit="collectDetailedFee(event)" class="glass-strong rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 text-xs items-end">
        <label class="sm:col-span-2"><span class="font-bold">${modText('Student', 'विद्यार्थी')} *</span><select id="fee-st-id" required class="glass-input mt-1 w-full rounded-xl px-3 py-2 font-bold">${!state.students.length ? `<option value="">No students yet</option>` : state.students.map(s => `<option value="${s.id}">${modEsc(s.idNo)} — ${modEsc(s.name)} (${modEsc(s.cls)}) [Due: ${fmtNpr(getStudentFeeTotals(s).due)}]</option>`).join('')}</select></label>
        <label><span class="font-bold">${modText('Fee Category', 'शुल्क प्रकार')}</span><select id="fee-cat" class="glass-input mt-1 w-full rounded-xl px-3 py-2">${FEE_CATEGORIES.map(c => `<option>${c}</option>`).join('')}</select></label>
        <label><span class="font-bold">${modText('Payment Mode', 'भुक्तानी माध्यम')}</span><select id="fee-mode" class="glass-input mt-1 w-full rounded-xl px-3 py-2 font-bold">${PAYMENT_MODES.map(m => `<option>${m}</option>`).join('')}</select></label>
        <label><span class="font-bold">${modText('Amount (NPR)', 'रकम')} *</span><input id="fee-amt" type="number" min="0" value="0" class="glass-input mt-1 w-full rounded-xl px-3 py-2 font-bold" /></label>
        <label><span class="font-bold">${modText('Discount', 'छुट')}</span><input id="fee-disc" type="number" min="0" value="0" class="glass-input mt-1 w-full rounded-xl px-3 py-2" /></label>
        <label><span class="font-bold">${modText('Scholarship', 'छात्रवृत्ति')}</span><input id="fee-schol" type="number" min="0" value="0" class="glass-input mt-1 w-full rounded-xl px-3 py-2" /></label>
        <label><span class="font-bold">Date (AD)</span><input id="fee-date" type="date" value="${getTodayAd()}" class="glass-input mt-1 w-full rounded-xl px-3 py-2" /></label>
        <label><span class="font-bold">Txn Ref / ID (eSewa/Khalti/Bank)</span><input id="fee-ref" placeholder="Optional" class="glass-input mt-1 w-full rounded-xl px-3 py-2 font-mono" /></label>
        <label><span class="font-bold">Paid By</span><input id="fee-by" placeholder="Guardian" class="glass-input mt-1 w-full rounded-xl px-3 py-2" /></label>
        <button type="submit" class="pink-btn sm:col-span-2 rounded-xl py-2.5 font-bold">✓ ${modText('Save Payment & Print Receipt', 'भुक्तानी सेभ र रसिद प्रिन्ट')}</button>
      </form>` : ''}
      <div class="glass rounded-2xl p-4 overflow-x-auto text-xs">
        <div class="font-bold mb-2">${modText('Recent Payment History', 'भुक्तानी इतिहास')} (${allPayments.length})</div>
        <table class="w-full text-start"><thead class="border-b border-pink-200"><tr><th class="py-2 text-start">Receipt</th><th class="py-2 text-start">Date (AD/BS)</th><th class="py-2 text-start">Student</th><th class="py-2 text-start">Category</th><th class="py-2 text-start">Mode</th><th class="py-2 text-end">Amount</th><th class="py-2 text-start">Print</th></tr></thead>
        <tbody class="divide-y divide-pink-100">${!allPayments.length ? `<tr><td colspan="7" class="py-6 text-center text-pink-900/60">${t('noData')}</td></tr>` : allPayments.slice(0, 50).map(x => `<tr><td class="py-2 font-mono">${modEsc(x.p.receiptNo)}</td><td class="py-2">${modEsc(x.p.date)} <span class="text-slate-500">(${modEsc(x.p.bsDate || adToBs(x.p.date) || '')})</span></td><td class="py-2 font-semibold">${modEsc(x.student.name)}</td><td class="py-2">${modEsc(x.p.category || 'Tuition')}</td><td class="py-2 font-bold">${modEsc(x.p.mode || 'Cash')}${x.p.txnRef ? ` <span class="text-[10px] font-mono">(${modEsc(x.p.txnRef)})</span>` : ''}</td><td class="py-2 text-end font-bold text-emerald-700">${fmtNpr(x.p.amount)}</td><td class="py-2"><button type="button" onclick="openFeeReceiptPrint(${x.student.id})" class="pink-btn rounded-lg px-2 py-1 font-bold">🧾</button></td></tr>`).join('')}</tbody></table>
      </div>
    `;
  } else if (sub === 'expenses') {
    content = `
      ${editOk ? `<form onsubmit="addExpenseRecord(event)" class="glass-strong rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-5 gap-2.5 text-xs items-end">
        <label><span class="font-bold">Category</span><select id="exp-cat" class="glass-input mt-1 w-full rounded-xl px-3 py-2">${EXPENSE_CATEGORIES.map(c => `<option>${c}</option>`).join('')}</select></label>
        <label class="sm:col-span-2"><span class="font-bold">Expense Title *</span><input id="exp-title" required placeholder="Electricity Bill" class="glass-input mt-1 w-full rounded-xl px-3 py-2" /></label>
        <label><span class="font-bold">Amount (NPR) *</span><input id="exp-amt" type="number" min="1" required class="glass-input mt-1 w-full rounded-xl px-3 py-2 font-bold" /></label>
        <label><span class="font-bold">Mode</span><select id="exp-mode" class="glass-input mt-1 w-full rounded-xl px-3 py-2">${PAYMENT_MODES.map(m => `<option>${m}</option>`).join('')}</select></label>
        <label><span class="font-bold">Date</span><input id="exp-date" type="date" value="${getTodayAd()}" class="glass-input mt-1 w-full rounded-xl px-3 py-2" /></label>
        <label class="sm:col-span-3"><span class="font-bold">Note</span><input id="exp-note" placeholder="Bill no / details" class="glass-input mt-1 w-full rounded-xl px-3 py-2" /></label>
        <button type="submit" class="pink-btn rounded-xl py-2 font-bold">+ Add Expense</button>
      </form>` : ''}
      <div class="glass rounded-2xl p-4 overflow-x-auto text-xs">
        <table class="w-full text-start"><thead class="border-b border-pink-200"><tr><th class="py-2 text-start">Date (AD/BS)</th><th class="py-2 text-start">Category</th><th class="py-2 text-start">Title</th><th class="py-2 text-start">Mode</th><th class="py-2 text-end">Amount</th><th class="py-2 text-start">Action</th></tr></thead>
        <tbody class="divide-y divide-pink-100">${!activeExp.length ? `<tr><td colspan="6" class="py-6 text-center text-pink-900/60">${t('noData')}</td></tr>` : activeExp.map(ex => `<tr><td class="py-2">${modEsc(ex.date)} (${modEsc(ex.bsDate || '')})</td><td class="py-2">${modEsc(ex.category)}</td><td class="py-2 font-semibold">${modEsc(ex.title)}<div class="text-slate-500">${modEsc(ex.note)}</div></td><td class="py-2">${modEsc(ex.mode)}</td><td class="py-2 text-end font-bold text-rose-700">${fmtNpr(ex.amount)}</td><td class="py-2">${editOk ? `<button type="button" onclick="archiveByCollection('expenses',${ex.id},'fees','${escAttr(ex.title)}')" class="text-rose-700 font-bold">Archive</button>` : '-'}</td></tr>`).join('')}</tbody></table>
      </div>
    `;
  } else {
    content = `
      <div class="glass-strong rounded-2xl p-4 flex flex-wrap justify-between items-center gap-2 text-xs">
        <div class="font-bold">${modText('Students with Due Fees', 'बाँकी शुल्क भएका विद्यार्थी')} (${dueRows.length})</div>
        <button type="button" onclick="printDueFeeReport()" class="pink-btn rounded-xl px-4 py-1.5 font-bold">🖨️ A4 Due Fee Report</button>
      </div>
      <div class="glass rounded-2xl p-4 overflow-x-auto text-xs">
        <table class="w-full text-start"><thead class="border-b border-pink-200"><tr><th class="py-2 text-start">ID</th><th class="py-2 text-start">Name</th><th class="py-2 text-start">Class</th><th class="py-2 text-end">Total</th><th class="py-2 text-end">Paid</th><th class="py-2 text-end">Due</th><th class="py-2 text-start">Receipt</th></tr></thead>
        <tbody class="divide-y divide-pink-100">${!dueRows.length ? `<tr><td colspan="7" class="py-6 text-center text-emerald-700 font-bold">No due balances.</td></tr>` : dueRows.map(x => `<tr><td class="py-2 font-mono font-bold">${modEsc(x.s.idNo)}</td><td class="py-2 font-semibold">${modEsc(x.s.name)}</td><td class="py-2">${modEsc(x.s.cls)}</td><td class="py-2 text-end">${fmtNpr(x.f.totalFee)}</td><td class="py-2 text-end text-emerald-700">${fmtNpr(x.f.paid)}</td><td class="py-2 text-end text-rose-700 font-bold">${fmtNpr(x.f.due)}</td><td class="py-2"><button type="button" onclick="openFeeReceiptPrint(${x.s.id})" class="pink-btn rounded-lg px-2 py-1 font-bold">🧾</button></td></tr>`).join('')}</tbody></table>
      </div>
    `;
  }

  return `
    <div class="space-y-4">
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
        <div class="glass rounded-2xl p-3"><div class="text-emerald-700">This Month Income</div><div class="text-lg font-extrabold text-emerald-800">${fmtNpr(acc.feeIncome)}</div></div>
        <div class="glass rounded-2xl p-3"><div class="text-rose-700">This Month Salaries</div><div class="text-lg font-extrabold text-rose-800">${fmtNpr(acc.salaryExpense)}</div></div>
        <div class="glass rounded-2xl p-3"><div class="text-rose-700">Other Expenses</div><div class="text-lg font-extrabold text-rose-800">${fmtNpr(acc.otherExpense)}</div></div>
        <div class="glass rounded-2xl p-3"><div class="text-pink-900/70">Net Balance</div><div class="text-lg font-extrabold ${acc.net >= 0 ? 'text-emerald-800' : 'text-rose-800'}">${fmtNpr(acc.net)}</div></div>
      </div>
      <div class="glass-strong rounded-2xl p-3 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div class="font-extrabold text-pink-950 text-sm">💰 ${modText('Fee Management & Accounting', 'शुल्क व्यवस्थापन र लेखा')}</div>
        <div class="flex flex-wrap gap-1.5">
          <button type="button" onclick="setSubTab('fees','collect')" class="rounded-xl px-3 py-1.5 font-bold ${sub === 'collect' ? 'pink-btn' : 'border border-pink-200 bg-white/80'}">${modText('Collect Fee', 'शुल्क उठाउने')}</button>
          <button type="button" onclick="setSubTab('fees','expenses')" class="rounded-xl px-3 py-1.5 font-bold ${sub === 'expenses' ? 'pink-btn' : 'border border-pink-200 bg-white/80'}">${modText('Expenses', 'खर्च')}</button>
          <button type="button" onclick="setSubTab('fees','due')" class="rounded-xl px-3 py-1.5 font-bold ${sub === 'due' ? 'pink-btn' : 'border border-pink-200 bg-white/80'}">${modText('Due Report', 'बाँकी रिपोर्ट')}</button>
        </div>
      </div>
      ${content}
    </div>
  `;
}

// ==================== 9. LIBRARY MANAGEMENT ====================
function addBookRecord(e) {
  e.preventDefault();
  ensureModState();
  const bookNo = (document.getElementById('bk-no')?.value || '').trim();
  const title = (document.getElementById('bk-title')?.value || '').trim();
  const author = (document.getElementById('bk-author')?.value || '').trim();
  const category = (document.getElementById('bk-cat')?.value || 'General').trim();
  const totalCopies = Math.max(1, Number(document.getElementById('bk-copies')?.value) || 1);
  if (!title) return;
  state.books.unshift({ id: Date.now(), bookNo: bookNo || `BK-${String(state.books.length + 1).padStart(3, '0')}`, title, author, category, totalCopies, availableCopies: totalCopies, archived: false });
  logAudit('CREATE', 'library', `Book added: ${title} (${totalCopies} copies)`);
  autoSaveState();
  render();
  showToast(modText(`Book saved: ${title} ✓`, `किताब सेभ भयो: ${title} ✓`));
}

function issueBookRecord(e) {
  e.preventDefault();
  ensureModState();
  const bookId = Number(document.getElementById('is-book')?.value);
  const studentId = Number(document.getElementById('is-student')?.value);
  const dueDate = document.getElementById('is-due')?.value || getTodayAd();
  const bk = state.books.find(b => b.id === bookId && !b.archived);
  const st = state.students.find(s => s.id === studentId);
  if (!bk || !st) return showToast('Select both book and student.');
  if (bk.availableCopies <= 0) return showToast('No available copies left for this book.');
  bk.availableCopies -= 1;
  state.bookIssues.unshift({
    id: Date.now(),
    bookId: bk.id,
    bookTitle: bk.title,
    bookNo: bk.bookNo,
    studentId: st.id,
    studentName: st.name,
    studentIdNo: st.idNo,
    issueDate: getTodayAd(),
    bsIssueDate: getTodayBs(),
    dueDate,
    bsDueDate: adToBs(dueDate) || '',
    returnDate: '',
    fine: 0,
    status: 'Issued',
  });
  logAudit('BOOK_ISSUE', 'library', `${bk.title} issued to ${st.name}`);
  autoSaveState();
  render();
  showToast(modText(`Issued "${bk.title}" to ${st.name} ✓`, `किताब जारी भयो ✓`));
}

function returnBookRecord(issueId) {
  ensureModState();
  const rec = state.bookIssues.find(x => x.id === issueId && x.status === 'Issued');
  if (!rec) return;
  const bk = state.books.find(b => b.id === rec.bookId);
  if (bk) bk.availableCopies = Math.min(bk.totalCopies, bk.availableCopies + 1);
  const today = getTodayAd();
  const lateDays = Math.max(0, Math.round((new Date(today) - new Date(rec.dueDate)) / BS_MS_DAY));
  const fine = lateDays * (Number(state.finePerDay) || 5);
  rec.returnDate = today;
  rec.fine = fine;
  rec.status = 'Returned';
  logAudit('BOOK_RETURN', 'library', `${rec.bookTitle} returned by ${rec.studentName} (Fine: ${fmtNpr(fine)})`);
  autoSaveState();
  render();
  showToast(modText(`Returned ✓ Late fine: ${fmtNpr(fine)}`, `फिर्ता भयो ✓ जरिवाना: ${fmtNpr(fine)}`));
}

function printLibraryReport() {
  ensureModState();
  const books = state.books.filter(b => !b.archived);
  const html = `
    <div class="mx-auto max-w-4xl bg-white p-6 rounded-2xl text-slate-900">
      ${buildLetterheadHeaderHtml('LIBRARY AVAILABILITY REPORT')}
      <table class="w-full border-collapse border border-slate-300 text-xs">
        <thead class="bg-pink-50"><tr><th class="border border-slate-300 p-2">Book No</th><th class="border border-slate-300 p-2 text-start">Title</th><th class="border border-slate-300 p-2 text-start">Author</th><th class="border border-slate-300 p-2">Category</th><th class="border border-slate-300 p-2">Total</th><th class="border border-slate-300 p-2">Available</th></tr></thead>
        <tbody>${books.length ? books.map(b => `<tr><td class="border border-slate-300 p-2 font-mono">${modEsc(b.bookNo)}</td><td class="border border-slate-300 p-2 font-semibold">${modEsc(b.title)}</td><td class="border border-slate-300 p-2">${modEsc(b.author)}</td><td class="border border-slate-300 p-2 text-center">${modEsc(b.category)}</td><td class="border border-slate-300 p-2 text-center">${b.totalCopies}</td><td class="border border-slate-300 p-2 text-center font-bold">${b.availableCopies}</td></tr>`).join('') : `<tr><td colspan="6" class="border border-slate-300 p-4 text-center text-slate-400">No books registered yet.</td></tr>`}</tbody>
      </table>
    </div>
  `;
  openPrintModal(modText('Library Report', 'पुस्तकालय रिपोर्ट'), html, 'A4');
}

function renderLibraryTab() {
  ensureModState();
  const sub = getSubTab('library', 'books');
  const editOk = can('library', 'edit');
  const books = state.books.filter(b => !b.archived);
  const issues = state.bookIssues;

  let content = '';
  if (sub === 'books') {
    content = `
      ${editOk ? `<form onsubmit="addBookRecord(event)" class="glass-strong rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-5 gap-2.5 text-xs items-end">
        <label><span class="font-bold">Book No / ISBN</span><input id="bk-no" placeholder="BK-001" class="glass-input mt-1 w-full rounded-xl px-3 py-2 font-mono" /></label>
        <label class="sm:col-span-2"><span class="font-bold">Book Title *</span><input id="bk-title" required class="glass-input mt-1 w-full rounded-xl px-3 py-2" /></label>
        <label><span class="font-bold">Author</span><input id="bk-author" class="glass-input mt-1 w-full rounded-xl px-3 py-2" /></label>
        <label><span class="font-bold">Category</span><input id="bk-cat" value="Textbook" class="glass-input mt-1 w-full rounded-xl px-3 py-2" /></label>
        <label><span class="font-bold">Total Copies</span><input id="bk-copies" type="number" min="1" value="1" class="glass-input mt-1 w-full rounded-xl px-3 py-2 font-bold" /></label>
        <label><span class="font-bold">Fine / Late Day (NPR)</span><input type="number" min="0" value="${state.finePerDay}" onchange="state.finePerDay=Math.max(0,Number(this.value)||0);autoSaveState()" class="glass-input mt-1 w-full rounded-xl px-3 py-2" /></label>
        <button type="submit" class="pink-btn sm:col-span-2 rounded-xl py-2 font-bold">+ Add Book</button>
        <button type="button" onclick="printLibraryReport()" class="rounded-xl border border-pink-300 bg-white py-2 font-bold">🖨️ Report</button>
      </form>` : ''}
      <div class="glass rounded-2xl p-4 overflow-x-auto text-xs">
        <table class="w-full text-start"><thead class="border-b border-pink-200"><tr><th class="py-2 text-start">Book No</th><th class="py-2 text-start">Title</th><th class="py-2 text-start">Author</th><th class="py-2 text-start">Category</th><th class="py-2 text-center">Available / Total</th><th class="py-2 text-start">Action</th></tr></thead>
        <tbody class="divide-y divide-pink-100">${!books.length ? `<tr><td colspan="6" class="py-6 text-center text-pink-900/60">${t('noData')}</td></tr>` : books.map(b => `<tr><td class="py-2 font-mono font-bold">${modEsc(b.bookNo)}</td><td class="py-2 font-semibold">${modEsc(b.title)}</td><td class="py-2">${modEsc(b.author)}</td><td class="py-2">${modEsc(b.category)}</td><td class="py-2 text-center font-bold">${b.availableCopies} / ${b.totalCopies}</td><td class="py-2">${editOk ? `<button type="button" onclick="archiveByCollection('books',${b.id},'library','${escAttr(b.title)}')" class="text-rose-700 font-bold">Archive</button>` : '-'}</td></tr>`).join('')}</tbody></table>
      </div>
    `;
  } else {
    const availBooks = books.filter(b => b.availableCopies > 0);
    content = `
      ${editOk ? `<form onsubmit="issueBookRecord(event)" class="glass-strong rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-4 gap-2.5 text-xs items-end">
        <label><span class="font-bold">Book *</span><select id="is-book" required class="glass-input mt-1 w-full rounded-xl px-3 py-2">${!availBooks.length ? `<option value="">No available books</option>` : availBooks.map(b => `<option value="${b.id}">${modEsc(b.bookNo)} — ${modEsc(b.title)} (${b.availableCopies})</option>`).join('')}</select></label>
        <label><span class="font-bold">Student *</span><select id="is-student" required class="glass-input mt-1 w-full rounded-xl px-3 py-2">${!state.students.length ? `<option value="">No students yet</option>` : state.students.map(s => `<option value="${s.id}">${modEsc(s.idNo)} — ${modEsc(s.name)}</option>`).join('')}</select></label>
        <label><span class="font-bold">Due Date</span><input id="is-due" type="date" value="${new Date(Date.now() + 7 * BS_MS_DAY).toISOString().slice(0, 10)}" class="glass-input mt-1 w-full rounded-xl px-3 py-2" /></label>
        <button type="submit" class="pink-btn rounded-xl py-2 font-bold">Issue Book</button>
      </form>` : ''}
      <div class="glass rounded-2xl p-4 overflow-x-auto text-xs">
        <table class="w-full text-start"><thead class="border-b border-pink-200"><tr><th class="py-2 text-start">Book</th><th class="py-2 text-start">Student</th><th class="py-2 text-start">Issued</th><th class="py-2 text-start">Due</th><th class="py-2 text-start">Status / Fine</th><th class="py-2 text-start">Action</th></tr></thead>
        <tbody class="divide-y divide-pink-100">${!issues.length ? `<tr><td colspan="6" class="py-6 text-center text-pink-900/60">${t('noData')}</td></tr>` : issues.map(r => `<tr><td class="py-2 font-semibold">${modEsc(r.bookNo)} — ${modEsc(r.bookTitle)}</td><td class="py-2">${modEsc(r.studentName)} (${modEsc(r.studentIdNo)})</td><td class="py-2">${modEsc(r.issueDate)}</td><td class="py-2">${modEsc(r.dueDate)}</td><td class="py-2 font-bold ${r.status === 'Issued' ? 'text-amber-700' : 'text-emerald-700'}">${r.status}${r.fine ? ` • Fine: ${fmtNpr(r.fine)}` : ''}</td><td class="py-2">${r.status === 'Issued' && editOk ? `<button type="button" onclick="returnBookRecord(${r.id})" class="pink-btn rounded-lg px-2.5 py-1 font-bold">Return</button>` : modEsc(r.returnDate || '-')}</td></tr>`).join('')}</tbody></table>
      </div>
    `;
  }

  return `
    <div class="space-y-4">
      <div class="glass-strong rounded-2xl p-3 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div class="font-extrabold text-pink-950 text-sm">📖 ${modText('Library Management', 'पुस्तकालय व्यवस्थापन')}</div>
        <div class="flex gap-1.5">
          <button type="button" onclick="setSubTab('library','books')" class="rounded-xl px-3 py-1.5 font-bold ${sub === 'books' ? 'pink-btn' : 'border border-pink-200 bg-white/80'}">${modText('Books Register', 'किताब दर्ता')}</button>
          <button type="button" onclick="setSubTab('library','issue')" class="rounded-xl px-3 py-1.5 font-bold ${sub === 'issue' ? 'pink-btn' : 'border border-pink-200 bg-white/80'}">${modText('Issue / Return', 'जारी / फिर्ता')}</button>
        </div>
      </div>
      ${content}
    </div>
  `;
}

// ==================== 10. TRANSPORT MANAGEMENT ====================
function addBusRecord(e) {
  e.preventDefault();
  ensureModState();
  const busNo = (document.getElementById('bus-no')?.value || '').trim();
  const routeName = (document.getElementById('bus-route')?.value || '').trim();
  const driverName = (document.getElementById('bus-driver')?.value || '').trim();
  const driverPhone = (document.getElementById('bus-dphone')?.value || '').trim();
  const helperName = (document.getElementById('bus-helper')?.value || '').trim();
  const monthlyFee = Math.max(0, Math.round(Number(document.getElementById('bus-fee')?.value) || 0));
  if (!busNo || !routeName) return;
  state.buses.unshift({ id: Date.now(), busNo, routeName, driverName, driverPhone, helperName, monthlyFee, archived: false });
  logAudit('CREATE', 'transport', `Bus ${busNo} (${routeName}) added`);
  autoSaveState();
  render();
  showToast(modText(`Bus added: ${busNo} ✓`, `बस थपियो: ${busNo} ✓`));
}

function assignStudentTransport(e) {
  e.preventDefault();
  ensureModState();
  const studentId = Number(document.getElementById('tr-st')?.value);
  const busId = Number(document.getElementById('tr-bus')?.value);
  const pickup = (document.getElementById('tr-pick')?.value || '').trim();
  const drop = (document.getElementById('tr-drop')?.value || '').trim();
  const st = state.students.find(s => s.id === studentId);
  const bus = state.buses.find(b => b.id === busId && !b.archived);
  if (!st || !bus) return showToast('Select both student and bus.');
  state.studentTransport = state.studentTransport.filter(x => x.studentId !== studentId);
  state.studentTransport.unshift({ id: Date.now(), studentId, studentName: st.name, studentIdNo: st.idNo, cls: st.cls, busId, busNo: bus.busNo, routeName: bus.routeName, pickup, drop, monthlyFee: bus.monthlyFee, archived: false });
  logAudit('TRANSPORT_ASSIGN', 'transport', `${st.name} assigned to ${bus.busNo}`);
  autoSaveState();
  render();
  showToast(modText(`Assigned ${st.name} to ${bus.busNo} ✓`, 'यातायात तोकियो ✓'));
}

function printTransportReport() {
  ensureModState();
  const rows = state.studentTransport.filter(x => !x.archived);
  const html = `
    <div class="mx-auto max-w-4xl bg-white p-6 rounded-2xl text-slate-900">
      ${buildLetterheadHeaderHtml('TRANSPORT ROUTE & STUDENT REPORT')}
      <table class="w-full border-collapse border border-slate-300 text-xs">
        <thead class="bg-pink-50"><tr><th class="border border-slate-300 p-2">Bus</th><th class="border border-slate-300 p-2">Route</th><th class="border border-slate-300 p-2 text-start">Student</th><th class="border border-slate-300 p-2">Pickup / Drop</th><th class="border border-slate-300 p-2 text-end">Monthly Fee</th></tr></thead>
        <tbody>${rows.length ? rows.map(r => `<tr><td class="border border-slate-300 p-2 font-mono font-bold">${modEsc(r.busNo)}</td><td class="border border-slate-300 p-2">${modEsc(r.routeName)}</td><td class="border border-slate-300 p-2 font-semibold">${modEsc(r.studentName)} (${modEsc(r.cls)})</td><td class="border border-slate-300 p-2">${modEsc(r.pickup)} / ${modEsc(r.drop)}</td><td class="border border-slate-300 p-2 text-end font-bold">${fmtNpr(r.monthlyFee)}</td></tr>`).join('') : `<tr><td colspan="5" class="border border-slate-300 p-4 text-center text-slate-400">No transport assignments yet.</td></tr>`}</tbody>
      </table>
    </div>
  `;
  openPrintModal(modText('Transport Report', 'यातायात रिपोर्ट'), html, 'A4');
}

function renderTransportTab() {
  ensureModState();
  const sub = getSubTab('transport', 'buses');
  const editOk = can('transport', 'edit');
  const buses = state.buses.filter(b => !b.archived);
  const assigns = state.studentTransport.filter(x => !x.archived);

  let content = '';
  if (sub === 'buses') {
    content = `
      ${editOk ? `<form onsubmit="addBusRecord(event)" class="glass-strong rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs items-end">
        <label><span class="font-bold">Bus No *</span><input id="bus-no" required placeholder="BA 1 K 1234" class="glass-input mt-1 w-full rounded-xl px-3 py-2 font-mono" /></label>
        <label><span class="font-bold">Route Name *</span><input id="bus-route" required placeholder="Itahari - Dharan" class="glass-input mt-1 w-full rounded-xl px-3 py-2" /></label>
        <label><span class="font-bold">Monthly Fee (NPR)</span><input id="bus-fee" type="number" min="0" value="1500" class="glass-input mt-1 w-full rounded-xl px-3 py-2 font-bold" /></label>
        <label><span class="font-bold">Driver Name</span><input id="bus-driver" class="glass-input mt-1 w-full rounded-xl px-3 py-2" /></label>
        <label><span class="font-bold">Driver Phone</span><input id="bus-dphone" class="glass-input mt-1 w-full rounded-xl px-3 py-2" /></label>
        <label><span class="font-bold">Helper / Conductor</span><input id="bus-helper" class="glass-input mt-1 w-full rounded-xl px-3 py-2" /></label>
        <button type="submit" class="pink-btn sm:col-span-3 rounded-xl py-2 font-bold">+ Add Bus / Route</button>
      </form>` : ''}
      <div class="glass rounded-2xl p-4 overflow-x-auto text-xs">
        <table class="w-full text-start"><thead class="border-b border-pink-200"><tr><th class="py-2 text-start">Bus No</th><th class="py-2 text-start">Route</th><th class="py-2 text-start">Driver</th><th class="py-2 text-start">Helper</th><th class="py-2 text-end">Monthly Fee</th><th class="py-2 text-start">Action</th></tr></thead>
        <tbody class="divide-y divide-pink-100">${!buses.length ? `<tr><td colspan="6" class="py-6 text-center text-pink-900/60">${t('noData')}</td></tr>` : buses.map(b => `<tr><td class="py-2 font-mono font-bold">${modEsc(b.busNo)}</td><td class="py-2 font-semibold">${modEsc(b.routeName)}</td><td class="py-2">${modEsc(b.driverName)} (${modEsc(b.driverPhone)})</td><td class="py-2">${modEsc(b.helperName || '-')}</td><td class="py-2 text-end font-bold">${fmtNpr(b.monthlyFee)}</td><td class="py-2">${editOk ? `<button type="button" onclick="archiveByCollection('buses',${b.id},'transport','${escAttr(b.busNo)}')" class="text-rose-700 font-bold">Archive</button>` : '-'}</td></tr>`).join('')}</tbody></table>
      </div>
    `;
  } else {
    content = `
      ${editOk ? `<form onsubmit="assignStudentTransport(event)" class="glass-strong rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-5 gap-2.5 text-xs items-end">
        <label><span class="font-bold">Student *</span><select id="tr-st" required class="glass-input mt-1 w-full rounded-xl px-3 py-2">${!state.students.length ? `<option value="">No students yet</option>` : state.students.map(s => `<option value="${s.id}">${modEsc(s.idNo)} — ${modEsc(s.name)}</option>`).join('')}</select></label>
        <label><span class="font-bold">Bus *</span><select id="tr-bus" required class="glass-input mt-1 w-full rounded-xl px-3 py-2">${!buses.length ? `<option value="">No buses yet</option>` : buses.map(b => `<option value="${b.id}">${modEsc(b.busNo)} — ${modEsc(b.routeName)}</option>`).join('')}</select></label>
        <label><span class="font-bold">Pickup Point</span><input id="tr-pick" class="glass-input mt-1 w-full rounded-xl px-3 py-2" /></label>
        <label><span class="font-bold">Drop Point</span><input id="tr-drop" class="glass-input mt-1 w-full rounded-xl px-3 py-2" /></label>
        <button type="submit" class="pink-btn rounded-xl py-2 font-bold">Assign</button>
      </form>` : ''}
      <div class="glass rounded-2xl p-4 space-y-2 overflow-x-auto text-xs">
        <div class="flex justify-end"><button type="button" onclick="printTransportReport()" class="pink-btn rounded-xl px-3 py-1.5 font-bold">🖨️ A4 Transport Report</button></div>
        <table class="w-full text-start"><thead class="border-b border-pink-200"><tr><th class="py-2 text-start">Student</th><th class="py-2 text-start">Bus / Route</th><th class="py-2 text-start">Pickup / Drop</th><th class="py-2 text-end">Fee</th><th class="py-2 text-start">Action</th></tr></thead>
        <tbody class="divide-y divide-pink-100">${!assigns.length ? `<tr><td colspan="5" class="py-6 text-center text-pink-900/60">${t('noData')}</td></tr>` : assigns.map(r => `<tr><td class="py-2 font-semibold">${modEsc(r.studentName)} (${modEsc(r.cls)})</td><td class="py-2">${modEsc(r.busNo)} — ${modEsc(r.routeName)}</td><td class="py-2">${modEsc(r.pickup)} / ${modEsc(r.drop)}</td><td class="py-2 text-end font-bold">${fmtNpr(r.monthlyFee)}</td><td class="py-2">${editOk ? `<button type="button" onclick="archiveByCollection('studentTransport',${r.id},'transport','${escAttr(r.studentName)}')" class="text-rose-700 font-bold">Archive</button>` : '-'}</td></tr>`).join('')}</tbody></table>
      </div>
    `;
  }

  return `
    <div class="space-y-4">
      <div class="glass-strong rounded-2xl p-3 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div class="font-extrabold text-pink-950 text-sm">🚌 ${modText('Transport Management', 'यातायात व्यवस्थापन')}</div>
        <div class="flex gap-1.5">
          <button type="button" onclick="setSubTab('transport','buses')" class="rounded-xl px-3 py-1.5 font-bold ${sub === 'buses' ? 'pink-btn' : 'border border-pink-200 bg-white/80'}">${modText('Buses & Routes', 'बस र रुट')}</button>
          <button type="button" onclick="setSubTab('transport','assign')" class="rounded-xl px-3 py-1.5 font-bold ${sub === 'assign' ? 'pink-btn' : 'border border-pink-200 bg-white/80'}">${modText('Assign Students', 'विद्यार्थी तोक्नुहोस्')}</button>
        </div>
      </div>
      ${content}
    </div>
  `;
}

// ==================== 11. NOTICES & COMMUNICATION ====================
function addNoticeRecord(e) {
  e.preventDefault();
  ensureModState();
  const title = (document.getElementById('nt-title')?.value || '').trim();
  const category = document.getElementById('nt-cat')?.value || 'General';
  const audience = document.getElementById('nt-aud')?.value || 'All';
  const date = document.getElementById('nt-date')?.value || getTodayAd();
  const body = (document.getElementById('nt-body')?.value || '').trim();
  if (!title || !body) return;
  state.notices.unshift({ id: Date.now(), title, category, audience, date, bsDate: adToBs(date) || '', body, archived: false });
  logAudit('CREATE', 'notices', `Notice created: ${title}`);
  autoSaveState();
  render();
  showToast(modText('Notice published ✓', 'सूचना प्रकाशित भयो ✓'));
}

function copyNoticeSms(noticeId) {
  const nt = state.notices.find(x => x.id === noticeId);
  if (!nt) return;
  const text = `${state.institution.name}: ${nt.title} (${formatDualDate(nt.date)}). ${nt.body}`;
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(modText('SMS text copied ✓', 'SMS टेक्स्ट कपी भयो ✓'))).catch(() => showToast(text.slice(0, 80)));
    } else {
      showToast(modText('SMS text ready to copy ✓', 'SMS टेक्स्ट तयार भयो ✓'));
    }
  } catch {
    showToast(modText('SMS text ready ✓', 'SMS टेक्स्ट तयार भयो ✓'));
  }
}

function printNotice(noticeId) {
  const nt = state.notices.find(x => x.id === noticeId);
  if (!nt) return;
  const html = `
    <div class="mx-auto max-w-3xl bg-white p-8 rounded-2xl text-slate-900 min-h-[200mm] flex flex-col justify-between">
      <div>
        ${buildLetterheadHeaderHtml(`NOTICE — ${nt.category.toUpperCase()}`)}
        <div class="flex justify-between text-xs mb-6">
          <span><b>Audience:</b> ${modEsc(nt.audience)}</span>
          <span><b>Date:</b> ${modEsc(formatDualDate(nt.date))}</span>
        </div>
        <h2 class="text-lg font-extrabold text-center underline mb-4">${modEsc(nt.title)}</h2>
        <p class="text-sm leading-7 whitespace-pre-wrap">${modEsc(nt.body)}</p>
      </div>
      <div class="text-end pt-10 text-xs font-semibold">_______________________<br/>${modEsc(state.institution.principal)}<br/>${modEsc(state.institution.name)}</div>
    </div>
  `;
  openPrintModal(nt.title, html, 'A4');
}

function renderNoticesTab() {
  ensureModState();
  const editOk = can('notices', 'edit');
  const active = state.notices.filter(n => !n.archived);
  return `
    <div class="space-y-4">
      <div class="glass-strong rounded-2xl p-4 text-sm font-extrabold text-pink-950">📢 ${modText('Notices & Parent Communication', 'सूचना र अभिभावक सञ्चार')}</div>
      ${editOk ? `<form onsubmit="addNoticeRecord(event)" class="glass-strong rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-4 gap-2.5 text-xs items-end">
        <label class="sm:col-span-2"><span class="font-bold">Notice Title *</span><input id="nt-title" required class="glass-input mt-1 w-full rounded-xl px-3 py-2" /></label>
        <label><span class="font-bold">Category</span><select id="nt-cat" class="glass-input mt-1 w-full rounded-xl px-3 py-2"><option>General</option><option>Exam</option><option>Fee Reminder</option><option>Holiday</option><option>Urgent</option></select></label>
        <label><span class="font-bold">Audience</span><select id="nt-aud" class="glass-input mt-1 w-full rounded-xl px-3 py-2"><option>All</option><option>Parents</option><option>Teachers</option><option>Students</option>${getClasses().map(c => `<option value="${escAttr(c)}">${modEsc(c)}</option>`).join('')}</select></label>
        <label><span class="font-bold">Date</span><input id="nt-date" type="date" value="${getTodayAd()}" class="glass-input mt-1 w-full rounded-xl px-3 py-2" /></label>
        <label class="sm:col-span-3"><span class="font-bold">Notice Message *</span><textarea id="nt-body" rows="2" required class="glass-input mt-1 w-full rounded-xl px-3 py-2"></textarea></label>
        <button type="submit" class="pink-btn sm:col-span-4 rounded-xl py-2 font-bold">+ Publish Notice</button>
      </form>` : ''}
      <div class="space-y-3">
        ${!active.length ? `<div class="glass rounded-2xl p-8 text-center text-xs text-pink-900/60">${t('noData')}</div>` : active.map(n => `
          <div class="glass rounded-2xl p-4 text-xs space-y-2">
            <div class="flex flex-wrap justify-between items-center gap-2">
              <div><span class="rounded-full bg-pink-100 px-2 py-0.5 font-bold text-pink-800">${modEsc(n.category)}</span> <b class="text-sm ms-1">${modEsc(n.title)}</b></div>
              <span class="text-slate-500">${modEsc(formatDualDate(n.date))} • ${modEsc(n.audience)}</span>
            </div>
            <p class="whitespace-pre-wrap text-slate-700">${modEsc(n.body)}</p>
            <div class="flex flex-wrap gap-2">
              <button type="button" onclick="printNotice(${n.id})" class="pink-btn rounded-lg px-3 py-1 font-bold">🖨️ A4 Print</button>
              <button type="button" onclick="copyNoticeSms(${n.id})" class="rounded-lg border border-pink-300 bg-white px-3 py-1 font-bold">📱 Copy SMS</button>
              ${editOk ? `<button type="button" onclick="archiveByCollection('notices',${n.id},'notices','${escAttr(n.title)}')" class="rounded-lg border border-rose-300 bg-white px-3 py-1 font-bold text-rose-700">Archive</button>` : ''}
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

// ==================== 12. REPORTS & PRINT CENTER (10 Real Reports) ====================
function getReportDataset(type) {
  ensureModState();
  const month = state.reportFilterMonth || getTodayAd().slice(0, 7);
  if (type === 'admission') {
    return { title: 'Student Admission Report', headers: ['ID', 'Name', 'Class', 'Roll', 'Adm Date', 'Guardian', 'Phone', 'Address'], rows: state.students.map(s => [s.idNo, s.name, s.cls, s.roll, s.admissionDate || s.issueDate || '', s.guardian || '', s.phone || '', s.address || '']) };
  }
  if (type === 'st_attendance') {
    const r = getAttendanceSummaryForMonth(month, false);
    return { title: `Student Attendance (${month})`, headers: ['ID', 'Name', 'Class', 'Present', 'Absent', 'Late', 'Leave', '%'], rows: r.map(x => [x.idNo, x.name, x.group, x.P, x.A, x.L, x.Lv, `${x.pct}%`]) };
  }
  if (type === 'tc_attendance') {
    const r = getAttendanceSummaryForMonth(month, true);
    return { title: `Teacher Attendance (${month})`, headers: ['ID', 'Name', 'Role', 'Present', 'Absent', 'Late', 'Leave', '%'], rows: r.map(x => [x.idNo, x.name, x.group, x.P, x.A, x.L, x.Lv, `${x.pct}%`]) };
  }
  if (type === 'fee_collection') {
    const rows = [];
    for (const s of state.students) for (const p of (s.payments || [])) rows.push([p.receiptNo, p.date, p.bsDate || adToBs(p.date) || '', s.idNo, s.name, p.category || 'Tuition', p.mode || 'Cash', p.amount]);
    return { title: 'Fee Collection Report', headers: ['Receipt', 'Date AD', 'Date BS', 'ID', 'Student', 'Category', 'Mode', 'Amount'], rows };
  }
  if (type === 'due_fee') {
    return { title: 'Due Fee Report', headers: ['ID', 'Name', 'Class', 'Total', 'Paid', 'Due'], rows: state.students.map(s => { const f = getStudentFeeTotals(s); return [s.idNo, s.name, s.cls, f.totalFee, f.paid, f.due]; }).filter(r => r[5] > 0) };
  }
  if (type === 'exam_gpa') {
    return { title: 'Exam & CDC GPA Report', headers: ['ID', 'Name', 'Class', 'Total', 'Obtained', 'Percent', 'GPA', 'Grade', 'Status'], rows: state.students.map(s => { const g = calculateNepalGpa(s.marks); return [s.idNo, s.name, s.cls, g ? g.totalFull : '-', g ? g.totalObt : '-', g ? `${g.pct}%` : '-', g ? g.gpa : '-', g ? g.grade : '-', g ? g.status : 'Pending']; }) };
  }
  if (type === 'salary') {
    return { title: 'Teacher Salary Report', headers: ['ID', 'Name', 'Role', 'Monthly', 'Total', 'Paid', 'Due'], rows: state.teachers.map(tc => { const s = getTeacherSalaryTotals(tc); return [tc.idNo, tc.name, tc.designation, s.monthlySalary, s.totalSalary, s.paid, s.due]; }) };
  }
  if (type === 'income_expense') {
    const a = getMonthlyAccounting(month);
    const rows = [['Fee Income', month, a.feeIncome], ['Teacher Salaries', month, -a.salaryExpense], ...state.expenses.filter(e => !e.archived && (e.date || '').startsWith(month)).map(e => [`Expense: ${e.title}`, e.date, -e.amount]), ['Net Balance', month, a.net]];
    return { title: `Income & Expense (${month})`, headers: ['Item', 'Date / Month', 'Amount (NPR)'], rows };
  }
  if (type === 'library') {
    return { title: 'Library Availability Report', headers: ['Book No', 'Title', 'Author', 'Category', 'Total', 'Available'], rows: state.books.filter(b => !b.archived).map(b => [b.bookNo, b.title, b.author, b.category, b.totalCopies, b.availableCopies]) };
  }
  return { title: 'Transport Route Report', headers: ['Bus', 'Route', 'Student', 'Class', 'Pickup', 'Drop', 'Monthly Fee'], rows: state.studentTransport.filter(x => !x.archived).map(r => [r.busNo, r.routeName, r.studentName, r.cls, r.pickup, r.drop, r.monthlyFee]) };
}

function runReportPrint(type) {
  const ds = getReportDataset(type);
  const html = `
    <div class="mx-auto max-w-5xl bg-white p-6 rounded-2xl text-slate-900">
      ${buildLetterheadHeaderHtml(ds.title)}
      <table class="w-full border-collapse border border-slate-300 text-xs">
        <thead class="bg-pink-50"><tr>${ds.headers.map(h => `<th class="border border-slate-300 p-2 text-start">${modEsc(h)}</th>`).join('')}</tr></thead>
        <tbody>${ds.rows.length ? ds.rows.map(r => `<tr>${r.map(c => `<td class="border border-slate-300 p-2">${modEsc(c)}</td>`).join('')}</tr>`).join('') : `<tr><td colspan="${ds.headers.length}" class="border border-slate-300 p-4 text-center text-slate-400">No records yet.</td></tr>`}</tbody>
      </table>
    </div>
  `;
  openPrintModal(ds.title, html, 'A4-landscape');
}

function runReportExcel(type) {
  const ds = getReportDataset(type);
  downloadExcelTable(`MY_EMS_${type}.xls`, ds.title, ds.headers, ds.rows);
}

function renderReportsTab() {
  ensureModState();
  const list = [
    ['admission', modText('Student Admission Report', 'विद्यार्थी भर्ना रिपोर्ट')],
    ['st_attendance', modText('Student Attendance Report', 'विद्यार्थी हाजिरी रिपोर्ट')],
    ['tc_attendance', modText('Teacher Attendance Report', 'शिक्षक हाजिरी रिपोर्ट')],
    ['fee_collection', modText('Fee Collection Report', 'शुल्क संकलन रिपोर्ट')],
    ['due_fee', modText('Due Fee Report', 'बाँकी शुल्क रिपोर्ट')],
    ['exam_gpa', modText('Exam / CDC GPA Report', 'परीक्षा / GPA रिपोर्ट')],
    ['salary', modText('Teacher Salary Report', 'शिक्षक तलब रिपोर्ट')],
    ['income_expense', modText('Income & Expense Report', 'आम्दानी र खर्च रिपोर्ट')],
    ['library', modText('Library Availability Report', 'पुस्तकालय रिपोर्ट')],
    ['transport', modText('Transport Route Report', 'यातायात रिपोर्ट')],
  ];
  return `
    <div class="space-y-4">
      <div class="glass-strong rounded-2xl p-4 flex flex-wrap justify-between items-center gap-2 text-xs">
        <div class="font-extrabold text-pink-950 text-sm">📑 ${modText('Reports & A4 Print Center', 'रिपोर्ट र A4 प्रिन्ट केन्द्र')}</div>
        <label class="flex items-center gap-2 font-bold">${modText('Month:', 'महिना:')}<input type="month" value="${state.reportFilterMonth}" onchange="state.reportFilterMonth=this.value;render()" class="glass-input rounded-xl px-3 py-1.5" /></label>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
        ${list.map(([k, l]) => `
          <div class="glass rounded-2xl p-4 flex flex-col justify-between gap-3">
            <div class="font-extrabold text-pink-950 text-sm">${l}</div>
            <div class="flex gap-2">
              <button type="button" onclick="runReportPrint('${k}')" class="pink-btn flex-1 rounded-xl py-2 font-bold">🖨️ A4 Print</button>
              <button type="button" onclick="runReportExcel('${k}')" class="rounded-xl border border-emerald-400 bg-white px-3 py-2 font-bold text-emerald-800">Excel</button>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

// ==================== 13. ADMIN, USERS, ROLES, PERMISSIONS & AUDIT LOGS ====================
function addSystemUser(e) {
  e.preventDefault();
  ensureModState();
  const username = (document.getElementById('usr-name')?.value || '').trim();
  const fullName = (document.getElementById('usr-full')?.value || '').trim();
  const role = document.getElementById('usr-role')?.value || 'teacher';
  const phone = (document.getElementById('usr-phone')?.value || '').trim();
  if (!username) return;
  state.users.unshift({ id: Date.now(), username, fullName, role, phone, active: true, archived: false, createdAt: getTodayAd() });
  logAudit('CREATE_USER', 'admin', `User ${username} (${role}) created`);
  autoSaveState();
  render();
  showToast(modText(`User added: ${username} ✓`, `युजर थपियो: ${username} ✓`));
}

function toggleRolePerm(roleId, modId, action) {
  ensureModState();
  if (!state.rolePermissions[roleId]) state.rolePermissions[roleId] = JSON.parse(JSON.stringify(DEFAULT_ROLE_PERMS[roleId] || DEFAULT_ROLE_PERMS.teacher));
  if (!state.rolePermissions[roleId][modId]) state.rolePermissions[roleId][modId] = { view: false, edit: false, print: false };
  state.rolePermissions[roleId][modId][action] = !state.rolePermissions[roleId][modId][action];
  logAudit('PERM_CHANGE', 'admin', `${roleId}.${modId}.${action} = ${state.rolePermissions[roleId][modId][action]}`);
  autoSaveState();
  render();
}

function renderAdminTab() {
  ensureModState();
  const sub = getSubTab('admin', 'users');
  const activeRole = getActiveRole();
  const editRole = state.adminEditRole || 'teacher';
  const users = state.users.filter(u => !u.archived);

  let content = '';
  if (sub === 'users') {
    content = `
      <form onsubmit="addSystemUser(event)" class="glass-strong rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-5 gap-2.5 text-xs items-end">
        <label><span class="font-bold">Username *</span><input id="usr-name" required class="glass-input mt-1 w-full rounded-xl px-3 py-2" /></label>
        <label><span class="font-bold">Full Name</span><input id="usr-full" class="glass-input mt-1 w-full rounded-xl px-3 py-2" /></label>
        <label><span class="font-bold">Role</span><select id="usr-role" class="glass-input mt-1 w-full rounded-xl px-3 py-2">${SYSTEM_ROLES.map(r => `<option value="${r.id}">${modEsc(state.lang === 'ne' ? r.ne : r.en)}</option>`).join('')}</select></label>
        <label><span class="font-bold">Phone</span><input id="usr-phone" class="glass-input mt-1 w-full rounded-xl px-3 py-2" /></label>
        <button type="submit" class="pink-btn rounded-xl py-2 font-bold">+ Add User</button>
      </form>
      <div class="glass rounded-2xl p-4 overflow-x-auto text-xs">
        <table class="w-full text-start"><thead class="border-b border-pink-200"><tr><th class="py-2 text-start">Username</th><th class="py-2 text-start">Full Name</th><th class="py-2 text-start">Role</th><th class="py-2 text-start">Phone</th><th class="py-2 text-start">Action</th></tr></thead>
        <tbody class="divide-y divide-pink-100">${!users.length ? `<tr><td colspan="5" class="py-6 text-center text-pink-900/60">${t('noData')}</td></tr>` : users.map(u => `<tr><td class="py-2 font-mono font-bold">${modEsc(u.username)}</td><td class="py-2">${modEsc(u.fullName)}</td><td class="py-2 font-bold">${modEsc(getRoleLabel(u.role))}</td><td class="py-2">${modEsc(u.phone || '-')}</td><td class="py-2"><button type="button" onclick="archiveByCollection('users',${u.id},'admin','${escAttr(u.username)}')" class="text-rose-700 font-bold">Archive</button></td></tr>`).join('')}</tbody></table>
      </div>
    `;
  } else if (sub === 'perms') {
    const perms = state.rolePermissions[editRole] || DEFAULT_ROLE_PERMS[editRole] || DEFAULT_ROLE_PERMS.teacher;
    content = `
      <div class="glass-strong rounded-2xl p-4 flex items-center gap-3 text-xs">
        <span class="font-bold">Edit Permissions For Role:</span>
        <select onchange="state.adminEditRole=this.value;render()" class="glass-input rounded-xl px-3 py-1.5 font-bold">${SYSTEM_ROLES.map(r => `<option value="${r.id}" ${editRole === r.id ? 'selected' : ''}>${modEsc(state.lang === 'ne' ? r.ne : r.en)}</option>`).join('')}</select>
      </div>
      <div class="glass rounded-2xl p-4 overflow-x-auto text-xs">
        <table class="w-full text-start"><thead class="border-b border-pink-200"><tr><th class="py-2 text-start">Module</th><th class="py-2 text-center">View</th><th class="py-2 text-center">Edit</th><th class="py-2 text-center">Print</th></tr></thead>
        <tbody class="divide-y divide-pink-100">${MODULE_META.map(m => { const pm = perms[m.id] || { view: false, edit: false, print: false }; return `<tr><td class="py-2 font-semibold">${modEsc(state.lang === 'ne' ? m.ne : m.en)}</td><td class="py-2 text-center"><input type="checkbox" ${pm.view ? 'checked' : ''} onchange="toggleRolePerm('${editRole}','${m.id}','view')" /></td><td class="py-2 text-center"><input type="checkbox" ${pm.edit ? 'checked' : ''} onchange="toggleRolePerm('${editRole}','${m.id}','edit')" /></td><td class="py-2 text-center"><input type="checkbox" ${pm.print ? 'checked' : ''} onchange="toggleRolePerm('${editRole}','${m.id}','print')" /></td></tr>`; }).join('')}</tbody></table>
      </div>
    `;
  } else if (sub === 'audit') {
    content = `
      <div class="glass rounded-2xl p-4 overflow-x-auto text-xs">
        <table class="w-full text-start"><thead class="border-b border-pink-200"><tr><th class="py-2 text-start">Date (AD/BS)</th><th class="py-2 text-start">User / Role</th><th class="py-2 text-start">Module</th><th class="py-2 text-start">Action</th><th class="py-2 text-start">Detail</th></tr></thead>
        <tbody class="divide-y divide-pink-100">${!state.auditLogs.length ? `<tr><td colspan="5" class="py-6 text-center text-pink-900/60">${t('noData')}</td></tr>` : state.auditLogs.slice(0, 100).map(l => `<tr><td class="py-1.5 font-mono">${modEsc(l.adDate)} (${modEsc(l.bsDate)})</td><td class="py-1.5"><b>${modEsc(l.user)}</b> (${modEsc(l.role)})</td><td class="py-1.5">${modEsc(l.module)}</td><td class="py-1.5 font-bold">${modEsc(l.action)}</td><td class="py-1.5">${modEsc(l.detail)}</td></tr>`).join('')}</tbody></table>
      </div>
    `;
  } else {
    content = `
      <div class="glass rounded-2xl p-4 overflow-x-auto text-xs">
        <table class="w-full text-start"><thead class="border-b border-pink-200"><tr><th class="py-2 text-start">Date (AD/BS)</th><th class="py-2 text-start">User</th><th class="py-2 text-start">Role</th><th class="py-2 text-start">Device</th></tr></thead>
        <tbody class="divide-y divide-pink-100">${!state.loginHistory.length ? `<tr><td colspan="4" class="py-6 text-center text-pink-900/60">${t('noData')}</td></tr>` : state.loginHistory.map(l => `<tr><td class="py-1.5 font-mono">${modEsc(l.adDate)} (${modEsc(l.bsDate)})</td><td class="py-1.5 font-bold">${modEsc(l.user)}</td><td class="py-1.5">${modEsc(l.role)}</td><td class="py-1.5 font-mono">${modEsc(l.device)}</td></tr>`).join('')}</tbody></table>
      </div>
    `;
  }

  return `
    <div class="space-y-4">
      <div class="glass-strong rounded-2xl p-3 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div class="flex flex-wrap items-center gap-2">
          <span class="font-extrabold text-pink-950 text-sm">🔐 ${modText('Admin, Roles & Security', 'एडमिन, भूमिका र सुरक्षा')}</span>
          <select onchange="switchActiveRole(this.value)" class="glass-input rounded-xl px-2.5 py-1 font-bold">
            ${SYSTEM_ROLES.map(r => `<option value="${r.id}" ${activeRole === r.id ? 'selected' : ''}>Active: ${modEsc(state.lang === 'ne' ? r.ne : r.en)}</option>`).join('')}
          </select>
        </div>
        <div class="flex flex-wrap gap-1.5">
          <button type="button" onclick="setSubTab('admin','users')" class="rounded-xl px-3 py-1.5 font-bold ${sub === 'users' ? 'pink-btn' : 'border border-pink-200 bg-white/80'}">Users</button>
          <button type="button" onclick="setSubTab('admin','perms')" class="rounded-xl px-3 py-1.5 font-bold ${sub === 'perms' ? 'pink-btn' : 'border border-pink-200 bg-white/80'}">Permissions</button>
          <button type="button" onclick="setSubTab('admin','audit')" class="rounded-xl px-3 py-1.5 font-bold ${sub === 'audit' ? 'pink-btn' : 'border border-pink-200 bg-white/80'}">Audit Log</button>
          <button type="button" onclick="setSubTab('admin','logins')" class="rounded-xl px-3 py-1.5 font-bold ${sub === 'logins' ? 'pink-btn' : 'border border-pink-200 bg-white/80'}">Login History</button>
        </div>
      </div>
      ${content}
    </div>
  `;
}

// Initialize theme & extended state safely on load, then re-render once
if (typeof state !== 'undefined') {
  ensureModState();
  applyTheme();
  if (typeof render === 'function' && document.getElementById('app')) {
    render();
  }
}
