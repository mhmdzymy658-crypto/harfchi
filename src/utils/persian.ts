const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

export function toPersianDigits(value: number | string): string {
  return String(value).replace(/\d/g, (d) => PERSIAN_DIGITS[Number(d)] ?? d);
}

/**
 * Standardizes Arabic/variant characters to modern Persian standard letters.
 * Keeps آ distinct from ا so puzzles remain orthographically authentic.
 */
export function normalizePersian(input: string): string {
  return input
    .trim()
    .replace(/[\u200c\u200d\s]+/g, '')
    .replace(/ي/g, 'ی')
    .replace(/ى/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/ة/g, 'ه')
    .replace(/ۀ/g, 'ه')
    .replace(/ؤ/g, 'و')
    .replace(/أ|إ/g, 'ا')
    .replace(/[\u064B-\u065F\u0670]/g, ''); // remove diacritics
}

export function splitLetters(word: string): string[] {
  return Array.from(normalizePersian(word));
}

/**
 * Checks whether `word` can be formed using the multiset of `wheelLetters`.
 */
export function canFormFromLetters(word: string, wheelLetters: string[]): boolean {
  const chars = splitLetters(word);
  if (chars.length === 0 || chars.length > wheelLetters.length) return false;

  const pool = new Map<string, number>();
  for (const ch of wheelLetters) {
    const n = normalizePersian(ch);
    pool.set(n, (pool.get(n) ?? 0) + 1);
  }

  for (const ch of chars) {
    const remaining = pool.get(ch) ?? 0;
    if (remaining <= 0) return false;
    pool.set(ch, remaining - 1);
  }
  return true;
}

export function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function getTodayDateKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getDifficultyLabel(tier: 'easy' | 'medium' | 'hard' | 'pro'): string {
  switch (tier) {
    case 'easy':
      return 'آسان';
    case 'medium':
      return 'متوسط';
    case 'hard':
      return 'سخت';
    case 'pro':
      return 'حرفه‌ای';
  }
}
