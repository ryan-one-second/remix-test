export const locales = ['ko', 'en', 'cn', 'jp', 'vn', 'th', 'id', 'in', 'pk', 'pt'] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = 'ko';

export const localeNames: Record<Locale, string> = {
    ko: '한국어', // Korean
    en: 'English', // English
    cn: '中文 (普通话)', // Chinese (Mandarin)
    jp: '日本語', // Japanese
    vn: 'Tiếng Việt', // Vietnamese
    th: 'ไทย', // Thai
    id: 'Bahasa Indonesia', // Indonesian
    in: 'हिन्दी', // Hindi
    pk: 'اردو', // Urdu
    pt: 'Português', // Portuguese
};