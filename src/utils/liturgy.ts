import { BibleRef, MasaLiturgi, ServiceOccurrence, ServiceRule } from '../types/church';

export interface MasaStyle {
  key: MasaLiturgi;
  aksen: string;
  deep: string;
  soft: string;
  border: string;
  fg: string;
  glow: string;
  safeText: string;
  liturgicalColor: string;
  label: string;
  upper: string;
  heroLabel: string;
  contrastRatio: string;
}

const FIXED_BRAND = {
  aksen: '#1C1A17',
  deep: '#221E1A',
  soft: 'rgba(28, 26, 23, 0.06)',
  border: 'rgba(226, 180, 120, 0.28)',
  fg: '#FBF8F2',
  glow: '#E2B478',
  safeText: '#7A5A12',
} as const;

export const MASA_CONFIG: Record<MasaLiturgi, MasaStyle> = {
  biasa: {
    key: 'biasa',
    ...FIXED_BRAND,
    liturgicalColor: '#3B6E52',
    label: 'Masa Biasa',
    upper: 'MASA BIASA',
    heroLabel: 'Masa Biasa',
    contrastRatio: '14,8:1',
  },
  adven: {
    key: 'adven',
    ...FIXED_BRAND,
    liturgicalColor: '#7E5BA6',
    label: 'Adven',
    upper: 'MASA ADVEN',
    heroLabel: 'Adven II',
    contrastRatio: '14,8:1',
  },
  natal: {
    key: 'natal',
    ...FIXED_BRAND,
    liturgicalColor: '#E5C158',
    label: 'Natal',
    upper: 'MASA NATAL',
    heroLabel: 'Masa Natal',
    contrastRatio: '14,8:1',
  },
  prapaska: {
    key: 'prapaska',
    ...FIXED_BRAND,
    liturgicalColor: '#8C4A6B',
    label: 'Pra-Paska',
    upper: 'MASA PRA-PASKA',
    heroLabel: 'Masa Pra-Paska',
    contrastRatio: '14,8:1',
  },
  pentakosta: {
    key: 'pentakosta',
    ...FIXED_BRAND,
    liturgicalColor: '#C94A3F',
    label: 'Pentakosta',
    upper: 'PENTAKOSTA',
    heroLabel: 'Pentakosta',
    contrastRatio: '14,8:1',
  },
};

const MONTHS_ID = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
];

const DAYS_ID = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

/**
 * Formats a Bible reference string cleanly, e.g. "Yesaya 40:1-11" or "Mazmur 85:8-13"
 */
export function formatBibleRef(ref: BibleRef): string {
  const verses = ref.verseEnd && ref.verseEnd !== ref.verseStart
    ? `${ref.verseStart}-${ref.verseEnd}`
    : `${ref.verseStart}`;
  return `${ref.book} ${ref.chapter}:${verses}`;
}

/**
 * Builds an official SABDA lookup URL without copying Bible text into the app.
 */
export function getSabdaUrl(ref: BibleRef): string {
  const query = encodeURIComponent(formatBibleRef(ref));
  return `https://alkitab.sabda.org/passage.php?passage=${query}`;
}

/**
 * Computes natural Indonesian relative day label between reference ISO date and target ISO date.
 */
export function getRelativeDayLabel(targetISO: string, referenceISO: string): string {
  const t = new Date(`${targetISO}T00:00:00`);
  const r = new Date(`${referenceISO}T00:00:00`);
  const diffDays = Math.round((t.getTime() - r.getTime()) / (1000 * 60 * 60 * 24));
  if (diffDays === 0) return 'Hari ini';
  if (diffDays === 1) return 'Besok';
  if (diffDays === -1) return 'Kemarin';
  if (diffDays > 1) return `${diffDays} hari lagi`;
  return `${Math.abs(diffDays)} hari lalu`;
}

export function formatIndonesianDate(dateISO: string): {
  dayName: string;
  dayNum: string;
  monthName: string;
  year: string;
  full: string;
} {
  const d = new Date(`${dateISO}T00:00:00`);
  const dayName = DAYS_ID[d.getDay()];
  const dayNum = String(d.getDate());
  const monthName = MONTHS_ID[d.getMonth()];
  const year = String(d.getFullYear());
  return {
    dayName,
    dayNum,
    monthName,
    year,
    full: `${dayName}, ${dayNum} ${monthName} ${year}`,
  };
}

/**
 * Computes liturgical season from a given calendar date (simplified ecclesiastical calendar).
 */
export function detectMasaFromDate(date: Date): MasaLiturgi {
  const year = date.getFullYear();
  const month = date.getMonth(); // 0-indexed
  const day = date.getDate();

  // Dec 25 -> Jan 5: Natal
  if ((month === 11 && day >= 25) || (month === 0 && day <= 6)) {
    return 'natal';
  }

  // Advent: 4 Sundays before Dec 25
  const dec25 = new Date(year, 11, 25);
  const dec25Dow = dec25.getDay();
  const daysToFourthAdventSunday = dec25Dow === 0 ? 7 : dec25Dow;
  const adventStart = new Date(year, 11, 25 - daysToFourthAdventSunday - 21);
  if (date >= adventStart && date < dec25) {
    return 'adven';
  }

  // Computus for Easter Sunday
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const easterMonth = Math.floor((h + l - 7 * m + 114) / 31) - 1;
  const easterDay = ((h + l - 7 * m + 114) % 31) + 1;
  const easter = new Date(year, easterMonth, easterDay);

  const ashWednesday = new Date(easter);
  ashWednesday.setDate(easter.getDate() - 46);

  if (date >= ashWednesday && date < easter) {
    return 'prapaska';
  }

  const pentecostStart = new Date(easter);
  pentecostStart.setDate(easter.getDate() + 49);
  const pentecostEnd = new Date(easter);
  pentecostEnd.setDate(easter.getDate() + 56);

  if (date >= pentecostStart && date <= pentecostEnd) {
    return 'pentakosta';
  }

  return 'biasa';
}

const MONTHS_SHORT_ID = [
  'JAN', 'FEB', 'MAR', 'APR', 'MEI', 'JUN',
  'JUL', 'AGU', 'SEP', 'OKT', 'NOV', 'DES',
];

export function getTodayISO(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getShortMonthID(dateISO: string): string {
  const d = new Date(`${dateISO}T00:00:00`);
  return Number.isNaN(d.getTime()) ? 'DES' : MONTHS_SHORT_ID[d.getMonth()];
}

export function getGreetingIndonesian(): string {
  const hour = new Date().getHours();
  if (hour < 11) return 'Selamat pagi';
  if (hour < 15) return 'Selamat siang';
  if (hour < 18) return 'Selamat sore';
  return 'Selamat malam';
}

export function getPostActivityImage(post: {
  title: string;
  categoryTag: string;
  category: string;
}): string {
  const t = post.title.toLowerCase();
  if (t.includes('paduan suara') || t.includes('natal')) {
    return '/images/activities/activity-choir.jpg';
  }
  if (t.includes('adven') || t.includes('lilin')) {
    return '/images/activities/activity-advent.jpg';
  }
  if (post.categoryTag === 'MAJELIS' || t.includes('rapat')) {
    return '/images/activities/activity-council.jpg';
  }
  if (post.categoryTag === 'PELKAT' || t.includes('pemuda')) {
    return '/images/pelayan-fellowship.jpg';
  }
  if (post.category === 'artikel') {
    return '/images/fellowship-warm.jpg';
  }
  return '/images/fellowship-warm.jpg';
}

const DOW_SHORT_ID = ['MIN', 'SEN', 'SEL', 'RAB', 'KAM', 'JUM', 'SAB'];

/**
 * Generates a 7-day rolling schedule starting from today (or `startDate`)
 * based on `serviceRules`, preserving any manual overrides/cancellations in `overrides`.
 */
export function generateRollingOccurrences(
  rules: ServiceRule[],
  overrides: ServiceOccurrence[],
  startDate: Date = new Date()
): ServiceOccurrence[] {
  const base = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate());
  const result: ServiceOccurrence[] = [];

  for (let offset = 0; offset < 7; offset += 1) {
    const d = new Date(base);
    d.setDate(base.getDate() + offset);

    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    const dateISO = `${y}-${m}-${day}`;
    const dow = DOW_SHORT_ID[d.getDay()];
    const dayNum = String(d.getDate());

    const matchingRules = rules.filter((r) => r.dayOfWeek === d.getDay());
    for (const rule of matchingRules) {
      const existing = overrides.find((o) => o.ruleId === rule.id && o.dateISO === dateISO);
      if (existing) {
        result.push(existing);
      } else {
        result.push({
          id: `occ-${rule.id}-${dateISO}`,
          ruleId: rule.id,
          dateISO,
          dow,
          dayNum,
          category: rule.category,
          time: rule.time,
          name: rule.name,
          subtitle: rule.fullName,
          place: rule.place,
          isHighlighted: rule.category === 'raya',
        });
      }
    }
  }

  return result;
}
