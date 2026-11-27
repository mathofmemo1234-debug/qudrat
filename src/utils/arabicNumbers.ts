const ARABIC_INDIC_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];

/**
 * Converts Western ASCII digits (0-9) to Eastern Arabic-Indic digits (٠-٩).
 */
export function toArabicDigits(input: string | number): string {
  return String(input).replace(/[0-9]/g, (d) => ARABIC_INDIC_DIGITS[Number(d)]);
}

/**
 * Converts Eastern Arabic-Indic (٠-٩) and Extended Arabic-Indic (۰-۹) digits to Western ASCII digits (0-9).
 */
export function toWesternDigits(input: string): string {
  return input
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0));
}

/**
 * Normalizes Arabic text for deduplication and fuzzy search:
 * - Strips diacritics (tashkeel) and tatweel
 * - Normalizes Alef forms (أ إ آ ٱ -> ا), Teh Marbuta (ة -> ه), Alef Maksura (ى -> ي)
 * - Normalizes Arabic-Indic digits to Western digits
 * - Collapses extra whitespace and strips math DSL delimiters
 */
export function normalizeArabic(text: string): string {
  return toWesternDigits(text)
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .replace(/\[\[|\]\]/g, ' ')
    .replace(/٫/g, '.')
    .replace(/[،؛؟!.,:()[\]{}]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}
