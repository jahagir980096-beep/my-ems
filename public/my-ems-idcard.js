/* MY EMS — Zebra CR80 PVC ID Card Printing System (Front-Only + Scannable Zebra Code-128B Barcode)
 * Standard CR80: 85.60 mm x 53.98 mm (Landscape default / Portrait optional) • 300 DPI • 100% Actual Size
 * Earlier MY EMS gradient card design • Front side only (no Back side) • Scannable Zebra Barcode • Zero QR Code.
 */

const CR80_STORAGE_KEY = 'my_ems_zebra_settings_v1';

const ZEBRA_PRINTER_PROFILES = [
  'Zebra ZC100 (PVC Card Printer)',
  'Zebra ZC300 (PVC Card Printer)',
  'Zebra ZC350 (PVC Card Printer)',
  'Zebra ZXP Series 3',
  'Zebra ZXP Series 7',
  'Zebra ZXP Series 9',
  'Generic CR80 PVC Card Printer',
  'Save as CR80 PDF (300 DPI)',
];

function getDefaultZebraSettings() {
  return {
    printerModel: 'Zebra ZC300 (PVC Card Printer)',
    orientation: 'landscape',
    side: 'front',
    density: 9,
    contrast: 0,
    offsetX: 0,
    offsetY: 0,
    settingsOpen: false,
    bulkOpen: false,
    bulkTarget: 'ALL_STUDENTS',
  };
}

function getZebraSettings() {
  const def = getDefaultZebraSettings();
  try {
    const raw = localStorage.getItem(CR80_STORAGE_KEY);
    if (!raw) return def;
    const parsed = JSON.parse(raw);
    return { ...def, ...parsed, side: 'front' };
  } catch {
    return def;
  }
}

function saveZebraSettings(patch) {
  const cur = getZebraSettings();
  const next = { ...cur, ...patch, side: 'front' };
  try {
    localStorage.setItem(CR80_STORAGE_KEY, JSON.stringify(next));
  } catch {
    if (typeof showToast === 'function') showToast('Could not save printer settings (storage full).');
  }
  return next;
}

function __idEsc(v) {
  return String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function __idThemePalette(obj) {
  const designId = obj.kind === 'student' ? state.studentCardDesign : state.teacherCardDesign;
  const map = {
    pink:    { hdr1: '#db2777', hdr2: '#f43f5e', border: '#f472b6', bg1: '#ffffff', bg2: '#fdf2f8', bg3: '#ffe4e6', text: '#831843', photoBorder: '#f9a8d4' },
    royal:   { hdr1: '#4c1d95', hdr2: '#7e22ce', border: '#7c3aed', bg1: '#fffbeb', bg2: '#ffffff', bg3: '#ede9fe', text: '#4c1d95', photoBorder: '#a78bfa' },
    clean:   { hdr1: '#0f172a', hdr2: '#334155', border: '#1e293b', bg1: '#ffffff', bg2: '#f8fafc', bg3: '#f1f5f9', text: '#0f172a', photoBorder: '#94a3b8' },
    emerald: { hdr1: '#065f46', hdr2: '#0d9488', border: '#059669', bg1: '#ecfdf5', bg2: '#ffffff', bg3: '#ccfbf1', text: '#065f46', photoBorder: '#34d399' },
    navy:    { hdr1: '#172554', hdr2: '#1d4ed8', border: '#1e40af', bg1: '#ffffff', bg2: '#eff6ff', bg3: '#dbeafe', text: '#1e3a8a', photoBorder: '#60a5fa' },
    crimson: { hdr1: '#7f1d1d', hdr2: '#be123c', border: '#b91c1c', bg1: '#ffffff', bg2: '#fef2f2', bg3: '#ffedd5', text: '#881337', photoBorder: '#fca5a5' },
    amber:   { hdr1: '#b45309', hdr2: '#ca8a04', border: '#d97706', bg1: '#fffbeb', bg2: '#ffffff', bg3: '#fef9c3', text: '#92400e', photoBorder: '#fcd34d' },
    indigo:  { hdr1: '#3730a3', hdr2: '#0284c7', border: '#6366f1', bg1: '#eef2ff', bg2: '#ffffff', bg3: '#e0f2fe', text: '#312e81', photoBorder: '#818cf8' },
    madrasa: { hdr1: '#14532d', hdr2: '#047857', border: '#15803d', bg1: '#f0fdf4', bg2: '#ffffff', bg3: '#d1fae5', text: '#14532d', photoBorder: '#4ade80' },
    fuchsia: { hdr1: '#86198f', hdr2: '#db2777', border: '#c026d3', bg1: '#fdf4ff', bg2: '#ffffff', bg3: '#fce7f3', text: '#701a75', photoBorder: '#e879f9' },
    cyan:    { hdr1: '#155e75', hdr2: '#2563eb', border: '#0891b2', bg1: '#ecfeff', bg2: '#ffffff', bg3: '#eff6ff', text: '#164e63', photoBorder: '#22d3ee' },
    bronze:  { hdr1: '#292524', hdr2: '#92400e', border: '#57534e', bg1: '#fafaf9', bg2: '#ffffff', bg3: '#fef3c7', text: '#44403c', photoBorder: '#a8a29e' },
  };
  return map[designId] || map.pink;
}

function __buildCr80CardData(obj) {
  const dobBs = obj.kind === 'student' && obj.dob && typeof adToBs === 'function' ? (adToBs(obj.dob) || '') : '';
  const neAddr = typeof translateAddressToNepali === 'function'
    ? translateAddressToNepali(obj.address || state.institution.address || '')
    : (obj.address || state.institution.address || '');
  return {
    kind: obj.kind === 'teacher' ? 'teacher' : obj.kind === 'staff' ? 'staff' : 'student',
    idNo: String(obj.idNo || ''),
    admissionNo: String(obj.admissionNo || obj.idNo || ''),
    name: String(obj.name || ''),
    photo: obj.photo || '',
    cls: obj.cls || '',
    section: obj.section || '',
    roll: obj.roll || '',
    dob: obj.dob || '',
    dobBs,
    bloodGroup: obj.bloodGroup || '',
    academicSession: state.institution.academicYear || '',
    fatherName: obj.fatherName || obj.guardian || '',
    parentContact: obj.phone || '',
    address: neAddr,
    designation: obj.designation || '',
    department: obj.department || obj.subject || '',
    phone: obj.phone || '',
    joinDate: obj.joinDate || '',
    issueDate: obj.issueDate || '',
    expiryDate: obj.expiryDate || '',
  };
}

function __buildCr80SchoolInfo() {
  const neSchoolAddr = typeof translateAddressToNepali === 'function'
    ? translateAddressToNepali(state.institution.address || '')
    : (state.institution.address || '');
  return {
    name: state.institution.name || 'School',
    address: neSchoolAddr,
    phone: state.institution.phone || '',
    logo: state.institution.logo || './my-ems-logo.png',
    principal: state.institution.principal || 'Principal',
  };
}

function __cr80CssFilter(s) {
  const brightness = Math.max(0.75, Math.min(1.25, 1 + (9 - (Number(s.density) || 9)) * 0.025));
  const contrast = Math.max(0.7, Math.min(1.4, 1 + (Number(s.contrast) || 0) / 100));
  return `brightness(${brightness.toFixed(3)}) contrast(${contrast.toFixed(3)})`;
}

function __renderCr80BarcodeHtml(idNo, isLand) {
  if (typeof renderBarcodeSvg === 'function') {
    const h = isLand ? 24 : 30;
    const raw = renderBarcodeSvg(idNo, h, true);
    return `<div style="display:flex;justify-content:center;width:100%;">${raw
      .replace('max-w-[260px]', '')
      .replace('px-2 py-1', 'px-1.5 py-0.5')
      .replace('rounded-lg', 'rounded')
      .replace('<svg ', `<svg style="display:block;height:${isLand ? '8.5mm' : '10.5mm'};width:auto;max-width:${isLand ? '68mm' : '46mm'};shape-rendering:crispEdges;" `)}</div>`;
  }
  return `<div style="font-family:monospace;font-weight:800;font-size:6.5pt;text-align:center;">${__idEsc(idNo)}</div>`;
}

function renderCr80CardFront(obj, opts) {
  const s = opts || getZebraSettings();
  const c = __buildCr80CardData(obj);
  const sch = __buildCr80SchoolInfo();
  const pal = __idThemePalette(obj);
  const isLand = s.orientation !== 'portrait';
  const wMm = isLand ? 85.6 : 53.98;
  const hMm = isLand ? 53.98 : 85.6;
  const roleBadge = c.kind === 'student' ? 'STUDENT ID CARD' : c.kind === 'teacher' ? 'TEACHER ID CARD' : 'STAFF ID CARD';

  return `
    <div class="cr80-card cr80-front" style="width:${wMm}mm;height:${hMm}mm;max-width:100%;background:linear-gradient(135deg,${pal.bg1} 0%,${pal.bg2} 55%,${pal.bg3} 100%);border:0.55mm solid ${pal.border};border-radius:3.18mm;overflow:hidden;box-sizing:border-box;display:flex;flex-direction:column;font-family:'Noto Sans Devanagari','Segoe UI',Arial,sans-serif;filter:${__cr80CssFilter(s)};color:#0f172a;position:relative;flex-shrink:0;box-shadow:0 8px 24px rgba(15,23,42,0.12);">
      <!-- Earlier MY EMS Gradient Header -->
      <div style="background:linear-gradient(90deg,${pal.hdr1},${pal.hdr2});color:#fff;padding:${isLand ? '1.8mm 2.8mm' : '2.4mm 2.2mm'};display:flex;${isLand ? 'flex-direction:row;align-items:center;gap:2mm;' : 'flex-direction:column;align-items:center;text-align:center;gap:0.8mm;'}flex-shrink:0;">
        <img src="${__idEsc(sch.logo)}" alt="Logo" style="width:${isLand ? '7.8mm' : '9.5mm'};height:${isLand ? '7.8mm' : '9.5mm'};border-radius:50%;background:#fff;object-fit:contain;padding:0.35mm;flex-shrink:0;" />
        <div style="min-width:0;${isLand ? 'flex:1;text-align:center;padding-right:4mm;' : 'width:100%;'}">
          <div style="font-size:${isLand ? '8.6pt' : '7.8pt'};font-weight:800;line-height:1.12;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${__idEsc(sch.name)}</div>
          <div style="font-size:${isLand ? '5.2pt' : '5pt'};opacity:0.95;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${__idEsc(sch.address)}${sch.phone ? ` • ${__idEsc(sch.phone)}` : ''}</div>
          <div style="display:inline-block;margin-top:0.5mm;background:rgba(255,255,255,0.24);border-radius:999px;padding:0.25mm 2.2mm;font-size:4.9pt;font-weight:800;letter-spacing:0.35px;text-transform:uppercase;">${roleBadge}</div>
        </div>
      </div>

      <!-- Card Body (Earlier Design Style fitted cleanly to CR80) -->
      <div style="flex:1;padding:${isLand ? '1.8mm 2.6mm 1.3mm' : '2.2mm 2.6mm 1.6mm'};display:flex;flex-direction:column;justify-content:space-between;min-height:0;">
        <div style="display:flex;${isLand ? 'flex-direction:row;gap:2.4mm;align-items:flex-start;' : 'flex-direction:column;align-items:center;gap:1.6mm;'}">
          <div style="width:${isLand ? '15.2mm' : '18.5mm'};height:${isLand ? '19mm' : '22mm'};border:0.5mm solid ${pal.photoBorder};border-radius:2.2mm;background:#fff;overflow:hidden;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
            ${c.photo ? `<img src="${__idEsc(c.photo)}" alt="Photo" style="width:100%;height:100%;object-fit:cover;" />` : `<span style="font-size:5.5pt;font-weight:800;color:${pal.border};">PHOTO</span>`}
          </div>
          <div style="min-width:0;${isLand ? 'flex:1;' : 'width:100%;'}font-size:${isLand ? '5.7pt' : '6pt'};line-height:1.34;">
            <div style="font-size:${isLand ? '8.4pt' : '8.2pt'};font-weight:800;color:#0f172a;${isLand ? '' : 'text-align:center;'}white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${__idEsc(c.name)}</div>
            <div style="font-family:monospace;font-size:${isLand ? '5.6pt' : '5.8pt'};font-weight:800;color:${pal.text};${isLand ? '' : 'text-align:center;margin-bottom:0.6mm;'}">ID / INV: ${__idEsc(c.idNo)}</div>
            ${c.kind === 'student' ? `
              <div><b>Class:</b> ${__idEsc(c.cls)}${c.section ? ` (${__idEsc(c.section)})` : ''} | <b>Roll:</b> ${__idEsc(c.roll)}${c.bloodGroup ? ` | <b style="color:#b91c1c;">${__idEsc(c.bloodGroup)}</b>` : ''}</div>
              <div style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;"><b>Father:</b> ${__idEsc(c.fatherName || '-')}</div>
              <div><b>DOB:</b> ${__idEsc(c.dob || '-')}${c.dobBs ? ` (${__idEsc(c.dobBs)} BS)` : ''}</div>
              <div style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;"><b>ठेगाना:</b> ${__idEsc(c.address || '-')}</div>
            ` : `
              <div><b>${__idEsc(c.designation || 'Teacher')}</b> (${__idEsc(c.department || '-')})</div>
              <div><b>Phone:</b> ${__idEsc(c.phone || '-')}</div>
              <div><b>Joining:</b> ${__idEsc(c.joinDate || '-')}</div>
            `}
          </div>
        </div>

        <div style="border-top:0.25mm solid ${pal.photoBorder};padding-top:0.8mm;display:flex;align-items:center;justify-content:space-between;font-size:5.1pt;">
          <div><b>${c.kind === 'teacher' ? 'Joining' : 'Issue'}:</b> ${__idEsc(c.kind === 'teacher' ? c.joinDate : c.issueDate)}</div>
          ${c.parentContact && c.kind === 'student' ? `<div><b>Call:</b> ${__idEsc(c.parentContact)}</div>` : ''}
          <div><b>Expiry:</b> <span style="font-weight:800;color:#be123c;">${__idEsc(c.expiryDate || '-')}</span></div>
        </div>

        <!-- Scannable Zebra Code-128B Barcode at Bottom (NO QR Code) -->
        <div style="border-top:0.25mm solid ${pal.photoBorder};padding-top:0.9mm;text-align:center;">
          ${__renderCr80BarcodeHtml(c.idNo, isLand)}
        </div>
      </div>
    </div>
  `;
}

function renderCr80CalibrationCard(opts) {
  const s = opts || getZebraSettings();
  const isLand = s.orientation !== 'portrait';
  const wMm = isLand ? 85.6 : 53.98;
  const hMm = isLand ? 53.98 : 85.6;
  return `
    <div style="width:${wMm}mm;height:${hMm}mm;background:#fff;border:0.5mm solid #000;box-sizing:border-box;position:relative;display:flex;align-items:center;justify-content:center;text-align:center;font-family:Arial,sans-serif;padding:4mm;">
      <div style="position:absolute;inset:2.5mm;border:0.35mm dashed #be185d;"></div>
      <div style="position:absolute;left:50%;top:0;bottom:0;border-left:0.25mm solid #0284c7;"></div>
      <div style="position:absolute;top:50%;left:0;right:0;border-top:0.25mm solid #0284c7;"></div>
      <div style="position:relative;background:rgba(255,255,255,0.92);padding:1.5mm 2.5mm;font-size:6.2pt;line-height:1.4;">
        <div style="font-weight:800;font-size:7pt;">MY EMS — ZEBRA CR80 TEST PRINT</div>
        <div style="font-family:monospace;font-weight:700;">${wMm.toFixed(2)} × ${hMm.toFixed(2)} mm • 300 DPI</div>
        <div style="font-family:monospace;">Density: ${s.density} • X: ${s.offsetX}mm • Y: ${s.offsetY}mm</div>
        <div style="font-size:5pt;color:#475569;">Scale 100% (Actual Size) • Check equal margins</div>
      </div>
    </div>
  `;
}

function __openCr80HtmlPrint(pagesHtml, s, title) {
  const isLand = s.orientation !== 'portrait';
  const wMm = isLand ? 85.6 : 53.98;
  const hMm = isLand ? 53.98 : 85.6;
  const html = `<!doctype html><html><head><meta charset="utf-8"><title>${__idEsc(title || 'CR80 ID Card')}</title>
    <style>
      @page { size: ${wMm}mm ${hMm}mm; margin: 0; }
      * { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
      html, body { margin: 0; padding: 0; background: #fff; }
      .cr80-page { width: ${wMm}mm; height: ${hMm}mm; page-break-after: always; break-after: page; overflow: hidden; display: flex; align-items: center; justify-content: center; }
      .cr80-page:last-child { page-break-after: auto; break-after: auto; }
      .cr80-card { box-shadow: none !important; border-radius: 0 !important; }
      .cr80-front-wrap { transform: translate(${Number(s.offsetX) || 0}mm, ${Number(s.offsetY) || 0}mm); }
    </style></head><body>${pagesHtml}<script>setTimeout(()=>window.print(),300)<\/script></body></html>`;
  const w = window.open('', '_blank', 'width=640,height=480');
  if (w) {
    w.document.write(html);
    w.document.close();
  } else {
    showToast('Popup blocked — use "CR80 PDF (300 DPI)" button for exact printing.');
  }
}

function printCr80SingleCard(kind, id) {
  const s = getZebraSettings();
  const pool = kind === 'teacher' ? state.teachers : state.students;
  const obj = (pool || []).find(x => x.id === id);
  if (!obj) return showToast('Record not found.');
  const pages = `<div class="cr80-page"><div class="cr80-front-wrap">${renderCr80CardFront(obj, s)}</div></div>`;
  __openCr80HtmlPrint(pages, s, `CR80 ${obj.idNo}`);
}

function printCr80TestCard() {
  const s = getZebraSettings();
  const pages = `<div class="cr80-page"><div class="cr80-front-wrap">${renderCr80CalibrationCard(s)}</div></div>`;
  __openCr80HtmlPrint(pages, s, 'Zebra CR80 Test Print');
}

async function exportCr80SinglePdf(kind, id) {
  if (!window.__MY_EMS_CR80_PDF__) return showToast('PDF engine loading — please retry in a moment.');
  const s = getZebraSettings();
  const pool = kind === 'teacher' ? state.teachers : state.students;
  const obj = (pool || []).find(x => x.id === id);
  if (!obj) return showToast('Record not found.');
  const pal = __idThemePalette(obj);
  const eff = { ...s, side: 'front', theme: pal };
  const { doc, fileName } = await window.__MY_EMS_CR80_PDF__.generateCr80Pdf([__buildCr80CardData(obj)], __buildCr80SchoolInfo(), eff);
  doc.save(fileName);
  showToast(`CR80 300 DPI PDF saved: ${fileName}`);
}

async function exportCr80TestPdf() {
  if (!window.__MY_EMS_CR80_PDF__) return showToast('PDF engine loading — please retry in a moment.');
  const s = getZebraSettings();
  const { doc, fileName } = await window.__MY_EMS_CR80_PDF__.generateCr80TestCardPdf(s);
  doc.save(fileName);
  showToast(`Test calibration PDF saved: ${fileName}`);
}

function __getBulkCardList(target) {
  if (target === 'ALL_TEACHERS') return state.teachers || [];
  if (target === 'ALL_STUDENTS') return state.students || [];
  if (String(target).startsWith('CLS:')) {
    const cls = String(target).slice(4);
    return (state.students || []).filter(st => st.cls === cls);
  }
  return state.students || [];
}

function printCr80BulkCards() {
  const s = getZebraSettings();
  const list = __getBulkCardList(s.bulkTarget);
  if (!list.length) return showToast('No records found for selected bulk batch.');
  let pages = '';
  for (const obj of list) {
    pages += `<div class="cr80-page"><div class="cr80-front-wrap">${renderCr80CardFront(obj, s)}</div></div>`;
  }
  __openCr80HtmlPrint(pages, s, `Bulk CR80 (${list.length})`);
}

async function exportCr80BulkPdf() {
  if (!window.__MY_EMS_CR80_PDF__) return showToast('PDF engine loading — please retry in a moment.');
  const s = getZebraSettings();
  const list = __getBulkCardList(s.bulkTarget);
  if (!list.length) return showToast('No records found for selected bulk batch.');
  const pal = __idThemePalette(list[0]);
  const eff = { ...s, side: 'front', theme: pal };
  const { doc, fileName } = await window.__MY_EMS_CR80_PDF__.generateCr80Pdf(list.map(__buildCr80CardData), __buildCr80SchoolInfo(), eff);
  doc.save(fileName);
  showToast(`Bulk CR80 PDF saved (${list.length} cards): ${fileName}`);
}

function renderCr80IdCardModule(obj) {
  const s = getZebraSettings();
  const kindKey = obj.kind === 'teacher' ? 'teacher' : 'student';
  const classes = typeof getClasses === 'function' ? getClasses() : [];
  const bulkCount = __getBulkCardList(s.bulkTarget).length;

  return `
    <div class="space-y-3">
      <!-- Zebra PVC Card Printer Toolbar (Front-Only CR80 + Zebra Barcode) -->
      <div class="no-print rounded-2xl border border-pink-200 bg-white/85 p-3 text-xs space-y-2.5">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex flex-wrap items-center gap-1.5">
            <span class="rounded-lg bg-slate-900 px-2 py-1 text-[10px] font-bold text-white">CR80 85.60×53.98 mm • 300 DPI</span>
            <select onchange="saveZebraSettings({orientation:this.value});render()" aria-label="Card Orientation" class="glass-input rounded-lg px-2 py-1 font-bold">
              <option value="landscape" ${s.orientation!=='portrait'?'selected':''}>Landscape (Default)</option>
              <option value="portrait" ${s.orientation==='portrait'?'selected':''}>Portrait</option>
            </select>
          </div>
          <div class="flex flex-wrap items-center gap-1.5">
            <button type="button" onclick="saveZebraSettings({settingsOpen:!getZebraSettings().settingsOpen,bulkOpen:false});render()" class="rounded-lg border border-pink-300 bg-white px-2.5 py-1 font-bold text-pink-900">⚙️ Zebra Setup</button>
            <button type="button" onclick="saveZebraSettings({bulkOpen:!getZebraSettings().bulkOpen,settingsOpen:false});render()" class="rounded-lg border border-violet-300 bg-violet-50 px-2.5 py-1 font-bold text-violet-900">📚 Bulk Print</button>
          </div>
        </div>

        ${s.settingsOpen ? `
          <div class="rounded-xl border border-pink-200 bg-pink-50/40 p-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            <label class="sm:col-span-2 block"><span class="font-bold text-slate-700">Zebra PVC Printer Model</span>
              <select onchange="saveZebraSettings({printerModel:this.value})" class="glass-input mt-1 w-full rounded-lg px-2.5 py-1.5 font-bold">
                ${ZEBRA_PRINTER_PROFILES.map(p => `<option value="${__idEsc(p)}" ${s.printerModel===p?'selected':''}>${__idEsc(p)}</option>`).join('')}
              </select>
            </label>
            <label class="block"><span class="font-bold text-slate-700">Density (${s.density}/15)</span>
              <input type="range" min="1" max="15" value="${s.density}" oninput="saveZebraSettings({density:Number(this.value)});render()" class="mt-2 w-full" />
            </label>
            <label class="block"><span class="font-bold text-slate-700">Contrast (${s.contrast})</span>
              <input type="range" min="-20" max="20" value="${s.contrast}" oninput="saveZebraSettings({contrast:Number(this.value)});render()" class="mt-2 w-full" />
            </label>
            <label class="block"><span class="font-bold text-slate-700">Card Offset X (mm)</span>
              <input type="number" step="0.1" min="-5" max="5" value="${s.offsetX}" onchange="saveZebraSettings({offsetX:Number(this.value)||0})" class="glass-input mt-1 w-full rounded-lg px-2 py-1 font-mono" />
            </label>
            <label class="block"><span class="font-bold text-slate-700">Card Offset Y (mm)</span>
              <input type="number" step="0.1" min="-5" max="5" value="${s.offsetY}" onchange="saveZebraSettings({offsetY:Number(this.value)||0})" class="glass-input mt-1 w-full rounded-lg px-2 py-1 font-mono" />
            </label>
            <div class="sm:col-span-2 flex flex-wrap items-end gap-2">
              <button type="button" onclick="printCr80TestCard()" class="rounded-lg border border-sky-400 bg-sky-50 px-3 py-1.5 font-bold text-sky-900">🎯 Calibration Test</button>
              <button type="button" onclick="exportCr80TestPdf()" class="rounded-lg border border-sky-400 bg-white px-3 py-1.5 font-bold text-sky-900">📄 Test PDF</button>
              <button type="button" onclick="saveZebraSettings(getDefaultZebraSettings());render()" class="rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-bold text-slate-700">Reset</button>
            </div>
          </div>
        ` : ''}

        ${s.bulkOpen ? `
          <div class="rounded-xl border border-violet-300 bg-violet-50/50 p-3 flex flex-wrap items-center gap-2">
            <select onchange="saveZebraSettings({bulkTarget:this.value});render()" class="glass-input rounded-lg px-2.5 py-1.5 font-bold">
              <option value="ALL_STUDENTS" ${s.bulkTarget==='ALL_STUDENTS'?'selected':''}>All Students (${(state.students||[]).length})</option>
              <option value="ALL_TEACHERS" ${s.bulkTarget==='ALL_TEACHERS'?'selected':''}>All Teachers & Staff (${(state.teachers||[]).length})</option>
              ${classes.map(cls => `<option value="CLS:${__idEsc(cls)}" ${s.bulkTarget==='CLS:'+cls?'selected':''}>Class: ${__idEsc(cls)} (${(state.students||[]).filter(st=>st.cls===cls).length})</option>`).join('')}
            </select>
            <button type="button" onclick="printCr80BulkCards()" class="pink-btn rounded-lg px-3.5 py-1.5 font-bold">🖨️ Print Bulk (${bulkCount})</button>
            <button type="button" onclick="exportCr80BulkPdf()" class="rounded-lg border border-violet-400 bg-white px-3.5 py-1.5 font-bold text-violet-900">📄 Bulk CR80 PDF (${bulkCount})</button>
          </div>
        ` : ''}

        <div class="flex flex-wrap items-center gap-2">
          <button type="button" onclick="printCr80SingleCard('${kindKey}', ${obj.id})" class="pink-btn rounded-xl px-3.5 py-1.5 font-bold">🖨️ Print CR80 (100%)</button>
          <button type="button" onclick="exportCr80SinglePdf('${kindKey}', ${obj.id})" class="rounded-xl border border-pink-400 bg-white px-3.5 py-1.5 font-bold text-pink-900">📄 CR80 PDF (300 DPI)</button>
          <button type="button" onclick="printCr80TestCard()" class="rounded-xl border border-sky-300 bg-sky-50 px-3 py-1.5 font-bold text-sky-900">🎯 Test Print</button>
          <span class="text-[10px] text-slate-500">Front Only • Zebra Barcode Enabled • No QR</span>
        </div>
      </div>

      <!-- Exact CR80 Front Side Preview -->
      <div class="print-area flex items-start justify-center overflow-x-auto py-2">
        ${renderCr80CardFront(obj, s)}
      </div>
    </div>
  `;
}
