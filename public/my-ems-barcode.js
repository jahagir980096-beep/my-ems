/* MY EMS — Offline Code-128B Zebra Barcode Generator & 360° Student ID Profile
 * Encodes the single unique Student/Teacher ID (e.g. SCH-2026-0001) as a standards-compliant
 * ISO/IEC 15417 Code-128B SVG barcode — crisp & scannable offline on CR80, A4, and Zebra thermal printers.
 */

const CODE128_PATTERNS = [
  '212222','222122','222221','121223','121322','131222','122213','122312','132212','221213',
  '221312','231212','112232','122132','122231','113222','123122','123221','223211','221132',
  '221231','213212','223112','312131','311222','321122','321221','312212','322112','322211',
  '212123','212321','232121','111323','131123','131321','112313','132113','132311','211313',
  '231113','231311','112133','112331','132131','113123','113321','133121','313121','211331',
  '231131','213113','213311','213131','311123','311321','331121','312113','312311','332111',
  '314111','221411','431111','111224','111422','121124','121421','141122','141221','112214',
  '112412','122114','122411','142112','142211','241211','221114','413111','241112','134111',
  '111242','121142','121241','114212','124112','124211','411212','421112','421211','212141',
  '214121','412121','111143','111341','131141','114113','114311','411113','411311','113141',
  '114131','311141','411131','211412','211214','211232','2331112',
];

function encodeCode128B(text) {
  const clean = String(text || '').trim().replace(/[^\x20-\x7E]/g, '') || '0000';
  const codes = [104]; // Start Code B
  let sum = 104;
  for (let i = 0; i < clean.length; i++) {
    const val = clean.charCodeAt(i) - 32;
    codes.push(val);
    sum += val * (i + 1);
  }
  codes.push(sum % 103); // Check digit
  codes.push(106);       // Stop pattern
  return { clean, codes };
}

function renderBarcodeSvg(text, height = 42, showLabel = true) {
  const { clean, codes } = encodeCode128B(text);
  const quiet = 10; // ISO quiet zone modules on each side
  let x = quiet;
  let bars = '';
  for (const code of codes) {
    const pattern = CODE128_PATTERNS[code];
    for (let i = 0; i < pattern.length; i++) {
      const w = Number(pattern[i]);
      if (i % 2 === 0) {
        bars += `<rect x="${x}" y="0" width="${w}" height="${height}" fill="#000"/>`;
      }
      x += w;
    }
  }
  const totalW = x + quiet;
  const labelH = showLabel ? 14 : 0;
  const safeLabel = __bcEsc(clean);
  return `
    <div class="inline-flex max-w-full flex-col items-center rounded-lg bg-white px-2 py-1 border border-slate-300">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${totalW} ${height + labelH}" role="img" aria-label="Barcode ${safeLabel}" class="block w-full max-w-[260px] h-auto" style="shape-rendering:crispEdges">
        <rect x="0" y="0" width="${totalW}" height="${height + labelH}" fill="#fff"/>
        ${bars}
        ${showLabel ? `<text x="${totalW / 2}" y="${height + 11}" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,Consolas,monospace" font-size="11" font-weight="700" letter-spacing="1.2" fill="#000">${safeLabel}</text>` : ''}
      </svg>
    </div>
  `;
}

function __bcEsc(v) {
  return String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

const __NE_DIGITS = ['०','१','२','३','४','५','६','७','८','९'];
function __toNeDigits(v) {
  return String(v ?? '').replace(/\d/g, d => __NE_DIGITS[Number(d)] || d);
}

let __NE_ADDR_DICT = null;
function __getNeAddrDict() {
  if (__NE_ADDR_DICT) return __NE_ADDR_DICT;
  const dict = new Map();
  const add = (en, ne) => {
    const k = String(en || '').trim().toLowerCase();
    if (k && ne) dict.set(k, String(ne).trim());
  };
  if (typeof NEPAL_PROVINCES_FULL !== 'undefined' && Array.isArray(NEPAL_PROVINCES_FULL)) {
    for (const p of NEPAL_PROVINCES_FULL) {
      add(p.en, p.ne);
      for (const d of (p.districts || [])) {
        add(d.en, d.ne);
        for (const m of (d.municipalities || [])) {
          add(m.en, m.ne);
          const shortEn = String(m.en || '').replace(/\s+(Sub-)?Metropolitan City|\s+Rural Municipality|\s+Municipality/gi, '').trim();
          const shortNe = String(m.ne || '').replace(/\s+(उप)?महानगरपालिका|\s+गाउँपालिका|\s+नगरपालिका/g, '').trim();
          if (shortEn && shortNe && !dict.has(shortEn.toLowerCase())) add(shortEn, shortNe);
        }
      }
    }
  }
  add('Nepal', 'नेपाल');
  add('Main Chowk', 'मेन चोक');
  add('Station Road', 'स्टेशन रोड');
  add('Bhanuchowk', 'भानुचोक');
  add('Adarsh Nagar', 'आदर्श नगर');
  add('Traffic Chowk', 'ट्राफिक चोक');
  add('Itahari', 'इटहरी');
  add('Birgunj', 'वीरगन्ज');
  add('Biratnagar', 'विराटनगर');
  add('Dharan', 'धरान');
  add('Kathmandu', 'काठमाडौं');
  add('Pokhara', 'पोखरा');
  add('Janakpur', 'जनकपुरधाम');
  add('Lalitpur', 'ललितपुर');
  add('Bhaktapur', 'भक्तपुर');
  add('Bharatpur', 'भरतपुर');
  add('Hetauda', 'हेटौंडा');
  __NE_ADDR_DICT = dict;
  return dict;
}

function translateAddressToNepali(raw) {
  const s = String(raw || '').trim();
  if (!s) return '-';
  const dict = __getNeAddrDict();
  return s.split(',').map(part => {
    const t = part.trim();
    if (!t) return '';
    if (/^[\u0900-\u097F\s\d०-९.\-\/]+$/.test(t)) return t;
    const wardMatch = t.match(/^ward\s*(?:no\.?)?\s*(\d+)$/i);
    if (wardMatch) return `वडा नं. ${__toNeDigits(wardMatch[1])}`;
    const exact = dict.get(t.toLowerCase());
    if (exact) return exact;
    const cleaned = t.replace(/\s+(Sub-)?Metropolitan City|\s+Rural Municipality|\s+Municipality/gi, '').trim();
    const shortMatch = dict.get(cleaned.toLowerCase());
    if (shortMatch) return shortMatch;
    return t;
  }).filter(Boolean).join(', ');
}

function getStudentFullRecordSummary(st) {
  const fees = typeof getStudentFeeTotals === 'function' ? getStudentFeeTotals(st) : { yearlyFee: 0, paid: 0, due: 0 };
  const marksSum = typeof getMarksSummary === 'function' ? getMarksSummary(st) : null;
  let attP = 0, attA = 0, attL = 0, attLv = 0;
  const attMap = state.studentAttendance || {};
  for (const day of Object.keys(attMap)) {
    const rec = attMap[day] && attMap[day][st.id];
    if (!rec) continue;
    if (rec.status === 'Present') attP++;
    else if (rec.status === 'Absent') attA++;
    else if (rec.status === 'Late') attL++;
    else if (rec.status === 'Leave') attLv++;
  }
  const books = (state.bookIssues || []).filter(b => b.studentId === st.id || b.studentIdNo === st.idNo);
  const transport = (state.studentTransport || []).find(tr => !tr.archived && (tr.studentId === st.id || tr.studentIdNo === st.idNo)) || null;
  const hostel = (state.hostelAllocations || []).find(h => !h.archived && (h.studentId === st.id || h.studentIdNo === st.idNo)) || null;
  return { fees, marksSum, att: { present: attP, absent: attA, late: attL, leave: attLv, total: attP + attA + attL + attLv }, books, transport, hostel };
}

function printFullStudentRecord(studentId) {
  const st = state.students.find(s => s.id === studentId);
  if (!st) return showToast('Student not found.');
  const info = getStudentFullRecordSummary(st);
  const marks = Array.isArray(st.marks) ? st.marks : [];
  const pays = Array.isArray(st.payments) ? st.payments : [];
  const headerHtml = typeof buildLetterheadHeaderHtml === 'function'
    ? buildLetterheadHeaderHtml(`COMPLETE STUDENT PROFILE & LEDGER — ${__bcEsc(st.idNo)}`)
    : `<h2 class="text-lg font-bold">${__bcEsc(state.institution.name)} — ${__bcEsc(st.idNo)}</h2>`;
  const html = `
    <div class="mx-auto max-w-4xl bg-white p-6 rounded-2xl text-slate-900 space-y-4 text-xs">
      ${headerHtml}
      <div class="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-300 p-3">
        <div class="space-y-0.5">
          <div class="text-base font-extrabold">${__bcEsc(st.name)}</div>
          <div><b>ID / INV No:</b> <span class="font-mono font-bold">${__bcEsc(st.idNo)}</span> • <b>Class:</b> ${__bcEsc(st.cls)} (Roll ${__bcEsc(st.roll)})</div>
          <div><b>Parents:</b> ${__bcEsc(st.fatherName)} / ${__bcEsc(st.motherName)} • <b>Phone:</b> ${__bcEsc(st.phone || '-')}</div>
          <div><b>ठेगाना:</b> ${__bcEsc(translateAddressToNepali(st.address || '-'))}</div>
        </div>
        <div>${renderBarcodeSvg(st.idNo, 44, true)}</div>
      </div>

      <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
        <div class="rounded border p-2"><div>Yearly Fee</div><b class="text-sm">${fmtNpr(info.fees.yearlyFee)}</b></div>
        <div class="rounded border border-emerald-300 bg-emerald-50 p-2"><div>Paid</div><b class="text-sm text-emerald-800">${fmtNpr(info.fees.paid)}</b></div>
        <div class="rounded border border-rose-300 bg-rose-50 p-2"><div>Due</div><b class="text-sm text-rose-800">${fmtNpr(info.fees.due)}</b></div>
        <div class="rounded border border-blue-300 bg-blue-50 p-2"><div>Attendance (P/A)</div><b class="text-sm text-blue-900">${info.att.present} / ${info.att.absent}</b></div>
      </div>

      <div>
        <div class="font-extrabold mb-1">Fee Payment Receipts (${pays.length})</div>
        <table class="w-full border-collapse border border-slate-300">
          <thead class="bg-pink-50"><tr><th class="border p-1.5 text-start">Receipt</th><th class="border p-1.5 text-start">Date</th><th class="border p-1.5 text-start">Category / Mode</th><th class="border p-1.5 text-end">Amount</th></tr></thead>
          <tbody>${pays.length ? pays.map(p => `<tr><td class="border p-1.5 font-mono">${__bcEsc(p.receiptNo)}</td><td class="border p-1.5">${__bcEsc(p.date)}</td><td class="border p-1.5">${__bcEsc(p.category || 'Fee')} (${__bcEsc(p.mode || 'Cash')})</td><td class="border p-1.5 text-end font-bold">${fmtNpr(p.amount)}</td></tr>`).join('') : `<tr><td colspan="4" class="border p-2 text-center text-slate-400">No payments recorded.</td></tr>`}</tbody>
        </table>
      </div>

      <div>
        <div class="font-extrabold mb-1">Marksheet / Exam Results ${info.marksSum ? `— ${info.marksSum.pct}% (${info.marksSum.grade})` : ''}</div>
        <table class="w-full border-collapse border border-slate-300">
          <thead class="bg-pink-50"><tr><th class="border p-1.5 text-start">Subject</th><th class="border p-1.5 text-center">Full</th><th class="border p-1.5 text-center">Pass</th><th class="border p-1.5 text-center">Obtained</th><th class="border p-1.5 text-center">Status</th></tr></thead>
          <tbody>${marks.length ? marks.map(m => `<tr><td class="border p-1.5">${__bcEsc(m.name)}</td><td class="border p-1.5 text-center">${m.full}</td><td class="border p-1.5 text-center">${m.pass}</td><td class="border p-1.5 text-center font-bold">${m.obtained === '' ? '-' : m.obtained}</td><td class="border p-1.5 text-center font-bold">${m.obtained === '' ? '-' : (Number(m.obtained) >= m.pass ? 'PASS' : 'FAIL')}</td></tr>`).join('') : `<tr><td colspan="5" class="border p-2 text-center text-slate-400">No marks entered yet.</td></tr>`}</tbody>
        </table>
      </div>
    </div>
  `;
  openPrintModal(`Full Profile — ${st.idNo}`, html, 'A4');
}

function renderFullLookupProfile(r) {
  if (!r || r.notFound) return '';
  if (r.kind !== 'student') {
    const sal = typeof getTeacherSalaryTotals === 'function' ? getTeacherSalaryTotals(r) : { totalSalary: 0, paid: 0, due: 0 };
    return `
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div class="glass-strong rounded-2xl p-4 sm:p-5 text-xs space-y-3">
          <div class="flex flex-wrap items-start justify-between gap-2">
            <div>
              <div class="text-lg font-extrabold">${__bcEsc(r.name)}</div>
              <div><b>Unique ID:</b> <span class="font-mono font-bold text-pink-900">${__bcEsc(r.idNo)}</span></div>
              <div><b>Role:</b> ${__bcEsc(r.designation)} (${__bcEsc(r.subject)}) • <b>Phone:</b> ${__bcEsc(r.phone || '-')}</div>
            </div>
            ${renderBarcodeSvg(r.idNo, 38, true)}
          </div>
          <div class="grid grid-cols-3 gap-2 text-center">
            <div class="rounded-xl border border-pink-200 bg-white/85 p-2"><div>Total</div><b>${fmtNpr(sal.totalSalary)}</b></div>
            <div class="rounded-xl border border-emerald-200 bg-emerald-50 p-2"><div>Paid</div><b class="text-emerald-800">${fmtNpr(sal.paid)}</b></div>
            <div class="rounded-xl border border-rose-200 bg-rose-50 p-2"><div>Due</div><b class="text-rose-800">${fmtNpr(sal.due)}</b></div>
          </div>
        </div>
        <div>${renderIdCard(r)}</div>
      </div>
    `;
  }

  const info = getStudentFullRecordSummary(r);
  const marks = Array.isArray(r.marks) ? r.marks : [];
  const pays = Array.isArray(r.payments) ? r.payments : [];
  return `
    <div class="space-y-4">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div class="glass-strong rounded-2xl p-4 sm:p-5 text-xs space-y-3">
          <div class="flex flex-wrap items-start justify-between gap-3">
            <div class="min-w-0 space-y-0.5">
              <div class="text-lg font-extrabold text-pink-950">${__bcEsc(r.name)}</div>
              <div><b>ID / INV No:</b> <span class="font-mono font-bold text-pink-900">${__bcEsc(r.idNo)}</span></div>
              <div><b>Class:</b> ${__bcEsc(r.cls)} (Roll ${__bcEsc(r.roll)}) • <b>Phone:</b> ${__bcEsc(r.phone || '-')}</div>
              <div><b>Parents:</b> ${__bcEsc(r.fatherName)} / ${__bcEsc(r.motherName)}</div>
              <div><b>ठेगाना:</b> ${__bcEsc(translateAddressToNepali(r.address || '-'))}</div>
            </div>
            ${renderBarcodeSvg(r.idNo, 38, true)}
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
            <div class="rounded-xl border border-pink-200 bg-white/85 p-2"><div>Yearly Fee</div><b>${fmtNpr(info.fees.yearlyFee)}</b></div>
            <div class="rounded-xl border border-emerald-200 bg-emerald-50 p-2"><div>Paid</div><b class="text-emerald-800">${fmtNpr(info.fees.paid)}</b></div>
            <div class="rounded-xl border border-rose-200 bg-rose-50 p-2"><div>Due</div><b class="text-rose-800">${fmtNpr(info.fees.due)}</b></div>
            <div class="rounded-xl border border-blue-200 bg-blue-50 p-2"><div>Attendance</div><b class="text-blue-900">P:${info.att.present} A:${info.att.absent}</b></div>
          </div>

          <div class="flex flex-wrap gap-2 text-[11px]">
            <button type="button" onclick="printFullStudentRecord(${r.id})" class="pink-btn rounded-xl px-3 py-1.5 font-bold">🖨️ Print Full Profile</button>
            <button type="button" onclick="state.resultStudentId=${r.id};navigateTo('results')" class="rounded-xl border border-pink-300 bg-white px-3 py-1.5 font-bold text-pink-900">📊 Open Marksheet</button>
            <button type="button" onclick="state.selectedStudent=state.students.find(x=>x.id===${r.id});navigateTo('fees');setTimeout(()=>{const sel=document.getElementById('fee-st-id');if(sel)sel.value='${r.id}';},0)" class="rounded-xl border border-emerald-400 bg-emerald-50 px-3 py-1.5 font-bold text-emerald-900">💰 Open Fee Ledger</button>
          </div>

          <div class="flex flex-wrap gap-2 text-[11px] text-slate-700">
            ${info.hostel ? `<span class="rounded-full bg-indigo-50 border border-indigo-200 px-2.5 py-0.5 font-semibold">🏠 Hostel: ${__bcEsc(info.hostel.building)}-${__bcEsc(info.hostel.roomNo)}</span>` : ''}
            ${info.transport ? `<span class="rounded-full bg-amber-50 border border-amber-200 px-2.5 py-0.5 font-semibold">🚌 Bus: ${__bcEsc(info.transport.busNo)}</span>` : ''}
            <span class="rounded-full bg-violet-50 border border-violet-200 px-2.5 py-0.5 font-semibold">📚 Books Issued: ${info.books.filter(b => b.status === 'Issued').length}</span>
          </div>
        </div>
        <div>${renderIdCard(r)}</div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
        <div class="glass-strong rounded-2xl p-4 space-y-2 overflow-x-auto">
          <div class="font-extrabold text-pink-950">💰 Fee Payment History (${pays.length})</div>
          <table class="w-full min-w-[340px] text-start">
            <thead class="border-b border-pink-200"><tr><th class="py-1.5 text-start">Receipt</th><th class="py-1.5 text-start">Date</th><th class="py-1.5 text-start">Mode</th><th class="py-1.5 text-end">Amount</th></tr></thead>
            <tbody class="divide-y divide-pink-100">
              ${pays.length ? pays.map(p => `<tr><td class="py-1.5 font-mono font-bold">${__bcEsc(p.receiptNo)}</td><td class="py-1.5">${__bcEsc(p.date)}</td><td class="py-1.5">${__bcEsc(p.mode || 'Cash')}</td><td class="py-1.5 text-end font-bold text-emerald-800">${fmtNpr(p.amount)}</td></tr>`).join('') : `<tr><td colspan="4" class="py-4 text-center text-slate-400">No payments yet.</td></tr>`}
            </tbody>
          </table>
        </div>

        <div class="glass-strong rounded-2xl p-4 space-y-2 overflow-x-auto">
          <div class="font-extrabold text-pink-950">📊 Marksheet Summary ${info.marksSum ? `(${info.marksSum.pct}% • ${__bcEsc(info.marksSum.grade)})` : ''}</div>
          <table class="w-full min-w-[340px] text-start">
            <thead class="border-b border-pink-200"><tr><th class="py-1.5 text-start">Subject</th><th class="py-1.5 text-center">Full</th><th class="py-1.5 text-center">Obtained</th><th class="py-1.5 text-center">Status</th></tr></thead>
            <tbody class="divide-y divide-pink-100">
              ${marks.length ? marks.map(m => `<tr><td class="py-1.5 font-semibold">${__bcEsc(m.name)}</td><td class="py-1.5 text-center">${m.full}</td><td class="py-1.5 text-center font-bold">${m.obtained === '' ? '-' : m.obtained}</td><td class="py-1.5 text-center font-bold ${m.obtained === '' ? '' : (Number(m.obtained) >= m.pass ? 'text-emerald-700' : 'text-rose-700')}">${m.obtained === '' ? '-' : (Number(m.obtained) >= m.pass ? 'PASS' : 'FAIL')}</td></tr>`).join('') : `<tr><td colspan="4" class="py-4 text-center text-slate-400">No marks entered yet.</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>

      <div class="glass-strong rounded-2xl p-4 text-xs space-y-2">
        <div class="font-extrabold text-pink-950">📈 Class Progression History</div>
        <div class="space-y-1.5">
          ${(r.classHistory || []).length ? r.classHistory.map(h => `
            <div class="flex flex-wrap justify-between gap-2 rounded-xl border border-pink-200 bg-white/80 px-3 py-2">
              <span><b>${__bcEsc(h.cls)}</b> (${__bcEsc(h.year)})</span>
              <span>${h.pct !== null && h.pct !== undefined ? `${h.pct}% (${__bcEsc(h.grade)}) • ` : ''}<b>${__bcEsc(h.status)}</b></span>
            </div>
          `).join('') : `<div class="text-slate-400">No history recorded yet.</div>`}
        </div>
      </div>
    </div>
  `;
}

function buildMarksheetPdfPayload(studentId) {
  const st = state.students.find(s => s.id === (studentId ?? state.resultStudentId)) || state.students[0];
  if (!st) return null;
  const sum = typeof computeResult === 'function' ? computeResult(st) : null;
  const term = state.examTerm || 'First Terminal';
  const isPublished = Boolean(state.examPublished && state.examPublished[term]);
  const dateStr = typeof formatDualDate === 'function' ? formatDualDate(getTodayAd()) : new Date().toISOString().slice(0, 10);
  const marks = (Array.isArray(st.marks) ? st.marks : []).map(m => {
    const pct = m.full > 0 && m.obtained !== '' ? (Number(m.obtained) / m.full) * 100 : null;
    const g = pct === null ? '-' : (Number(m.obtained) < m.pass ? 'NG' : (typeof subjectGradePoint === 'function' ? subjectGradePoint(pct).grade : '-'));
    const status = m.obtained === '' ? '-' : (Number(m.obtained) >= m.pass ? 'PASS' : 'FAIL');
    return {
      code: m.code || '-',
      name: m.name,
      full: m.full,
      pass: m.pass,
      theory: m.theory,
      practical: m.practical,
      obtained: m.obtained,
      grade: g,
      status,
    };
  });
  return {
    institution: {
      name: state.institution.name,
      address: translateAddressToNepali(state.institution.address),
      addressEn: state.institution.address,
      phone: state.institution.phone || '',
      academicYear: state.institution.academicYear || '',
      principal: state.institution.principal || 'Principal',
      logo: state.institution.logo || './my-ems-logo.png',
    },
    student: {
      idNo: st.idNo,
      name: st.name,
      cls: st.cls,
      roll: st.roll,
      fatherName: st.fatherName || '',
      motherName: st.motherName || '',
      phone: st.phone || '',
      address: translateAddressToNepali(st.address || '-'),
      addressEn: st.address || '-',
    },
    term,
    dateStr,
    isPublished,
    design: state.msDesign || 'pink',
    marks,
    summary: sum,
  };
}

const WA_COUNTRY_CODES = [
  { code: '977', label: '+977 🇳🇵 Nepal' },
  { code: '91', label: '+91 🇮🇳 India' },
  { code: '971', label: '+971 🇦🇪 UAE' },
  { code: '966', label: '+966 🇸🇦 Saudi' },
  { code: '974', label: '+974 🇶🇦 Qatar' },
  { code: '968', label: '+968 🇴🇲 Oman' },
  { code: '965', label: '+965 🇰🇼 Kuwait' },
  { code: '973', label: '+973 🇧🇭 Bahrain' },
  { code: '60', label: '+60 🇲🇾 Malaysia' },
  { code: '44', label: '+44 🇬🇧 UK' },
  { code: '1', label: '+1 🇺🇸 USA/CA' },
  { code: '880', label: '+880 🇧🇩 BD' },
  { code: '92', label: '+92 🇵🇰 PK' },
];

function __splitPhoneForWa(raw) {
  const digits = String(raw || '').replace(/[^\d]/g, '');
  if (!digits) return { countryCode: '977', localNumber: '' };
  const known = ['977', '971', '966', '974', '968', '965', '973', '880', '91', '60', '44', '92', '1'];
  for (const cc of known) {
    if (digits.startsWith(cc) && digits.length > cc.length + 5) {
      return { countryCode: cc, localNumber: digits.slice(cc.length) };
    }
  }
  return { countryCode: '977', localNumber: digits.replace(/^0+/, '') };
}

async function downloadCurrentMarksheetPdf(studentId) {
  const payload = buildMarksheetPdfPayload(studentId);
  if (!payload) return showToast('Select a student first.');
  if (!window.__MY_EMS_PDF__ || typeof window.__MY_EMS_PDF__.downloadMarksheetPdf !== 'function') {
    return showToast('PDF engine loading — please try again in a moment.');
  }
  try {
    const res = await window.__MY_EMS_PDF__.downloadMarksheetPdf(payload);
    showToast(`A4 PDF downloaded: ${res.fileName}`);
  } catch (err) {
    console.error(err);
    showToast('Could not generate PDF.');
  }
}

async function shareCurrentMarksheetWhatsApp(studentId) {
  const payload = buildMarksheetPdfPayload(studentId);
  if (!payload) return showToast('Select a student first.');
  if (!window.__MY_EMS_PDF__ || typeof window.__MY_EMS_PDF__.shareMarksheetWhatsApp !== 'function') {
    return showToast('PDF engine loading — please try again in a moment.');
  }
  try {
    const res = await window.__MY_EMS_PDF__.shareMarksheetWhatsApp(payload);
    const split = __splitPhoneForWa(res.phone || payload.student.phone);
    state.waShareInfo = {
      studentId: state.resultStudentId,
      studentName: payload.student.name,
      idNo: payload.student.idNo,
      fileName: res.fileName,
      countryCode: split.countryCode,
      localPhone: split.localNumber,
      phone: res.phone || '',
      message: res.message,
      waUrl: res.waUrl,
      shared: res.shared,
      downloaded: res.downloaded,
    };
    if (res.shared) {
      showToast(`Shared PDF via WhatsApp / Share menu!`);
    } else if (res.downloaded) {
      showToast(`PDF downloaded (${res.fileName}) — tap "Open WhatsApp" below to send.`);
    }
    render();
  } catch (err) {
    console.error(err);
    showToast('Could not prepare WhatsApp PDF share.');
  }
}

function updateWhatsAppSharePhone(val, ccOverride) {
  if (!state.waShareInfo || !window.__MY_EMS_PDF__) return;
  if (ccOverride !== undefined) state.waShareInfo.countryCode = String(ccOverride).replace(/[^\d]/g, '') || '977';
  if (val !== undefined && val !== null) {
    const rawDigits = String(val).replace(/[^\d]/g, '');
    if (val.trim().startsWith('+')) {
      const split = __splitPhoneForWa(rawDigits);
      state.waShareInfo.countryCode = split.countryCode;
      state.waShareInfo.localPhone = split.localNumber;
    } else {
      state.waShareInfo.localPhone = rawDigits.replace(/^0+/, '');
    }
  }
  const cc = state.waShareInfo.countryCode || '977';
  const local = state.waShareInfo.localPhone || '';
  const full = local ? `${cc}${local}` : '';
  state.waShareInfo.phone = full;
  state.waShareInfo.waUrl = full
    ? `https://wa.me/${full}?text=${encodeURIComponent(state.waShareInfo.message)}`
    : `https://wa.me/?text=${encodeURIComponent(state.waShareInfo.message)}`;
  const link = document.getElementById('wa-share-open-link');
  if (link) link.setAttribute('href', state.waShareInfo.waUrl);
  const preview = document.getElementById('wa-full-number-preview');
  if (preview) preview.textContent = full ? `+${full}` : `+${cc}`;
}

function renderWhatsAppSharePanel(studentId) {
  const info = state.waShareInfo;
  if (!info || info.studentId !== studentId) return '';
  const cc = info.countryCode || '977';
  const local = info.localPhone || '';
  return `
    <div class="no-print glass-strong rounded-2xl border-2 border-emerald-400 p-3 sm:p-4 text-xs space-y-2">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="font-extrabold text-emerald-900">📲 WhatsApp PDF Ready — ${__bcEsc(info.studentName)} (${__bcEsc(info.idNo)})</div>
        <button type="button" onclick="state.waShareInfo=null;render()" class="rounded-lg border border-slate-300 bg-white px-2 py-0.5 font-bold text-slate-700">✕</button>
      </div>
      <div class="text-slate-700">
        ${info.shared
          ? 'PDF shared directly through your device share menu.'
          : `<b>${__bcEsc(info.fileName)}</b> is downloaded. Select Country Code + WhatsApp number, then tap <b>Open WhatsApp</b> (preview: <b id="wa-full-number-preview" class="font-mono">+${__bcEsc(cc + local)}</b>).`}
      </div>
      <div class="flex flex-wrap items-center gap-2">
        <select onchange="updateWhatsAppSharePhone(undefined, this.value)" aria-label="Country Code" class="glass-input rounded-xl px-2.5 py-2 font-bold">
          ${WA_COUNTRY_CODES.map(c => `<option value="${c.code}" ${c.code === cc ? 'selected' : ''}>${c.label}</option>`).join('')}
        </select>
        <input type="tel" value="${__bcEsc(local)}" oninput="updateWhatsAppSharePhone(this.value)" placeholder="98XXXXXXXX" class="glass-input flex-1 min-w-[140px] rounded-xl px-3 py-2 font-mono" />
        <a id="wa-share-open-link" href="${__bcEsc(info.waUrl)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 font-bold text-white shadow hover:bg-emerald-700">
          📲 Open WhatsApp
        </a>
      </div>
    </div>
  `;
}

function getStudentBirthdays(maxDays = 30) {
  const todayStr = typeof getTodayAd === 'function' ? getTodayAd() : new Date().toISOString().slice(0, 10);
  const tm = String(todayStr).match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!tm) return { today: [], upcoming: [] };
  const ty = Number(tm[1]), tmo = Number(tm[2]), td = Number(tm[3]);
  const todayDate = new Date(Date.UTC(ty, tmo - 1, td));
  const isLeap = (y) => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;

  const todayList = [];
  const upcomingList = [];
  for (const s of (state.students || [])) {
    if (!s || s.archived) continue;
    const raw = String(s.dob || '').trim();
    const m = raw.match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (!m) continue;
    const by = Number(m[1]), bmo = Number(m[2]);
    let bd = Number(m[3]);
    if (bmo < 1 || bmo > 12 || bd < 1 || bd > 31) continue;

    let nextYear = ty;
    let dayThisYear = (bmo === 2 && bd === 29 && !isLeap(nextYear)) ? 28 : bd;
    let nextBday = new Date(Date.UTC(nextYear, bmo - 1, dayThisYear));
    if (nextBday < todayDate) {
      nextYear = ty + 1;
      dayThisYear = (bmo === 2 && bd === 29 && !isLeap(nextYear)) ? 28 : bd;
      nextBday = new Date(Date.UTC(nextYear, bmo - 1, dayThisYear));
    }
    const diffDays = Math.round((nextBday.getTime() - todayDate.getTime()) / 86400000);
    const turningAge = Math.max(0, nextYear - by);
    const entry = { student: s, daysLeft: diffDays, turningAge, dob: raw };
    if (diffDays === 0) todayList.push(entry);
    else if (diffDays > 0 && diffDays <= maxDays) upcomingList.push(entry);
  }
  upcomingList.sort((a, b) => a.daysLeft - b.daysLeft);
  return { today: todayList, upcoming: upcomingList };
}

function openStudentFromBirthday(studentId) {
  const st = (state.students || []).find(s => s.id === studentId);
  if (!st) return;
  state.lookupQuery = st.idNo;
  state.lookupResult = st;
  state.tab = 'lookup';
  render();
}

function renderBirthdayDashboardCard() {
  const { today, upcoming } = getStudentBirthdays(30);
  const title = state.lang === 'ne' ? 'जन्मदिन (Birthdays)' : 'Student Birthdays';
  const emptyMsg = state.lang === 'ne' ? 'आज वा आगामी ३० दिनमा कुनै विद्यार्थीको जन्मदिन छैन।' : 'No student birthdays today or in the next 30 days.';
  return `
    <div class="glass-strong rounded-3xl p-4 sm:p-5 border border-amber-300/80 space-y-3 text-xs">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex items-center gap-2">
          <span class="text-lg">🎂</span>
          <h3 class="font-extrabold text-pink-950 text-sm">${title}</h3>
          ${today.length ? `<span class="rounded-full bg-amber-100 border border-amber-400 px-2.5 py-0.5 text-[11px] font-extrabold text-amber-900">${today.length} Today</span>` : ''}
        </div>
        <span class="text-[11px] text-pink-900/65">${upcoming.length} upcoming (30 days)</span>
      </div>

      ${(!today.length && !upcoming.length) ? `<div class="rounded-2xl bg-white/70 border border-pink-100 py-3 px-4 text-center text-pink-900/60">${emptyMsg}</div>` : `
        ${today.length ? `
          <div class="space-y-2">
            <div class="font-extrabold text-amber-900">🎉 ${state.lang === 'ne' ? 'आज जन्मदिन भएका विद्यार्थी' : "Today's Birthdays"}</div>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
              ${today.map(({ student: s, turningAge, dob }) => `
                <button type="button" onclick="openStudentFromBirthday(${s.id})" class="text-start rounded-2xl border-2 border-amber-400 bg-gradient-to-r from-amber-50 via-white to-pink-50 p-3 flex items-center gap-3 hover:shadow transition">
                  <div class="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-amber-400 bg-white text-lg font-bold">
                    ${s.photo ? `<img src="${__bcEsc(s.photo)}" class="h-full w-full object-cover" />` : '🎂'}
                  </div>
                  <div class="min-w-0">
                    <div class="font-extrabold text-pink-950 truncate">${__bcEsc(s.name)}</div>
                    <div class="text-[11px] text-slate-700">${__bcEsc(s.cls)} • Turning <b>${turningAge}</b></div>
                    <div class="text-[10px] text-slate-600 truncate">Father: ${__bcEsc(s.fatherName || '-')} • ${__bcEsc(dob)}</div>
                  </div>
                </button>
              `).join('')}
            </div>
          </div>
        ` : ''}
        ${upcoming.length ? `
          <div class="space-y-1.5">
            <div class="font-bold text-pink-900">🎈 ${state.lang === 'ne' ? 'आगामी जन्मदिन (३० दिनभित्र)' : 'Upcoming Birthdays'}</div>
            <div class="flex flex-wrap gap-2">
              ${upcoming.slice(0, 8).map(({ student: s, daysLeft, turningAge, dob }) => `
                <button type="button" onclick="openStudentFromBirthday(${s.id})" class="rounded-xl border border-pink-200 bg-white/85 px-3 py-1.5 flex items-center gap-2 hover:bg-pink-50">
                  <span class="font-extrabold text-pink-950">${__bcEsc(s.name)}</span>
                  <span class="text-[10px] text-slate-600">(${__bcEsc(s.cls)})</span>
                  <span class="rounded-full bg-pink-100 px-2 py-0.5 text-[10px] font-bold text-pink-800">${daysLeft === 1 ? 'Tomorrow' : `In ${daysLeft}d`} • Age ${turningAge}</span>
                  <span class="hidden sm:inline text-[10px] font-mono text-slate-500">${__bcEsc(dob)}</span>
                </button>
              `).join('')}
            </div>
          </div>
        ` : ''}
      `}
    </div>
  `;
}

function onIdCardPhotoPick(input, studentId) {
  const file = input && input.files && input.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const st = (state.students || []).find(s => s.id === studentId);
    if (!st) return;
    st.photo = String(reader.result || '');
    if (typeof autoSaveState === 'function') autoSaveState();
    showToast('Photo updated on ID Card!');
    render();
  };
  reader.readAsDataURL(file);
}

function saveIdCardInlineEdit(e, studentId) {
  e.preventDefault();
  const st = (state.students || []).find(s => s.id === studentId);
  if (!st) return showToast('Student not found.');
  const name = (document.getElementById('idc-name')?.value || '').trim();
  if (!name) return showToast('Student Name cannot be empty.');
  st.name = name;
  st.cls = (document.getElementById('idc-cls')?.value || st.cls).trim();
  st.roll = (document.getElementById('idc-roll')?.value || st.roll).trim();
  st.fatherName = (document.getElementById('idc-father')?.value || '').trim() || '-';
  st.motherName = (document.getElementById('idc-mother')?.value || '').trim() || '-';
  st.guardian = st.fatherName !== '-' ? st.fatherName : st.guardian;
  st.dob = (document.getElementById('idc-dob')?.value || '').trim();
  st.bloodGroup = (document.getElementById('idc-blood')?.value || '').trim();
  st.section = (document.getElementById('idc-section')?.value || '').trim();
  st.phone = (document.getElementById('idc-phone')?.value || '').trim() || '-';
  st.address = (document.getElementById('idc-addr')?.value || '').trim() || st.address;
  st.issueDate = (document.getElementById('idc-issue')?.value || st.issueDate).trim();
  st.expiryDate = (document.getElementById('idc-expiry')?.value || st.expiryDate).trim();
  state.selectedStudent = st;
  state.idCardEditorOpen = false;
  if (typeof logAudit === 'function') logAudit('EDIT_ID_CARD', 'students', `Updated ID card: ${st.name} (${st.idNo})`);
  if (typeof autoSaveState === 'function') autoSaveState();
  showToast(`ID Card updated: ${st.name} (${st.idNo})`);
  render();
}

function renderIdCardInlineEditor(st) {
  const classes = typeof getClasses === 'function' ? getClasses() : [st.cls];
  return `
    <form onsubmit="saveIdCardInlineEdit(event, ${st.id})" class="no-print rounded-2xl border-2 border-pink-300 bg-white/95 p-4 text-xs space-y-3 shadow-inner">
      <div class="font-extrabold text-pink-950">✏️ Edit ID Card Details — <span class="font-mono">${__bcEsc(st.idNo)}</span></div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
        <label class="block"><span class="font-bold text-slate-700">Student Name *</span>
          <input id="idc-name" required value="${__bcEsc(st.name || '')}" class="glass-input mt-1 w-full rounded-xl px-3 py-2 font-bold" />
        </label>
        <label class="block"><span class="font-bold text-slate-700">Father Name</span>
          <input id="idc-father" value="${__bcEsc(st.fatherName === '-' ? '' : (st.fatherName || ''))}" class="glass-input mt-1 w-full rounded-xl px-3 py-2" />
        </label>
        <label class="block"><span class="font-bold text-slate-700">Mother Name</span>
          <input id="idc-mother" value="${__bcEsc(st.motherName === '-' ? '' : (st.motherName || ''))}" class="glass-input mt-1 w-full rounded-xl px-3 py-2" />
        </label>
        <label class="block"><span class="font-bold text-slate-700">Date of Birth (DOB)</span>
          <input id="idc-dob" type="date" value="${__bcEsc(st.dob || '')}" class="glass-input mt-1 w-full rounded-xl px-3 py-2" />
        </label>
        <label class="block"><span class="font-bold text-slate-700">Class</span>
          <select id="idc-cls" class="glass-input mt-1 w-full rounded-xl px-3 py-2 font-bold">
            ${classes.map(c => `<option value="${__bcEsc(c)}" ${c === st.cls ? 'selected' : ''}>${__bcEsc(c)}</option>`).join('')}
          </select>
        </label>
        <label class="block"><span class="font-bold text-slate-700">Roll No</span>
          <input id="idc-roll" value="${__bcEsc(st.roll || '')}" class="glass-input mt-1 w-full rounded-xl px-3 py-2" />
        </label>
        <label class="block"><span class="font-bold text-slate-700">Section (Optional)</span>
          <input id="idc-section" value="${__bcEsc(st.section || '')}" placeholder="A / B" class="glass-input mt-1 w-full rounded-xl px-3 py-2" />
        </label>
        <label class="block"><span class="font-bold text-slate-700">Blood Group (Optional)</span>
          <select id="idc-blood" class="glass-input mt-1 w-full rounded-xl px-3 py-2 font-bold">
            <option value="">-- Optional --</option>
            ${['A+','A-','B+','B-','AB+','AB-','O+','O-'].map(bg => `<option value="${bg}" ${st.bloodGroup===bg?'selected':''}>${bg}</option>`).join('')}
          </select>
        </label>
        <label class="block"><span class="font-bold text-slate-700">Phone (WhatsApp)</span>
          <input id="idc-phone" type="tel" value="${__bcEsc(st.phone === '-' ? '' : (st.phone || ''))}" class="glass-input mt-1 w-full rounded-xl px-3 py-2 font-mono" />
        </label>
        <label class="block"><span class="font-bold text-slate-700">Issue Date</span>
          <input id="idc-issue" type="date" value="${__bcEsc(st.issueDate || '')}" class="glass-input mt-1 w-full rounded-xl px-3 py-2" />
        </label>
        <label class="block"><span class="font-bold text-slate-700">Expiry Date</span>
          <input id="idc-expiry" type="date" value="${__bcEsc(st.expiryDate || '')}" class="glass-input mt-1 w-full rounded-xl px-3 py-2" />
        </label>
        <label class="block sm:col-span-2"><span class="font-bold text-slate-700">Address (नेपाली वा English)</span>
          <input id="idc-addr" value="${__bcEsc(st.address || '')}" class="glass-input mt-1 w-full rounded-xl px-3 py-2" />
        </label>
        <label class="block"><span class="font-bold text-slate-700">Change Photo</span>
          <input type="file" accept="image/*" onchange="onIdCardPhotoPick(this, ${st.id})" class="mt-1 block w-full text-[11px]" />
        </label>
      </div>
      <div class="flex flex-wrap items-center gap-2 pt-1">
        <button type="submit" class="pink-btn rounded-xl px-5 py-2 font-bold">✓ Save ID Card</button>
        <button type="button" onclick="state.idCardEditorOpen=false;render()" class="rounded-xl border border-slate-300 bg-white px-4 py-2 font-bold text-slate-700">Cancel</button>
        <button type="button" onclick="startEditStudent(${st.id})" class="rounded-xl border border-pink-300 bg-pink-50 px-4 py-2 font-bold text-pink-900">Full Admission Edit →</button>
      </div>
    </form>
  `;
}



