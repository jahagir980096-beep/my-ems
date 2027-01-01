import { jsPDF } from 'jspdf';

export interface MarksheetPdfMark {
  code?: string;
  name: string;
  full: number;
  pass: number;
  theory?: number | string;
  practical?: number | string;
  obtained: number | string;
  grade?: string;
  status?: string;
}

export interface MarksheetPdfPayload {
  institution: {
    name: string;
    address: string;
    addressEn?: string;
    phone?: string;
    academicYear?: string;
    principal?: string;
    logo?: string;
  };
  student: {
    idNo: string;
    name: string;
    cls: string;
    roll: string | number;
    fatherName?: string;
    motherName?: string;
    phone?: string;
    address?: string;
    addressEn?: string;
  };
  term: string;
  dateStr: string;
  isPublished: boolean;
  design: 'pink' | 'classic' | 'minimal' | string;
  marks: MarksheetPdfMark[];
  summary: {
    totalObt: number;
    totalFull: number;
    pct: number | string;
    gpa?: number | null;
    grade: string;
    division?: string;
    status: string;
  } | null;
}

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

function encodeCode128B(text: string): { clean: string; codes: number[] } {
  const clean = String(text || '').trim().replace(/[^\x20-\x7E]/g, '') || '0000';
  const codes = [104];
  let sum = 104;
  for (let i = 0; i < clean.length; i++) {
    const val = clean.charCodeAt(i) - 32;
    codes.push(val);
    sum += val * (i + 1);
  }
  codes.push(sum % 103);
  codes.push(106);
  return { clean, codes };
}

function drawBarcodeOnPdf(doc: jsPDF, text: string, x: number, y: number, maxWidth: number, height: number): void {
  const { clean, codes } = encodeCode128B(text);
  let totalModules = 20; // 10-module quiet zone on each side
  for (const code of codes) {
    const pattern = CODE128_PATTERNS[code];
    for (let i = 0; i < pattern.length; i++) totalModules += Number(pattern[i]);
  }
  const moduleW = Math.min(0.48, maxWidth / totalModules);
  const realW = totalModules * moduleW;
  const startX = x + (maxWidth - realW) / 2;

  doc.setFillColor(255, 255, 255);
  doc.rect(startX, y, realW, height + 5.2, 'F');
  doc.setDrawColor(203, 213, 225);
  doc.setLineWidth(0.2);
  doc.rect(startX, y, realW, height + 5.2, 'D');
  doc.setFillColor(0, 0, 0);

  let cx = startX + 10 * moduleW;
  for (const code of codes) {
    const pattern = CODE128_PATTERNS[code];
    for (let i = 0; i < pattern.length; i++) {
      const w = Number(pattern[i]) * moduleW;
      if (i % 2 === 0) doc.rect(cx, y + 0.8, w, height, 'F');
      cx += w;
    }
  }
  doc.setFont('courier', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(0, 0, 0);
  doc.text(clean, startX + realW / 2, y + height + 4.1, { align: 'center' });
}

function hasUnicodeScript(s: string): boolean {
  return /[^\x00-\xFF]/.test(s);
}

function safePdfText(v: unknown, fallback = '-'): string {
  const s = String(v ?? '').trim();
  if (!s) return fallback;
  const stripped = s.replace(/[^\x20-\x7E\xA0-\xFF]/g, '').trim();
  return stripped || fallback;
}

/**
 * Renders Devanagari/Nepali (or mixed Unicode) text using the browser's native
 * text shaper (CoreText/HarfBuzz/DirectWrite) onto a high-DPI PNG image so
 * conjuncts & matras (e.g. इटहरी, सुनसरी, कोशी प्रदेश) are crystal-clear in PDF.
 */
function renderUnicodeTextStrip(
  text: string,
  opts: { fontSizePt: number; bold?: boolean; color: string; maxWidthMm: number; align?: 'left' | 'center' }
): { dataUrl: string; widthMm: number; heightMm: number } | null {
  if (typeof document === 'undefined') return null;
  try {
    const scale = 4; // ~300+ DPI crisp print quality
    const mmToPx = (mm: number) => (mm * 96) / 25.4;
    const ptToPx = (pt: number) => (pt * 96) / 72;
    const fontPx = ptToPx(opts.fontSizePt) * scale;
    const fontSpec = `${opts.bold ? '700' : '500'} ${fontPx}px "Noto Sans Devanagari", "Kohinoor Devanagari", "Nirmala UI", "Mangal", system-ui, sans-serif`;

    const probe = document.createElement('canvas');
    const pctx = probe.getContext('2d');
    if (!pctx) return null;
    pctx.font = fontSpec;

    const maxPx = mmToPx(opts.maxWidthMm) * scale;
    let drawFontPx = fontPx;
    let measured = pctx.measureText(text).width;
    if (measured > maxPx && measured > 0) {
      const shrink = Math.max(0.68, maxPx / measured);
      drawFontPx = fontPx * shrink;
      pctx.font = `${opts.bold ? '700' : '500'} ${drawFontPx}px "Noto Sans Devanagari", "Kohinoor Devanagari", "Nirmala UI", "Mangal", system-ui, sans-serif`;
      measured = Math.min(maxPx, pctx.measureText(text).width);
    }

    const padX = 4 * scale;
    const padY = 2.5 * scale;
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(10, Math.ceil(measured + padX * 2));
    canvas.height = Math.max(10, Math.ceil(drawFontPx * 1.48 + padY * 2));

    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    ctx.font = `${opts.bold ? '700' : '500'} ${drawFontPx}px "Noto Sans Devanagari", "Kohinoor Devanagari", "Nirmala UI", "Mangal", system-ui, sans-serif`;
    ctx.fillStyle = opts.color;
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'center';
    ctx.fillText(text, canvas.width / 2, canvas.height / 2 + scale * 0.4);

    const widthMm = (canvas.width / scale) * (25.4 / 96);
    const heightMm = (canvas.height / scale) * (25.4 / 96);
    return { dataUrl: canvas.toDataURL('image/png'), widthMm, heightMm };
  } catch {
    return null;
  }
}

function drawSmartLine(
  doc: jsPDF,
  text: string,
  x: number,
  baselineY: number,
  opts: {
    fontSize: number;
    bold?: boolean;
    colorRgb: [number, number, number];
    maxWidth: number;
    align?: 'left' | 'center';
    asciiFallback?: string;
  }
): void {
  const clean = String(text || '').trim() || '-';
  const hex = `#${opts.colorRgb.map((c) => c.toString(16).padStart(2, '0')).join('')}`;
  if (hasUnicodeScript(clean)) {
    const strip = renderUnicodeTextStrip(clean, {
      fontSizePt: opts.fontSize,
      bold: opts.bold,
      color: hex,
      maxWidthMm: opts.maxWidth,
      align: opts.align,
    });
    if (strip) {
      const drawX = opts.align === 'center' ? x - strip.widthMm / 2 : x;
      const drawY = baselineY - strip.heightMm * 0.72;
      doc.addImage(strip.dataUrl, 'PNG', drawX, drawY, strip.widthMm, strip.heightMm);
      return;
    }
  }
  doc.setFont('helvetica', opts.bold ? 'bold' : 'normal');
  doc.setFontSize(opts.fontSize);
  doc.setTextColor(...opts.colorRgb);
  const out = safePdfText(hasUnicodeScript(clean) ? opts.asciiFallback || clean : clean);
  if (opts.align === 'center') doc.text(out, x, baselineY, { align: 'center', maxWidth: opts.maxWidth });
  else doc.text(out, x, baselineY, { maxWidth: opts.maxWidth });
}

export function normalizeWhatsAppPhone(raw?: string, countryCode?: string): string {
  const digits = String(raw || '').replace(/[^\d]/g, '');
  if (!digits) return '';
  const cc = String(countryCode || '').replace(/[^\d]/g, '');
  if (cc) {
    const stripped = digits.startsWith(cc) && digits.length > cc.length + 5 ? digits.slice(cc.length) : digits.replace(/^0+/, '');
    return stripped ? `${cc}${stripped}` : '';
  }
  if (digits.length === 10 && /^9[678]/.test(digits)) return `977${digits}`;
  if (digits.startsWith('00')) return digits.slice(2);
  return digits;
}

export function buildMarksheetWhatsAppText(payload: MarksheetPdfPayload): string {
  const s = payload.student;
  const sum = payload.summary;
  const lines = [
    `*${payload.institution.name}*`,
    `${payload.institution.address}`,
    `${payload.term} — Marksheet / Grade Sheet`,
    `Student: ${s.name}`,
    `ID / INV No: ${s.idNo}`,
    `Class: ${s.cls} (Roll ${s.roll})`,
  ];
  if (s.address && s.address !== '-') lines.push(`Address: ${s.address}`);
  if (sum) {
    lines.push(`Total: ${sum.totalObt}/${sum.totalFull} (${sum.pct}%)`);
    if (sum.gpa !== null && sum.gpa !== undefined) {
      lines.push(`GPA: ${Number(sum.gpa).toFixed(2)} | Grade: ${sum.grade}`);
    } else {
      lines.push(`Grade: ${sum.grade}`);
    }
    lines.push(`Result: ${sum.status}`);
  }
  lines.push('');
  lines.push('PDF marksheet is attached / downloaded from MY EMS.');
  return lines.join('\n');
}

function sanitizeFileSegment(v: string): string {
  return String(v || 'record').replace(/[^A-Za-z0-9_-]+/g, '_').replace(/^_+|_+$/g, '') || 'record';
}

function loadLogoAsDataUrl(src?: string): Promise<string | null> {
  if (!src || typeof Image === 'undefined') return Promise.resolve(null);
  if (src.startsWith('data:image/')) return Promise.resolve(src);
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth || 160;
        canvas.height = img.naturalHeight || 160;
        const ctx = canvas.getContext('2d');
        if (!ctx) return resolve(null);
        ctx.drawImage(img, 0, 0);
        resolve(canvas.toDataURL('image/png'));
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function paletteForDesign(design: string): {
  header: [number, number, number];
  border: [number, number, number];
  tint: [number, number, number];
  tableHead: [number, number, number];
} {
  if (design === 'classic') {
    return { header: [120, 53, 15], border: [180, 83, 9], tint: [255, 251, 235], tableHead: [254, 243, 199] };
  }
  if (design === 'minimal') {
    return { header: [15, 23, 42], border: [100, 116, 139], tint: [248, 250, 252], tableHead: [241, 245, 249] };
  }
  return { header: [219, 39, 119], border: [236, 72, 153], tint: [253, 242, 248], tableHead: [252, 231, 243] };
}

export async function generateMarksheetPdf(payload: MarksheetPdfPayload): Promise<{
  doc: jsPDF;
  blob: Blob;
  fileName: string;
}> {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageW = 210;
  const pageH = 297;
  const margin = 10;
  const contentW = pageW - margin * 2; // 190mm
  const pal = paletteForDesign(payload.design);

  // Outer A4 Frame (balanced symmetric margins)
  doc.setDrawColor(...pal.border);
  doc.setLineWidth(payload.design === 'classic' ? 1.1 : 0.6);
  doc.rect(margin, margin, contentW, pageH - margin * 2);
  if (payload.design === 'classic') {
    doc.setLineWidth(0.3);
    doc.rect(margin + 1.6, margin + 1.6, contentW - 3.2, pageH - margin * 2 - 3.2);
  }

  // Header Band
  const headerH = 34;
  doc.setFillColor(...pal.header);
  doc.rect(margin, margin, contentW, headerH, 'F');

  const logoData = await loadLogoAsDataUrl(payload.institution.logo || './my-ems-logo.png');
  if (logoData) {
    try {
      doc.setFillColor(255, 255, 255);
      doc.circle(margin + 17, margin + headerH / 2, 11, 'F');
      doc.addImage(logoData, 'PNG', margin + 7.5, margin + headerH / 2 - 9.5, 19, 19);
    } catch {
      // Skip logo cleanly if format unsupported
    }
  }

  const headerCenterX = pageW / 2 + (logoData ? 6 : 0);
  drawSmartLine(doc, payload.institution.name, headerCenterX, margin + 12.2, {
    fontSize: 16.5,
    bold: true,
    colorRgb: [255, 255, 255],
    maxWidth: contentW - 38,
    align: 'center',
  });

  const subAddr = [payload.institution.address, payload.institution.phone, payload.institution.academicYear]
    .filter(Boolean)
    .join('  •  ');
  const subAddrFallback = [payload.institution.addressEn || payload.institution.address, payload.institution.phone, payload.institution.academicYear]
    .filter(Boolean)
    .join('  •  ');
  drawSmartLine(doc, subAddr, headerCenterX, margin + 19.8, {
    fontSize: 9.2,
    bold: false,
    colorRgb: [255, 255, 255],
    maxWidth: contentW - 38,
    align: 'center',
    asciiFallback: subAddrFallback,
  });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.2);
  doc.setTextColor(255, 255, 255);
  doc.text(`${safePdfText(payload.term).toUpperCase()}  •  PROGRESS REPORT / GRADE SHEET`, headerCenterX, margin + 28.2, {
    align: 'center',
    maxWidth: contentW - 38,
  });

  // Student Details Box (Full-width, NO overlap, Nepali Address, Single ID/INV No)
  const tableX = margin + 5; // 15mm
  const tableW = contentW - 10; // 180mm
  let y = margin + headerH + 6;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.2);
  const parentsText = [payload.student.fatherName, payload.student.motherName].filter(Boolean).join(' / ') || '-';
  const parentLines = doc.splitTextToSize(safePdfText(parentsText), tableW - 26);
  const nameLines = doc.splitTextToSize(safePdfText(payload.student.name), 74);

  const rowGap = 6.6;
  const infoH = 10 + nameLines.length * 4.8 + rowGap + Math.max(1, parentLines.length) * 4.8 + rowGap * 2 + 4;

  doc.setFillColor(...pal.tint);
  doc.setDrawColor(...pal.border);
  doc.setLineWidth(0.32);
  doc.rect(tableX, y, tableW, infoH, 'FD');

  const lx = tableX + 5;
  const rx = tableX + 106;
  let ry = y + 7.2;

  // Row 1: Name | Class
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.2);
  doc.setTextColor(100, 116, 139);
  doc.text('Name:', lx, ry);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(15, 23, 42);
  doc.text(nameLines, lx + 19, ry);

  doc.setFont('helvetica', 'normal');
  doc.setTextColor(100, 116, 139);
  doc.text('Class:', rx, ry);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(15, 23, 42);
  doc.text(safePdfText(payload.student.cls), rx + 18, ry, { maxWidth: 48 });

  ry += Math.max(1, nameLines.length) * 4.8 + 2.2;

  // Row 2: ID / INV No (Single Unique ID) | Roll No
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(100, 116, 139);
  doc.text('ID / INV:', lx, ry);
  doc.setFont('courier', 'bold');
  doc.setTextColor(15, 23, 42);
  doc.text(safePdfText(payload.student.idNo), lx + 19, ry, { maxWidth: 74 });

  doc.setFont('helvetica', 'normal');
  doc.setTextColor(100, 116, 139);
  doc.text('Roll No:', rx, ry);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(15, 23, 42);
  doc.text(String(payload.student.roll), rx + 18, ry, { maxWidth: 48 });

  ry += rowGap;

  // Row 3: Parents (Full width — never wraps into Issue Date!)
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(100, 116, 139);
  doc.text('Parents:', lx, ry);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(15, 23, 42);
  doc.text(parentLines, lx + 19, ry);

  ry += Math.max(1, parentLines.length) * 4.8 + 2.2;

  // Row 4: Nepali Address (Full width, native Devanagari shaping)
  drawSmartLine(doc, 'ठेगाना:', lx, ry, {
    fontSize: 9.2,
    bold: false,
    colorRgb: [100, 116, 139],
    maxWidth: 18,
    asciiFallback: 'Address:',
  });
  drawSmartLine(doc, payload.student.address || '-', lx + 19, ry, {
    fontSize: 9.2,
    bold: true,
    colorRgb: [15, 23, 42],
    maxWidth: tableW - 26,
    asciiFallback: payload.student.addressEn || payload.student.address || '-',
  });

  ry += rowGap;

  // Row 5: Issue Date | Status
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.6);
  doc.setTextColor(100, 116, 139);
  doc.text('Issue Date:', lx, ry);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(15, 23, 42);
  doc.text(safePdfText(payload.dateStr), lx + 19, ry, { maxWidth: 74 });

  doc.setFont('helvetica', 'normal');
  doc.setTextColor(100, 116, 139);
  doc.text('Status:', rx, ry);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(payload.isPublished ? 4 : 180, payload.isPublished ? 120 : 83, payload.isPublished ? 87 : 9);
  doc.text(payload.isPublished ? 'Published' : 'Draft', rx + 18, ry);

  // Marks Table (exact 180mm symmetric width inside 210mm A4)
  y += infoH + 6;
  const cols = [
    { label: 'Code', w: 18, align: 'left' as const },
    { label: 'Subject', w: 60, align: 'left' as const },
    { label: 'Full', w: 15, align: 'center' as const },
    { label: 'Pass', w: 15, align: 'center' as const },
    { label: 'Th / Pr', w: 20, align: 'center' as const },
    { label: 'Obt.', w: 16, align: 'center' as const },
    { label: 'Grade', w: 16, align: 'center' as const },
    { label: 'Status', w: 20, align: 'center' as const },
  ];
  const marks = payload.marks || [];
  const maxTableH = 112;
  const headH = 8.5;
  const rowH = Math.min(8.8, Math.max(5.8, (maxTableH - headH) / Math.max(1, marks.length)));

  doc.setFillColor(...pal.tableHead);
  doc.setDrawColor(148, 163, 184);
  doc.setLineWidth(0.25);
  doc.rect(tableX, y, tableW, headH, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.2);
  doc.setTextColor(15, 23, 42);
  let cx = tableX;
  for (const c of cols) {
    if (c.align === 'center') doc.text(c.label, cx + c.w / 2, y + 5.7, { align: 'center' });
    else doc.text(c.label, cx + 2, y + 5.7);
    doc.line(cx, y, cx, y + headH);
    cx += c.w;
  }
  doc.line(tableX + tableW, y, tableX + tableW, y + headH);

  y += headH;
  doc.setFontSize(8.2);
  if (!marks.length) {
    doc.rect(tableX, y, tableW, 12, 'D');
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(100, 116, 139);
    doc.text('No marks entered yet.', tableX + tableW / 2, y + 7.5, { align: 'center' });
    y += 12;
  } else {
    marks.forEach((m, idx) => {
      if (idx % 2 === 1) {
        doc.setFillColor(248, 250, 252);
        doc.rect(tableX, y, tableW, rowH, 'F');
      }
      doc.setDrawColor(203, 213, 225);
      doc.rect(tableX, y, tableW, rowH, 'D');
      const hasThPr =
        (m.theory !== undefined && m.theory !== '') || (m.practical !== undefined && m.practical !== '');
      const thPrText = hasThPr ? `${m.theory || 0}/${m.practical || 0}` : '-';
      const obtText = m.obtained === '' || m.obtained === undefined || m.obtained === null ? '-' : String(m.obtained);
      const isPass = obtText !== '-' && Number(m.obtained) >= Number(m.pass);
      const statusText = m.status || (obtText === '-' ? '-' : isPass ? 'PASS' : 'FAIL');
      const vals = [
        safePdfText(m.code || '-'),
        safePdfText(m.name),
        String(m.full),
        String(m.pass),
        thPrText,
        obtText,
        safePdfText(m.grade || '-'),
        statusText,
      ];
      let rxPos = tableX;
      vals.forEach((val, ci) => {
        const col = cols[ci];
        const textY = y + rowH / 2 + 1.2;
        if (ci === 1 || ci === 5 || ci === 6 || ci === 7) doc.setFont('helvetica', 'bold');
        else doc.setFont('helvetica', 'normal');

        if (ci === 7 && obtText !== '-') {
          doc.setTextColor(isPass ? 4 : 190, isPass ? 120 : 18, isPass ? 87 : 60);
        } else {
          doc.setTextColor(15, 23, 42);
        }

        if (col.align === 'center') doc.text(val, rxPos + col.w / 2, textY, { align: 'center', maxWidth: col.w - 2 });
        else doc.text(val, rxPos + 2, textY, { maxWidth: col.w - 3 });
        doc.line(rxPos, y, rxPos, y + rowH);
        rxPos += col.w;
      });
      y += rowH;
    });
  }

  // Summary Bar
  y += 6;
  if (payload.summary) {
    const sumH = 14;
    doc.setFillColor(...pal.tint);
    doc.setDrawColor(...pal.border);
    doc.setLineWidth(0.35);
    doc.rect(tableX, y, tableW, sumH, 'FD');

    const items = [
      { label: 'TOTAL', val: `${payload.summary.totalObt} / ${payload.summary.totalFull}` },
      { label: 'PERCENTAGE', val: `${payload.summary.pct}%` },
      ...(payload.summary.gpa !== null && payload.summary.gpa !== undefined
        ? [{ label: 'CDC GPA', val: Number(payload.summary.gpa).toFixed(2) }]
        : []),
      { label: 'GRADE', val: safePdfText(payload.summary.grade) },
      { label: 'RESULT', val: safePdfText(payload.summary.status) },
    ];
    const segW = tableW / items.length;
    items.forEach((it, idx) => {
      const ix = tableX + idx * segW;
      if (idx > 0) doc.line(ix, y + 2, ix, y + sumH - 2);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(6.5);
      doc.setTextColor(100, 116, 139);
      doc.text(it.label, ix + segW / 2, y + 4.8, { align: 'center' });
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      if (it.label === 'RESULT') {
        const pass = payload.summary?.status === 'PASS';
        doc.setTextColor(pass ? 4 : 190, pass ? 120 : 18, pass ? 87 : 60);
      } else {
        doc.setTextColor(15, 23, 42);
      }
      doc.text(it.val, ix + segW / 2, y + 10.5, { align: 'center' });
    });
    y += sumH + 7;
  }

  // Nepal CDC Grading Scale Reference
  const scaleY = Math.min(y, 212);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(71, 85, 105);
  doc.text('GRADING SCALE REFERENCE (NEB / CDC)', tableX, scaleY);
  const grades = [
    ['90-100%', 'A+ (4.0)', '80-89%', 'A (3.6)'],
    ['70-79%', 'B+ (3.2)', '60-69%', 'B (2.8)'],
    ['50-59%', 'C+ (2.4)', '40-49%', 'C (2.0)'],
    ['35-39%', 'D (1.6)', 'Below 35%', 'NG (Non-Graded)'],
  ];
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7);
  let gy = scaleY + 2;
  grades.forEach((row) => {
    doc.setDrawColor(226, 232, 240);
    doc.rect(tableX, gy, tableW, 5.2, 'D');
    const cw = tableW / 4;
    row.forEach((cell, i) => {
      doc.text(cell, tableX + i * cw + cw / 2, gy + 3.6, { align: 'center' });
    });
    gy += 5.2;
  });

  // Signatures
  const sigY = pageH - margin - 42;
  doc.setDrawColor(100, 116, 139);
  doc.setLineWidth(0.3);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(30, 41, 59);

  const sigPositions = [
    { x: margin + 30, label: 'Class Teacher' },
    { x: pageW / 2, label: 'Official Stamp' },
    { x: pageW - margin - 30, label: safePdfText(payload.institution.principal || 'Principal') },
  ];
  for (const s of sigPositions) {
    doc.line(s.x - 20, sigY, s.x + 20, sigY);
    doc.text(s.label, s.x, sigY + 4.8, { align: 'center', maxWidth: 44 });
  }

  // Zebra Code-128B Barcode cleanly centered at the VERY BOTTOM (NO QR code!)
  drawBarcodeOnPdf(doc, payload.student.idNo, pageW / 2 - 42, pageH - margin - 29, 84, 14);

  // Bottom Footer Line
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.8);
  doc.setTextColor(148, 163, 184);
  doc.text(
    `MY EMS  •  ID / INV No: ${safePdfText(payload.student.idNo)}  •  A4 Official Grade Sheet (Single Page)`,
    pageW / 2,
    pageH - margin - 3.5,
    { align: 'center' }
  );

  const fileName = `Marksheet_${sanitizeFileSegment(payload.student.idNo)}_${sanitizeFileSegment(payload.term)}.pdf`;
  const blob = doc.output('blob');
  return { doc, blob, fileName };
}

export async function downloadMarksheetPdf(payload: MarksheetPdfPayload): Promise<{ fileName: string }> {
  const { doc, fileName } = await generateMarksheetPdf(payload);
  doc.save(fileName);
  return { fileName };
}

export async function shareMarksheetWhatsApp(payload: MarksheetPdfPayload): Promise<{
  shared: boolean;
  downloaded: boolean;
  waUrl: string;
  fileName: string;
  phone: string;
  message: string;
}> {
  const { doc, blob, fileName } = await generateMarksheetPdf(payload);
  const message = buildMarksheetWhatsAppText(payload);
  const phone = normalizeWhatsAppPhone(payload.student.phone);
  const waUrl = phone
    ? `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
    : `https://wa.me/?text=${encodeURIComponent(message)}`;

  try {
    const file = new File([blob], fileName, { type: 'application/pdf' });
    if (
      typeof navigator !== 'undefined' &&
      typeof navigator.share === 'function' &&
      typeof navigator.canShare === 'function' &&
      navigator.canShare({ files: [file] })
    ) {
      await navigator.share({
        title: `Marksheet — ${payload.student.name} (${payload.student.idNo})`,
        text: message,
        files: [file],
      });
      return { shared: true, downloaded: false, waUrl, fileName, phone, message };
    }
  } catch (err) {
    if (err instanceof Error && err.name === 'AbortError') {
      return { shared: false, downloaded: false, waUrl, fileName, phone, message };
    }
  }

  doc.save(fileName);
  return { shared: false, downloaded: true, waUrl, fileName, phone, message };
}

declare global {
  interface Window {
    __MY_EMS_PDF__?: {
      generateMarksheetPdf: typeof generateMarksheetPdf;
      downloadMarksheetPdf: typeof downloadMarksheetPdf;
      shareMarksheetWhatsApp: typeof shareMarksheetWhatsApp;
      normalizeWhatsAppPhone: typeof normalizeWhatsAppPhone;
      buildMarksheetWhatsAppText: typeof buildMarksheetWhatsAppText;
    };
  }
}

export function installMarksheetPdfGlobal(): void {
  if (typeof window !== 'undefined') {
    window.__MY_EMS_PDF__ = {
      generateMarksheetPdf,
      downloadMarksheetPdf,
      shareMarksheetWhatsApp,
      normalizeWhatsAppPhone,
      buildMarksheetWhatsAppText,
    };
  }
}
