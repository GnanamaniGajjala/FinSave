import type { LanguageCode } from '../types/finsave';

export function formatINR(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(safe);
}

export function formatPercent(value: number): string {
  if (!Number.isFinite(value) || value < 0) return '0%';
  if (value > 0 && value < 1) return '<1%';
  return `${Math.round(value)}%`;
}

export function formatDate(dateStr: string, lang: LanguageCode = 'en'): string {
  const parsed = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  const locale = lang === 'te' ? 'te-IN' : lang === 'hi' ? 'hi-IN' : 'en-IN';
  return new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(parsed);
}

export function formatShortWeek(dateStr: string, lang: LanguageCode = 'en'): string {
  const parsed = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  const locale = lang === 'te' ? 'te-IN' : lang === 'hi' ? 'hi-IN' : 'en-IN';
  return new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'short',
  }).format(parsed);
}

export function formatDateTime(isoStr: string, lang: LanguageCode = 'en'): string {
  const parsed = new Date(isoStr);
  if (Number.isNaN(parsed.getTime())) return isoStr;
  const locale = lang === 'te' ? 'te-IN' : lang === 'hi' ? 'hi-IN' : 'en-IN';
  return new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  }).format(parsed);
}

export function getTodayISO(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getStartOfWeekISO(dateStr?: string): string {
  const base = dateStr ? new Date(`${dateStr}T00:00:00`) : new Date();
  if (Number.isNaN(base.getTime())) return getTodayISO();
  const day = base.getDay();
  const diff = day === 0 ? -6 : 1 - day; // Monday as start of week
  base.setDate(base.getDate() + diff);
  const y = base.getFullYear();
  const m = String(base.getMonth() + 1).padStart(2, '0');
  const d = String(base.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function generateId(prefix: string): string {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

export function extractNumberFromSpeech(raw: string): number | null {
  if (!raw) return null;
  const normalized = raw
    .toLowerCase()
    .replace(/,/g, '')
    .replace(/rupees?|rs\.?|inr|₹|రూపాయలు|रुपये|रुपए/g, ' ')
    .trim();

  // Direct digit sequence
  const directMatch = normalized.match(/\d+(\.\d+)?/);
  if (directMatch) {
    const val = Math.round(Number(directMatch[0]));
    if (Number.isFinite(val) && val > 0) {
      if (normalized.includes('thousand') || normalized.includes('వేయి') || normalized.includes('हज़ार') || normalized.includes('हजार')) {
        if (val < 100) return val * 1000;
      }
      return val;
    }
  }

  // Basic word-to-number fallback for common English values
  const wordValues: Record<string, number> = {
    one: 1,
    two: 2,
    three: 3,
    four: 4,
    five: 5,
    six: 6,
    seven: 7,
    eight: 8,
    nine: 9,
    ten: 10,
    fifteen: 15,
    twenty: 20,
    hundred: 100,
    thousand: 1000,
  };
  const tokens = normalized.split(/\s+/);
  let total = 0;
  let current = 0;
  let matched = false;
  for (const token of tokens) {
    if (wordValues[token] !== undefined) {
      matched = true;
      const v = wordValues[token];
      if (v === 100) {
        current = (current || 1) * 100;
      } else if (v === 1000) {
        total += (current || 1) * 1000;
        current = 0;
      } else {
        current += v;
      }
    }
  }
  const result = total + current;
  return matched && result > 0 ? result : null;
}

export function roundToNearestTen(amount: number): number {
  return Math.max(0, Math.round(amount / 10) * 10);
}

export function interpolateTemplate(
  template: string,
  params: Record<string, string | number>
): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => {
    return params[key] !== undefined ? String(params[key]) : '';
  });
}
