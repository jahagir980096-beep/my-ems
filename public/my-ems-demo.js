/* MY EMS — Isolated Guest Demo Mode
 * Loaded after /public/my-ems-app.js, /public/my-ems-modules.js, and /public/my-ems-offline.js.
 * Shows rich sample School / Madrasa data ONLY when clicking Guest School / Guest Madrasa.
 * Real accounts, localStorage, IndexedDB, and backup history remain 100% untouched & clean.
 */

let __myEmsRealSnapshotMem = null;

function __demoTodayOffset(daysDelta) {
  const d = new Date();
  d.setDate(d.getDate() + (daysDelta || 0));
  return d.toISOString().slice(0, 10);
}

function __buildDemoMarks(type, bias) {
  const subs = type === 'madrasa' ? MADRASA_SUBJECTS : SCHOOL_SUBJECTS;
  return subs.map((sub, i) => {
    const raw = Math.min(sub.full, Math.max(sub.pass + 4, Math.round(sub.full * (bias - (i % 3) * 0.06))));
    const th = Math.round(raw * 0.75);
    const pr = raw - th;
    return { ...sub, theory: th, practical: pr, obtained: raw };
  });
}

function __resetToCleanEmptyRealState() {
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
    name: 'Sunrise Model School',
    type: 'school',
    phone: '',
    email: '',
    regNo: '',
    panNo: '',
    principal: '',
    logo: '',
  };
  if (state.addr) state.addr.tole = '';
}

function buildGuestDemoSnapshot(type) {
  const isMadrasa = type === 'madrasa';
  const today = __demoTodayOffset(0);
  const yest = __demoTodayOffset(-1);
  const d3 = __demoTodayOffset(-3);
  const nextWk = __demoTodayOffset(7);
  const year = new Date().getFullYear();
  const bsToday = typeof adToBs === 'function' ? (adToBs(today) || '') : '';
  const bsYest = typeof adToBs === 'function' ? (adToBs(yest) || '') : '';
  const clsList = isMadrasa ? MADRASA_CLASSES : SCHOOL_CLASSES;
  const pickCls = (i) => clsList[Math.min(i, clsList.length - 1)] || 'Grade 1';
  const prefix = isMadrasa ? 'MDR' : 'SCH';
  const tcPrefix = isMadrasa ? 'UST' : 'TCH';
  const baseId = 900000;

  const studentSeeds = isMadrasa
    ? [
        ['Ayaan Khan', 'Salman Khan', 'Rukhsana Khatun', 'Male', 0, 0.92, 12000, 12000, 'eSewa', 'Madhesh Province', 'Parsa', 'Birgunj Metropolitan City', 'Ward 10', 'Adarshanagar'],
        ['Fatima Ansari', 'Imran Ansari', 'Shabnam Begum', 'Female', 1, 0.88, 12000, 8000, 'Cash', 'Madhesh Province', 'Parsa', 'Birgunj Metropolitan City', 'Ward 4', 'Ghantaghar'],
        ['Yusuf Ali', 'Rashid Ali', 'Amina Bibi', 'Male', 2, 0.81, 14000, 7000, 'Khalti', 'Koshi Province', 'Sunsari', 'Inaruwa Municipality', 'Ward 2', 'Bazar Tole'],
        ['Zainab Siddiqui', 'Farhan Siddiqui', 'Naziya Parveen', 'Female', 2, 0.94, 14000, 14000, 'Bank', 'Lumbini Province', 'Banke', 'Nepalgunj Sub-Metropolitan City', 'Ward 8', 'Dhamboji'],
        ['Bilal Ahmad', 'Nadeem Ahmad', 'Saima Khatun', 'Male', 3, 0.76, 15000, 5000, 'Cash', 'Koshi Province', 'Morang', 'Biratnagar Metropolitan City', 'Ward 6', 'Main Road'],
        ['Aisha Mansoor', 'Tariq Mansoor', 'Farida Begum', 'Female', 4, 0.86, 15000, 10000, 'Fonepay', 'Madhesh Province', 'Bara', 'Kalaiya Sub-Metropolitan City', 'Ward 5', 'Station Road'],
      ]
    : [
        ['Aarav Sharma', 'Ramesh Sharma', 'Sita Sharma', 'Male', 5, 0.93, 24000, 24000, 'eSewa', 'Koshi Province', 'Sunsari', 'Itahari Sub-Metropolitan City', 'Ward 6', 'Aitabare'],
        ['Saanvi Shrestha', 'Binod Shrestha', 'Anita Shrestha', 'Female', 5, 0.89, 24000, 16000, 'Khalti', 'Bagmati Province', 'Kathmandu', 'Kathmandu Metropolitan City', 'Ward 16', 'Balaju'],
        ['Pratik Gurung', 'Tek Bahadur Gurung', 'Maya Gurung', 'Male', 7, 0.82, 28000, 14000, 'Cash', 'Gandaki Province', 'Kaski', 'Pokhara Metropolitan City', 'Ward 8', 'New Road'],
        ['Ananya Thapa', 'Hari Thapa', 'Kamala Thapa', 'Female', 7, 0.95, 28000, 28000, 'Bank', 'Koshi Province', 'Morang', 'Biratnagar Metropolitan City', 'Ward 3', 'Traffic Chowk'],
        ['Rohan Chaudhary', 'Dipak Chaudhary', 'Sunita Chaudhary', 'Male', 9, 0.78, 32000, 12000, 'Fonepay', 'Lumbini Province', 'Rupandehi', 'Butwal Sub-Metropolitan City', 'Ward 9', 'Milanchowk'],
        ['Diya Rai', 'Kiran Rai', 'Bina Rai', 'Female', 10, 0.87, 34000, 22000, 'Cash', 'Koshi Province', 'Sunsari', 'Dharan Sub-Metropolitan City', 'Ward 12', 'Bhanuchowk'],
      ];

  const students = studentSeeds.map((s, idx) => {
    const id = baseId + idx + 1;
    const cls = pickCls(s[4]);
    const idNo = `${prefix}-${year}-${String(idx + 1).padStart(4, '0')}`;
    const addr = `${s[9]}, ${s[10]}, ${s[11]}, ${s[12]}, ${s[13]}`;
    return {
      kind: 'student',
      id,
      idNo,
      invoiceNo: idNo,
      admissionDate: d3,
      admissionType: idx % 3 === 0 ? 'New Admission' : 'Re-Admission',
      name: s[0],
      cls,
      roll: String((idx % 2) + 1),
      gender: s[3],
      dob: idx === 0
        ? `${year - 10}-${today.slice(5, 10)}`
        : idx === 1
          ? (() => { const d = new Date(); d.setDate(d.getDate() + 5); return `${year - 11}-${d.toISOString().slice(5, 10)}`; })()
          : `${year - (10 + (idx % 5))}-05-14`,
      fatherName: s[1],
      motherName: s[2],
      guardian: s[1],
      phone: `9841000${101 + idx}`,
      prevSchool: isMadrasa ? 'Local Maktab' : 'Everest Basic School',
      docType: 'Birth Registration',
      docId: `BR-208${idx}-44${idx}`,
      guardianDocId: `CIT-27-01-${500 + idx}`,
      address: addr,
      addrParts: { province: s[9], district: s[10], mun: s[11], ward: s[12], tole: s[13] },
      photo: '',
      issueDate: today,
      expiryDate: `${year + 1}-04-13`,
      admissionFee: 2500,
      yearlyFee: s[6],
      payments: [
        { date: today, amount: Math.round(s[7] * 0.6), receiptNo: `RCP-${101 + idx}`, mode: s[8], category: 'Tuition Fee', paidBy: s[1] },
        { date: yest, amount: s[7] - Math.round(s[7] * 0.6), receiptNo: `RCP-${201 + idx}`, mode: 'Cash', category: 'Admission Fee', paidBy: s[1] },
      ].filter(p => p.amount > 0),
      marks: __buildDemoMarks(type, s[5]),
      termHistory: [],
      classHistory: [{ year: '2082/2083', cls, roll: String((idx % 2) + 1), status: 'ADMITTED (CURRENT)', pct: Math.round(s[5] * 100), grade: 'A', date: d3 }],
    };
  });

  const teachers = (isMadrasa
    ? [
        ['Maulana Abdul Rahim', 'Principal / Mufti', 'Quran Nazra / Tajweed', 38000, 38000],
        ['Qari Muhammad Yusuf', 'Senior Qari', 'Hifz-ul-Quran', 28000, 20000],
        ['Maulana Zubair Alam', 'Ustad', 'Hadith & Fiqh', 26000, 26000],
        ['Ustadha Salma Khatun', 'Teacher', 'Urdu & English', 22000, 15000],
      ]
    : [
        ['Dr. Narayan Adhikari', 'Principal', 'Mathematics', 48000, 48000],
        ['Sabina Poudel', 'Vice Principal', 'English', 36000, 24000],
        ['Suresh Karki', 'Senior Teacher', 'Science', 30000, 30000],
        ['Rina Magar', 'Computer Teacher', 'Computer Science', 26000, 18000],
      ]
  ).map((tc, i) => ({
    kind: 'teacher',
    id: baseId + 100 + i,
    idNo: `${tcPrefix}-${year}-${String(i + 1).padStart(4, '0')}`,
    invoiceNo: `${tcPrefix}-${year}-${String(i + 1).padStart(4, '0')}`,
    name: tc[0],
    designation: tc[1],
    subject: tc[2],
    phone: `9851000${201 + i}`,
    photo: '',
    joinDate: `${year - 2}-04-14`,
    expiryDate: `${year + 2}-04-13`,
    monthlySalary: tc[3],
    months: 12,
    totalSalary: tc[3] * 12,
    payments: [{ date: today, amount: tc[4], receiptNo: `SAL-${301 + i}` }],
  }));

  const studentAttendance = { [today]: {} };
  students.forEach((s, i) => {
    studentAttendance[today][s.id] = { status: i === 4 ? 'Absent' : i === 2 ? 'Late' : 'Present', bsDate: bsToday };
  });
  const teacherAttendance = { [today]: {} };
  teachers.forEach((tc, i) => {
    teacherAttendance[today][tc.id] = { status: i === 3 ? 'Leave' : 'Present', bsDate: bsToday };
  });

  const rooms = [
    { id: baseId + 301, building: 'A-Block', roomNo: '101', type: 'Boys', capacity: 4, monthlyFee: 4500, archived: false },
    { id: baseId + 302, building: 'B-Block', roomNo: '201', type: 'Girls', capacity: 4, monthlyFee: 4500, archived: false },
  ];
  const hostelAllocations = [
    { id: baseId + 311, studentId: students[0].id, studentName: students[0].name, studentIdNo: students[0].idNo, cls: students[0].cls, roomId: rooms[0].id, building: 'A-Block', roomNo: '101', bedNo: 'B1', checkIn: d3, bsCheckIn: bsYest, monthlyFee: 4500, phone: students[0].phone, archived: false },
    { id: baseId + 312, studentId: students[1].id, studentName: students[1].name, studentIdNo: students[1].idNo, cls: students[1].cls, roomId: rooms[1].id, building: 'B-Block', roomNo: '201', bedNo: 'G1', checkIn: d3, bsCheckIn: bsYest, monthlyFee: 4500, phone: students[1].phone, archived: false },
  ];

  const invItems = [
    { id: baseId + 401, code: 'INV-001', name: 'Whiteboard Marker Pack', category: 'Stationery', unit: 'box', qty: 24, minQty: 5, unitCost: 350, location: 'Store Room A', archived: false },
    { id: baseId + 402, code: 'INV-002', name: 'Student Dual Desk', category: 'Furniture', unit: 'pcs', qty: 65, minQty: 10, unitCost: 4800, location: 'Main Building', archived: false },
    { id: baseId + 403, code: 'INV-003', name: 'A4 Printing Paper', category: 'Stationery', unit: 'ream', qty: 3, minQty: 6, unitCost: 620, location: 'Admin Office', archived: false },
    { id: baseId + 404, code: 'INV-004', name: 'Desktop Computer', category: 'Electronics', unit: 'unit', qty: 12, minQty: 2, unitCost: 52000, location: 'Computer Lab', archived: false },
  ];

  const books = [
    { id: baseId + 501, bookNo: 'BK-001', title: isMadrasa ? 'Riyad-us-Saliheen' : 'Compulsory Mathematics G-10', author: isMadrasa ? 'Imam Nawawi' : 'CDC Nepal', category: 'Academic', totalCopies: 20, availableCopies: 18, archived: false },
    { id: baseId + 502, bookNo: 'BK-002', title: isMadrasa ? 'Tafsir Ibn Kathir' : 'General Science G-8', author: isMadrasa ? 'Ibn Kathir' : 'CDC Nepal', category: 'Reference', totalCopies: 15, availableCopies: 14, archived: false },
    { id: baseId + 503, bookNo: 'BK-003', title: 'Nepali Sahitya Sangraha', author: 'Sajha Prakashan', category: 'Literature', totalCopies: 12, availableCopies: 12, archived: false },
  ];

  const buses = [
    { id: baseId + 601, busNo: 'KO-1-KA-4512', routeName: 'North Route — Main Chowk', driverName: 'Bikram Tamang', driverPhone: '9841223344', helperName: 'Suman Rai', monthlyFee: 1800, archived: false },
    { id: baseId + 602, busNo: 'KO-1-KA-7820', routeName: 'South Route — Station Road', driverName: 'Raju Yadav', driverPhone: '9841556677', helperName: 'Dipesh Magar', monthlyFee: 2000, archived: false },
  ];

  return {
    app: 'MY EMS',
    lang: isMadrasa ? 'ur' : 'en',
    institution: {
      name: isMadrasa ? 'Madrasa Darul Uloom (DEMO)' : 'Sunrise Model Secondary School (DEMO)',
      type: isMadrasa ? 'madrasa' : 'school',
      schoolCategory: 'Private',
      level: isMadrasa ? 'Maktab – Alim' : 'ECD – Grade 12',
      address: isMadrasa ? 'Birgunj, Parsa, Madhesh Province' : 'Itahari, Sunsari, Koshi Province',
      province: isMadrasa ? 'Madhesh Province' : 'Koshi Province',
      district: isMadrasa ? 'Parsa' : 'Sunsari',
      phone: '025-580123 / 9800000000',
      email: 'demo@myems-school.edu.np',
      regNo: 'REG-2082-DEMO-09',
      panNo: '601234567',
      principal: teachers[0].name,
      academicYear: '2082/2083',
      logo: '',
    },
    students,
    teachers,
    sections: [
      { id: baseId + 701, cls: students[0].cls, name: 'A', room: '101', teacher: teachers[0].name, archived: false },
      { id: baseId + 702, cls: students[2].cls, name: 'B', room: '104', teacher: teachers[1].name, archived: false },
    ],
    routines: [
      { id: baseId + 711, day: 'Sunday', period: '1', time: '10:00 - 10:45', cls: students[0].cls, section: 'A', subject: isMadrasa ? 'Quran' : 'Mathematics', teacher: teachers[0].name, archived: false },
      { id: baseId + 712, day: 'Sunday', period: '2', time: '10:45 - 11:30', cls: students[0].cls, section: 'A', subject: isMadrasa ? 'Hadith' : 'English', teacher: teachers[1].name, archived: false },
    ],
    homeworks: [
      { id: baseId + 721, cls: students[0].cls, section: 'A', subject: isMadrasa ? 'Arabic' : 'Mathematics', title: 'Chapter 3 Practice Set', desc: 'Complete questions 1–10 neatly in notebook.', assignedDate: today, dueDate: nextWk, bsDueDate: bsToday, archived: false },
    ],
    calendarEvents: [
      { id: baseId + 731, title: 'First Terminal Examination', type: 'Exam', startDate: nextWk, endDate: __demoTodayOffset(12), bsStart: bsToday, bsEnd: bsToday, note: 'All students must bring Admit Card.', archived: false },
      { id: baseId + 732, title: 'Parents-Teachers Meeting', type: 'Event', startDate: __demoTodayOffset(15), endDate: __demoTodayOffset(15), bsStart: bsToday, bsEnd: bsToday, note: 'Result review & feedback.', archived: false },
    ],
    studentAttendance,
    teacherAttendance,
    expenses: [
      { id: baseId + 801, category: 'Electricity', title: 'Monthly Electricity Bill', amount: 8500, mode: 'Cash', date: today, bsDate: bsToday, note: 'NEA bill', archived: false },
      { id: baseId + 802, category: 'Stationery', title: 'Exam Copy & Chalk Purchase', amount: 4200, mode: 'Cash', date: yest, bsDate: bsYest, note: 'Store room', archived: false },
    ],
    books,
    bookIssues: [
      { id: baseId + 511, bookId: books[0].id, bookTitle: books[0].title, bookNo: books[0].bookNo, studentId: students[0].id, studentName: students[0].name, studentIdNo: students[0].idNo, issueDate: yest, bsIssueDate: bsYest, dueDate: nextWk, bsDueDate: bsToday, returnDate: '', fine: 0, status: 'Issued' },
      { id: baseId + 512, bookId: books[1].id, bookTitle: books[1].title, bookNo: books[1].bookNo, studentId: students[2].id, studentName: students[2].name, studentIdNo: students[2].idNo, issueDate: d3, bsIssueDate: bsYest, dueDate: yest, bsDueDate: bsYest, returnDate: '', fine: 0, status: 'Issued' },
    ],
    buses,
    studentTransport: [
      { id: baseId + 611, studentId: students[0].id, studentName: students[0].name, studentIdNo: students[0].idNo, cls: students[0].cls, busId: buses[0].id, busNo: buses[0].busNo, routeName: buses[0].routeName, pickup: 'Main Chowk', drop: 'Main Chowk', monthlyFee: 1800, archived: false },
      { id: baseId + 612, studentId: students[2].id, studentName: students[2].name, studentIdNo: students[2].idNo, cls: students[2].cls, busId: buses[1].id, busNo: buses[1].busNo, routeName: buses[1].routeName, pickup: 'Station Road', drop: 'Station Road', monthlyFee: 2000, archived: false },
    ],
    hostelRooms: rooms,
    hostelAllocations,
    inventoryItems: invItems,
    inventoryLogs: [
      { id: baseId + 411, itemId: invItems[0].id, code: 'INV-001', name: invItems[0].name, moveType: 'IN', qty: 24, unit: 'box', party: 'Nepal Stationers', date: yest, bsDate: bsYest, note: 'Purchase bill #44' },
      { id: baseId + 412, itemId: invItems[2].id, code: 'INV-003', name: invItems[2].name, moveType: 'OUT', qty: 3, unit: 'ream', party: 'Exam Section', date: today, bsDate: bsToday, note: 'Low stock alert triggered' },
    ],
    notices: [
      { id: baseId + 901, title: 'First Terminal Exam Schedule Published', category: 'Exam', audience: 'All', date: today, bsDate: bsToday, body: 'First Terminal Examinations start next week. Please check the routine and clear pending dues.', archived: false },
      { id: baseId + 902, title: 'Digital Fee Payment Available', category: 'Fees', audience: 'Parents', date: yest, bsDate: bsYest, body: 'Parents may now pay fees via Cash, Bank, eSewa, Khalti, or Fonepay and get instant receipts.', archived: false },
    ],
    cashbookOpening: { [today]: 15000 },
    examTerm: 'First Terminal',
    examPublished: { 'First Terminal': true },
    auditLogs: [
      { id: baseId + 951, at: new Date().toISOString(), adDate: today, bsDate: bsToday, user: 'guest-demo', role: 'super_admin', action: 'DEMO_MODE', module: 'system', detail: 'Guest Demo preview loaded with isolated sample data' },
    ],
    loginHistory: [
      { id: baseId + 961, at: new Date().toISOString(), adDate: today, bsDate: bsToday, user: 'guest-demo', role: 'super_admin', device: 'DEMO-PREVIEW' },
    ],
    savedAt: new Date().toISOString(),
  };
}

function enterGuestDemo(type) {
  if (typeof getSecurityConfig === 'function') {
    const cfg = getSecurityConfig();
    if (cfg && cfg.adminHash && cfg.adminSalt) {
      return showToast(state.lang === 'ne' ? 'कृपया एडमिन पासवर्ड हालेर लगइन गर्नुहोस्।' : 'Please sign in with your Admin password.');
    }
  }
  if (!state.isGuestDemo && typeof buildFullSnapshotObj === 'function') {
    __myEmsRealSnapshotMem = JSON.stringify(buildFullSnapshotObj());
  }
  const demoSnap = buildGuestDemoSnapshot(type === 'madrasa' ? 'madrasa' : 'school');
  state.isGuestDemo = true;
  applySnapshot(demoSnap);
  state.selectedStudent = state.students[0] || null;
  state.selectedTeacher = state.teachers[0] || null;
  state.resultStudentId = state.students[0] ? state.students[0].id : null;
  state.classFilter = 'ALL';
  state.loggedIn = true;
  state.user.username = 'guest-demo';
  state.activeRole = 'super_admin';
  state.tab = 'dashboard';
  state.mobileMenuOpen = false;
  if (typeof offlineSessionLocked !== 'undefined') offlineSessionLocked = false;
  showToast(
    state.lang === 'ne'
      ? '👁️ Guest Demo मोड खुल्यो — यो नमूना (Dummy) डेटा मात्र हो, तपाईंको असली ID सफा छ।'
      : '👁️ Guest Demo opened — Sample data only. Real ID logins stay 100% clean!',
  );
  render();
}

function exitGuestDemo() {
  state.isGuestDemo = false;
  if (__myEmsRealSnapshotMem) {
    try {
      applySnapshot(JSON.parse(__myEmsRealSnapshotMem));
    } catch {
      __resetToCleanEmptyRealState();
    }
    __myEmsRealSnapshotMem = null;
  } else {
    try {
      const saved = localStorage.getItem(AUTOSAVE_KEY);
      if (saved) applySnapshot(JSON.parse(saved));
      else __resetToCleanEmptyRealState();
    } catch {
      __resetToCleanEmptyRealState();
    }
  }
  state.selectedStudent = state.students[0] || null;
  state.selectedTeacher = state.teachers[0] || null;
  state.resultStudentId = state.students[0] ? state.students[0].id : null;
  state.lookupResult = null;
  state.loggedIn = false;
  state.user.username = 'admin';
  state.tab = 'dashboard';
  state.mobileMenuOpen = false;
  render();
}

function renderGuestDemoBanner() {
  if (!state.isGuestDemo) return '';
  return `
    <div class="no-print mb-3 rounded-2xl border border-amber-300 bg-amber-50/95 px-3 sm:px-4 py-2 text-xs text-amber-950 flex flex-wrap items-center justify-between gap-2 shadow-sm">
      <span class="font-bold">👁️ ${state.lang === 'ne' ? 'Guest Demo मोड (नमूना डेटा मात्र — असली ID मा कुनै Dummy डेटा हुँदैन)' : 'Guest Demo Mode (Sample data only — Real account stays 100% clean)'}</span>
      <button type="button" onclick="exitGuestDemo()" class="rounded-xl bg-amber-600 text-white px-3 py-1 font-bold hover:bg-amber-700 whitespace-nowrap">${state.lang === 'ne' ? 'डेमो बन्द / असली Login' : 'Exit Demo → Real Login'}</button>
    </div>
  `;
}

// Isolate Guest Demo from overwriting real localStorage, IndexedDB, or backup history
if (typeof autoSaveState === 'function' && !globalThis.__MY_EMS_DEMO_SAVE_WRAPPED__) {
  const _prevAutoSave = autoSaveState;
  globalThis.__MY_EMS_DEMO_SAVE_WRAPPED__ = true;
  autoSaveState = function() {
    if (state && state.isGuestDemo) return;
    _prevAutoSave();
  };
}

if (typeof recordBackupSnapshot === 'function' && !globalThis.__MY_EMS_DEMO_BK_WRAPPED__) {
  const _prevRecBk = recordBackupSnapshot;
  globalThis.__MY_EMS_DEMO_BK_WRAPPED__ = true;
  recordBackupSnapshot = function(label, autoDownloadZip) {
    if (state && state.isGuestDemo) {
      showToast('Demo mode — sample data is not saved to real backups.');
      return null;
    }
    return _prevRecBk(label, autoDownloadZip);
  };
}

// Override enterGuest to always launch isolated demo showcase
if (typeof enterGuest === 'function') {
  enterGuest = function(type) {
    enterGuestDemo(type);
  };
}

// Ensure real Login always clears any active Guest Demo state first
if (typeof handleLogin === 'function' && !globalThis.__MY_EMS_DEMO_LOGIN_WRAPPED__) {
  const _prevLogin = handleLogin;
  globalThis.__MY_EMS_DEMO_LOGIN_WRAPPED__ = true;
  handleLogin = function(e) {
    if (state && state.isGuestDemo) {
      exitGuestDemo();
    }
    _prevLogin(e);
  };
}
