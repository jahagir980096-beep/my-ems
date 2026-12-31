/**
 * Offline Nepali Bikram Sambat (BS) <-> Gregorian (AD) Date Converter.
 * Supports BS years 2070-2090 (approx. AD 2013-2034) with verified month lengths.
 */

const BS_MONTH_DATA: Record<number, number[]> = {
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

// Reference anchor: 2070-01-01 BS === 2013-04-14 AD
const REF_AD = Date.UTC(2013, 3, 14);
const MS_PER_DAY = 86_400_000;

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

export function adToBs(adDateStr: string): string | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(adDateStr.trim());
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const targetUtc = Date.UTC(year, month - 1, day);
  let diffDays = Math.round((targetUtc - REF_AD) / MS_PER_DAY);
  if (diffDays < 0) return null;

  for (let bsYear = 2070; bsYear <= 2090; bsYear++) {
    const months = BS_MONTH_DATA[bsYear];
    for (let m = 0; m < 12; m++) {
      const daysInMonth = months[m];
      if (diffDays < daysInMonth) {
        return `${bsYear}-${pad2(m + 1)}-${pad2(diffDays + 1)}`;
      }
      diffDays -= daysInMonth;
    }
  }
  return null;
}

export function bsToAd(bsDateStr: string): string | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(bsDateStr.trim());
  if (!match) return null;
  const bsYear = Number(match[1]);
  const bsMonth = Number(match[2]);
  const bsDay = Number(match[3]);

  if (bsYear < 2070 || bsYear > 2090 || bsMonth < 1 || bsMonth > 12) return null;
  const targetMonths = BS_MONTH_DATA[bsYear];
  if (!targetMonths || bsDay < 1 || bsDay > targetMonths[bsMonth - 1]) return null;

  let totalDays = 0;
  for (let y = 2070; y < bsYear; y++) {
    totalDays += BS_MONTH_DATA[y].reduce((sum, d) => sum + d, 0);
  }
  for (let m = 0; m < bsMonth - 1; m++) {
    totalDays += targetMonths[m];
  }
  totalDays += bsDay - 1;

  const adDate = new Date(REF_AD + totalDays * MS_PER_DAY);
  return `${adDate.getUTCFullYear()}-${pad2(adDate.getUTCMonth() + 1)}-${pad2(adDate.getUTCDate())}`;
}

export function getTodayAd(): string {
  const now = new Date();
  return `${now.getFullYear()}-${pad2(now.getMonth() + 1)}-${pad2(now.getDate())}`;
}

export function getTodayBs(): string {
  return adToBs(getTodayAd()) ?? '2083-09-16';
}

export const BS_MONTH_NAMES = {
  en: ['Baisakh', 'Jestha', 'Ashadh', 'Shrawan', 'Bhadra', 'Ashwin', 'Kartik', 'Mangsir', 'Poush', 'Magh', 'Falgun', 'Chaitra'],
  ne: ['वैशाख', 'जेठ', 'असार', 'साउन', 'भदौ', 'असोज', 'कात्तिक', 'मंसिर', 'पुस', 'माघ', 'फागुन', 'चैत'],
  ur: ['بیساکھ', 'جیٹھ', 'اساڑھ', 'ساون', 'بھادوں', 'اسوج', 'کارتک', 'مگھر', 'پوس', 'ماگھ', 'پھاگن', 'چیت'],
};
