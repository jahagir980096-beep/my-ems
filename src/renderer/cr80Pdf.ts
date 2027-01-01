import { jsPDF } from 'jspdf';

export interface Cr80CardData {
  kind: 'student' | 'teacher' | 'staff';
  idNo: string;
  admissionNo?: string;
  name: string;
  photo?: string;
  cls?: string;
  section?: string;
  roll?: string | number;
  dob?: string;
  dobBs?: string;
  bloodGroup?: string;
  academicSession?: string;
  fatherName?: string;
  parentContact?: string;
  address?: string;
  designation?: string;
  department?: string;
  phone?: string;
  joinDate?: string;
  issueDate?: string;
  expiryDate?: string;
}

export interface Cr80SchoolInfo {
  name: string;
  address: string;
  phone?: string;
  logo?: string;
  principal?: string;
}

export interface Cr80ThemePalette {
  hdr1: string;
  hdr2: string;
  border: string;
  bg1: string;
  bg2: string;
  bg3: string;
  text: string;
  photoBorder: string;
}

export interface Cr80Settings {
  printerModel: string;
  orientation: 'landscape' | 'portrait';
  side?: 'front';
  density: number;
  contrast: number;
  offsetX: number;
  offsetY: number;
  theme?: Cr80ThemePalette;
}

export const CR80_WIDTH_MM = 85.6;
export const CR80_HEIGHT_MM = 53.98;
export const CR80_DPI = 300;

const DEFAULT_THEME: Cr80ThemePalette = {
  hdr1: '#db2777',
  hdr2: '#f43f5e',
  border: '#f472b6',
  bg1: '#ffffff',
  bg2: '#fdf2f8',
  bg3: '#ffe4e6',
  text: '#831843',
  photoBorder: '#f9a8d4',
};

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

function drawCode128OnCanvas(
  ctx: CanvasRenderingContext2D,
  text: string,
  boxX: number,
  boxY: number,
  boxW: number,
  barH: number
): void {
  const { clean, codes } = encodeCode128B(text);
  let totalModules = 20; // 10-module quiet zone on each side
  for (const code of codes) {
    const pattern = CODE128_PATTERNS[code];
    for (let i = 0; i < pattern.length; i++) totalModules += Number(pattern[i]);
  }
  const modW = Math.max(2, Math.floor((boxW - 16) / totalModules));
  const realW = totalModules * modW;
  const startX = Math.round(boxX + (boxW - realW) / 2);
  const labelH = 26;

  // Crisp pure white container with thin border
  ctx.save();
  ctx.filter = 'none';
  drawRoundedRect(ctx, startX - 6, boxY, realW + 12, barH + labelH + 8, 8);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#cbd5e1';
  ctx.stroke();

  ctx.fillStyle = '#000000';
  let cx = startX + 10 * modW;
  for (const code of codes) {
    const pattern = CODE128_PATTERNS[code];
    for (let i = 0; i < pattern.length; i++) {
      const w = Number(pattern[i]) * modW;
      if (i % 2 === 0) ctx.fillRect(cx, boxY + 4, w, barH);
      cx += w;
    }
  }

  ctx.font = '700 20px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  ctx.fillText(clean, startX + realW / 2, boxY + barH + 7);
  ctx.restore();
}

function mmToPx(mm: number, dpi = CR80_DPI): number {
  return Math.round((mm / 25.4) * dpi);
}

function loadImg(src?: string): Promise<HTMLImageElement | null> {
  if (!src || typeof Image === 'undefined') return Promise.resolve(null);
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function drawRoundedRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number): void {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

function drawCoverImage(ctx: CanvasRenderingContext2D, img: HTMLImageElement, x: number, y: number, w: number, h: number): void {
  const ir = img.naturalWidth / Math.max(1, img.naturalHeight);
  const tr = w / Math.max(1, h);
  let sx = 0, sy = 0, sw = img.naturalWidth, sh = img.naturalHeight;
  if (ir > tr) {
    sw = img.naturalHeight * tr;
    sx = (img.naturalWidth - sw) / 2;
  } else {
    sh = img.naturalWidth / tr;
    sy = (img.naturalHeight - sh) / 2;
  }
  ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
}

function truncateText(ctx: CanvasRenderingContext2D, text: string, maxW: number): string {
  const s = String(text || '').trim();
  if (!s) return '-';
  if (ctx.measureText(s).width <= maxW) return s;
  let out = s;
  while (out.length > 1 && ctx.measureText(out + '…').width > maxW) {
    out = out.slice(0, -1);
  }
  return out + '…';
}

function densityFilter(settings: Cr80Settings): string {
  const brightness = Math.max(0.75, Math.min(1.25, 1 + (9 - (settings.density || 9)) * 0.025));
  const contrast = Math.max(0.7, Math.min(1.4, 1 + (settings.contrast || 0) / 100));
  return `brightness(${brightness.toFixed(3)}) contrast(${contrast.toFixed(3)})`;
}

async function renderFrontCanvas(
  card: Cr80CardData,
  school: Cr80SchoolInfo,
  settings: Cr80Settings
): Promise<HTMLCanvasElement> {
  const isLand = settings.orientation !== 'portrait';
  const wMm = isLand ? CR80_WIDTH_MM : CR80_HEIGHT_MM;
  const hMm = isLand ? CR80_HEIGHT_MM : CR80_WIDTH_MM;
  const W = mmToPx(wMm);
  const H = mmToPx(hMm);
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;
  const th = settings.theme || DEFAULT_THEME;
  const fontStack = '"Noto Sans Devanagari", "Kohinoor Devanagari", "Nirmala UI", "Segoe UI", Arial, sans-serif';

  ctx.save();
  ctx.filter = densityFilter(settings);

  // Earlier MY EMS soft gradient background
  const bgGrad = ctx.createLinearGradient(0, 0, W, H);
  bgGrad.addColorStop(0, th.bg1);
  bgGrad.addColorStop(0.55, th.bg2);
  bgGrad.addColorStop(1, th.bg3);
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, H);

  // Gradient Header Band
  const hdrH = isLand ? Math.round(H * 0.255) : Math.round(H * 0.22);
  const hdrGrad = ctx.createLinearGradient(0, 0, W, 0);
  hdrGrad.addColorStop(0, th.hdr1);
  hdrGrad.addColorStop(1, th.hdr2);
  ctx.fillStyle = hdrGrad;
  ctx.fillRect(0, 0, W, hdrH);

  const [logoImg, photoImg] = await Promise.all([
    loadImg(school.logo || './my-ems-logo.png'),
    loadImg(card.photo),
  ]);

  // School Logo
  const logoR = isLand ? Math.round(hdrH * 0.34) : Math.round(hdrH * 0.27);
  const logoCx = isLand ? Math.round(W * 0.08) : Math.round(W / 2);
  const logoCy = isLand ? Math.round(hdrH * 0.5) : Math.round(hdrH * 0.28);
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(logoCx, logoCy, logoR, 0, Math.PI * 2);
  ctx.fill();
  if (logoImg) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(logoCx, logoCy, logoR - 3, 0, Math.PI * 2);
    ctx.clip();
    drawCoverImage(ctx, logoImg, logoCx - logoR + 3, logoCy - logoR + 3, (logoR - 3) * 2, (logoR - 3) * 2);
    ctx.restore();
  }

  // School Name, Address & Role Pill
  const roleBadge = card.kind === 'student' ? 'STUDENT ID CARD' : card.kind === 'teacher' ? 'TEACHER ID CARD' : 'STAFF ID CARD';
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const hdrTextX = isLand ? Math.round(W * 0.54) : Math.round(W / 2);
  const hdrMaxW = isLand ? Math.round(W * 0.78) : W - 34;

  if (isLand) {
    ctx.font = `800 32px ${fontStack}`;
    ctx.fillText(truncateText(ctx, school.name, hdrMaxW), hdrTextX, Math.round(hdrH * 0.28));
    ctx.font = `600 18px ${fontStack}`;
    ctx.fillStyle = 'rgba(255,255,255,0.94)';
    const sub = [school.address, school.phone].filter(Boolean).join(' • ');
    ctx.fillText(truncateText(ctx, sub, hdrMaxW), hdrTextX, Math.round(hdrH * 0.56));
    drawRoundedRect(ctx, hdrTextX - 110, Math.round(hdrH * 0.72), 220, 28, 14);
    ctx.fillStyle = 'rgba(255,255,255,0.24)';
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = `800 16px ${fontStack}`;
    ctx.fillText(roleBadge, hdrTextX, Math.round(hdrH * 0.72) + 15);
  } else {
    ctx.font = `800 26px ${fontStack}`;
    ctx.fillText(truncateText(ctx, school.name, hdrMaxW), hdrTextX, Math.round(hdrH * 0.62));
    ctx.font = `600 16px ${fontStack}`;
    ctx.fillStyle = 'rgba(255,255,255,0.94)';
    ctx.fillText(truncateText(ctx, school.address, hdrMaxW), hdrTextX, Math.round(hdrH * 0.78));
    ctx.font = `800 15px ${fontStack}`;
    ctx.fillText(roleBadge, hdrTextX, Math.round(hdrH * 0.91));
  }

  // Body + Photo + Details + Bottom Zebra Barcode
  if (isLand) {
    const padX = 28;
    const bodyTop = hdrH + 18;
    const photoW = 178;
    const photoH = 224;
    drawRoundedRect(ctx, padX, bodyTop, photoW, photoH, 20);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = th.photoBorder;
    ctx.stroke();
    if (photoImg) {
      ctx.save();
      drawRoundedRect(ctx, padX + 3, bodyTop + 3, photoW - 6, photoH - 6, 17);
      ctx.clip();
      drawCoverImage(ctx, photoImg, padX + 3, bodyTop + 3, photoW - 6, photoH - 6);
      ctx.restore();
    } else {
      ctx.fillStyle = th.border;
      ctx.textAlign = 'center';
      ctx.font = `800 20px ${fontStack}`;
      ctx.fillText('PHOTO', padX + photoW / 2, bodyTop + photoH / 2);
    }

    const dx = padX + photoW + 26;
    const maxDw = W - dx - 24;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillStyle = '#0f172a';
    ctx.font = `800 32px ${fontStack}`;
    ctx.fillText(truncateText(ctx, card.name, maxDw), dx, bodyTop);

    ctx.fillStyle = th.text;
    ctx.font = `800 20px ui-monospace, Menlo, monospace`;
    ctx.fillText(`ID / INV: ${card.idNo}`, dx, bodyTop + 38);

    let y = bodyTop + 66;
    const drawLine = (label: string, val: string) => {
      ctx.font = `700 19px ${fontStack}`;
      ctx.fillStyle = '#334155';
      const prefix = `${label} `;
      const lw = ctx.measureText(prefix).width;
      ctx.fillText(prefix, dx, y);
      ctx.font = `600 19px ${fontStack}`;
      ctx.fillStyle = '#0f172a';
      ctx.fillText(truncateText(ctx, val, maxDw - lw), dx + lw, y);
      y += 28;
    };

    if (card.kind === 'student') {
      const clsTxt = `${card.cls || '-'}${card.section ? ` (${card.section})` : ''} | Roll: ${card.roll || '-'}${card.bloodGroup ? ` | ${card.bloodGroup}` : ''}`;
      drawLine('Class:', clsTxt);
      drawLine('Father:', card.fatherName || '-');
      const dobTxt = card.dob ? `${card.dob}${card.dobBs ? ` (${card.dobBs} BS)` : ''}` : '-';
      drawLine('DOB:', dobTxt);
      drawLine('ठेगाना:', card.address || '-');
    } else {
      drawLine('Role:', `${card.designation || 'Teacher'} (${card.department || '-'})`);
      drawLine('Phone:', card.phone || '-');
      drawLine('Joining:', card.joinDate || '-');
    }

    // Issue / Call / Expiry strip
    const dateY = H - 154;
    ctx.strokeStyle = th.photoBorder;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padX, dateY - 6);
    ctx.lineTo(W - padX, dateY - 6);
    ctx.stroke();

    ctx.font = `700 17px ${fontStack}`;
    ctx.fillStyle = '#0f172a';
    ctx.textAlign = 'left';
    ctx.fillText(`${card.kind === 'teacher' ? 'Joining' : 'Issue'}: ${card.kind === 'teacher' ? (card.joinDate || '-') : (card.issueDate || '-')}`, padX, dateY);
    if (card.kind === 'student' && card.parentContact) {
      ctx.textAlign = 'center';
      ctx.fillText(`Call: ${card.parentContact}`, W / 2, dateY);
    }
    ctx.textAlign = 'right';
    ctx.fillStyle = '#be123c';
    ctx.fillText(`Expiry: ${card.expiryDate || '-'}`, W - padX, dateY);

    // Scannable Zebra Code-128B Barcode cleanly at bottom (NO QR Code)
    drawCode128OnCanvas(ctx, card.idNo, padX, H - 122, W - padX * 2, 74);
  } else {
    // Portrait CR80 (53.98 x 85.60 mm)
    let y = hdrH + 22;
    const photoW = 200;
    const photoH = 240;
    const px = Math.round((W - photoW) / 2);
    drawRoundedRect(ctx, px, y, photoW, photoH, 20);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = th.photoBorder;
    ctx.stroke();
    if (photoImg) {
      ctx.save();
      drawRoundedRect(ctx, px + 3, y + 3, photoW - 6, photoH - 6, 17);
      ctx.clip();
      drawCoverImage(ctx, photoImg, px + 3, y + 3, photoW - 6, photoH - 6);
      ctx.restore();
    } else {
      ctx.fillStyle = th.border;
      ctx.textAlign = 'center';
      ctx.font = `800 20px ${fontStack}`;
      ctx.fillText('PHOTO', W / 2, y + photoH / 2);
    }
    y += photoH + 18;

    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillStyle = '#0f172a';
    ctx.font = `800 30px ${fontStack}`;
    ctx.fillText(truncateText(ctx, card.name, W - 36), W / 2, y);
    y += 38;

    ctx.fillStyle = th.text;
    ctx.font = `800 20px ui-monospace, Menlo, monospace`;
    ctx.fillText(`ID / INV: ${card.idNo}`, W / 2, y);
    y += 34;

    const padX = 32;
    ctx.textAlign = 'left';
    const drawPLine = (label: string, val: string) => {
      ctx.font = `700 18px ${fontStack}`;
      ctx.fillStyle = '#334155';
      const prefix = `${label} `;
      const lw = ctx.measureText(prefix).width;
      ctx.fillText(prefix, padX, y);
      ctx.font = `600 18px ${fontStack}`;
      ctx.fillStyle = '#0f172a';
      ctx.fillText(truncateText(ctx, val, W - padX * 2 - lw), padX + lw, y);
      y += 28;
    };

    if (card.kind === 'student') {
      drawPLine('Class:', `${card.cls || '-'}${card.section ? ` (${card.section})` : ''} | Roll: ${card.roll || '-'}`);
      drawPLine('Father:', card.fatherName || '-');
      drawPLine('DOB:', `${card.dob || '-'}${card.dobBs ? ` (${card.dobBs} BS)` : ''}`);
      if (card.bloodGroup) drawPLine('Blood:', card.bloodGroup);
      drawPLine('ठेगाना:', card.address || '-');
      drawPLine('Expiry:', card.expiryDate || '-');
    } else {
      drawPLine('Role:', `${card.designation || 'Teacher'} (${card.department || '-'})`);
      drawPLine('Phone:', card.phone || '-');
      drawPLine('Joining:', card.joinDate || '-');
      drawPLine('Expiry:', card.expiryDate || '-');
    }

    // Scannable Zebra Code-128B Barcode at bottom
    drawCode128OnCanvas(ctx, card.idNo, padX, H - 140, W - padX * 2, 86);
  }

  ctx.restore();
  return canvas;
}

function renderCalibrationCanvas(settings: Cr80Settings): HTMLCanvasElement {
  const isLand = settings.orientation !== 'portrait';
  const wMm = isLand ? CR80_WIDTH_MM : CR80_HEIGHT_MM;
  const hMm = isLand ? CR80_HEIGHT_MM : CR80_WIDTH_MM;
  const W = mmToPx(wMm);
  const H = mmToPx(hMm);
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, W, H);

  const m1 = mmToPx(1);
  const m3 = mmToPx(3);
  ctx.strokeStyle = '#000000';
  ctx.lineWidth = 3;
  ctx.strokeRect(m1, m1, W - m1 * 2, H - m1 * 2);
  ctx.setLineDash([12, 8]);
  ctx.strokeStyle = '#be185d';
  ctx.lineWidth = 2;
  ctx.strokeRect(m3, m3, W - m3 * 2, H - m3 * 2);
  ctx.setLineDash([]);

  ctx.strokeStyle = '#0284c7';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(W / 2, 0);
  ctx.lineTo(W / 2, H);
  ctx.moveTo(0, H / 2);
  ctx.lineTo(W, H / 2);
  ctx.stroke();

  ctx.fillStyle = '#0f172a';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '800 30px Arial, sans-serif';
  ctx.fillText('MY EMS — ZEBRA CR80 TEST PRINT', W / 2, H / 2 - 48);
  ctx.font = '700 22px monospace';
  ctx.fillText(`Exact Size: ${wMm.toFixed(2)} x ${hMm.toFixed(2)} mm (300 DPI)`, W / 2, H / 2 - 4);
  ctx.fillText(`Density: ${settings.density} | Offset: X ${settings.offsetX}mm, Y ${settings.offsetY}mm`, W / 2, H / 2 + 34);
  ctx.font = '600 18px Arial, sans-serif';
  ctx.fillStyle = '#475569';
  ctx.fillText('Print at 100% Actual Size • Verify border equal on all 4 sides', W / 2, H / 2 + 74);

  return canvas;
}

export async function generateCr80Pdf(
  cards: Cr80CardData[],
  school: Cr80SchoolInfo,
  settings: Cr80Settings
): Promise<{ doc: jsPDF; blob: Blob; fileName: string }> {
  const isLand = settings.orientation !== 'portrait';
  const wMm = isLand ? CR80_WIDTH_MM : CR80_HEIGHT_MM;
  const hMm = isLand ? CR80_HEIGHT_MM : CR80_WIDTH_MM;

  const doc = new jsPDF({
    orientation: isLand ? 'landscape' : 'portrait',
    unit: 'mm',
    format: [wMm, hMm],
    compress: true,
  });

  // Always Front-Only (1 CR80 page per card)
  for (let i = 0; i < cards.length; i++) {
    const card = cards[i];
    if (i > 0) doc.addPage([wMm, hMm], isLand ? 'landscape' : 'portrait');
    if (typeof document !== 'undefined') {
      const fc = await renderFrontCanvas(card, school, settings);
      doc.addImage(fc.toDataURL('image/png'), 'PNG', settings.offsetX || 0, settings.offsetY || 0, wMm, hMm);
    } else {
      doc.setFontSize(9);
      doc.text(`${school.name} — ${card.name} (${card.idNo})`, 4, 10);
      // Draw crisp vector Code-128B bars in headless Node mode too
      const { codes } = encodeCode128B(card.idNo);
      let bx = 8;
      doc.setFillColor(0, 0, 0);
      for (const code of codes) {
        const pattern = CODE128_PATTERNS[code];
        for (let k = 0; k < pattern.length; k++) {
          const w = Number(pattern[k]) * 0.25;
          if (k % 2 === 0) doc.rect(bx, hMm - 14, w, 9, 'F');
          bx += w;
        }
      }
    }
  }

  const label = cards.length === 1 ? cards[0].idNo.replace(/[^A-Za-z0-9_-]+/g, '_') : `Bulk_${cards.length}`;
  const fileName = `CR80_ID_${label}_${isLand ? 'L' : 'P'}.pdf`;
  return { doc, blob: doc.output('blob'), fileName };
}

export async function generateCr80TestCardPdf(settings: Cr80Settings): Promise<{ doc: jsPDF; blob: Blob; fileName: string }> {
  const isLand = settings.orientation !== 'portrait';
  const wMm = isLand ? CR80_WIDTH_MM : CR80_HEIGHT_MM;
  const hMm = isLand ? CR80_HEIGHT_MM : CR80_WIDTH_MM;
  const doc = new jsPDF({
    orientation: isLand ? 'landscape' : 'portrait',
    unit: 'mm',
    format: [wMm, hMm],
  });
  if (typeof document !== 'undefined') {
    const c = renderCalibrationCanvas(settings);
    doc.addImage(c.toDataURL('image/png'), 'PNG', settings.offsetX || 0, settings.offsetY || 0, wMm, hMm);
  } else {
    doc.setFontSize(8);
    doc.text(`CR80 TEST ${wMm}x${hMm}mm`, 4, 10);
  }
  const fileName = `Zebra_CR80_Test_${isLand ? 'L' : 'P'}.pdf`;
  return { doc, blob: doc.output('blob'), fileName };
}

export function installCr80PdfGlobal(): void {
  if (typeof window !== 'undefined') {
    (window as unknown as { __MY_EMS_CR80_PDF__?: unknown }).__MY_EMS_CR80_PDF__ = {
      generateCr80Pdf,
      generateCr80TestCardPdf,
      CR80_WIDTH_MM,
      CR80_HEIGHT_MM,
      CR80_DPI,
    };
  }
}
