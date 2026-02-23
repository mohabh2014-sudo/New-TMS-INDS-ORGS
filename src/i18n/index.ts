// Translation system - types inferred from JSON structure
import enTranslations from './en.json';
import arTranslations from './ar.json';

// Force TypeScript to re-evaluate the JSON types
type EnTranslations = typeof enTranslations;
type ArTranslations = typeof arTranslations;

export const translations: { en: EnTranslations; ar: ArTranslations } = {
  en: enTranslations,
  ar: arTranslations,
};

export type Language = 'en' | 'ar';
export type TranslationKey = EnTranslations;

// Helper function for template interpolation
export function interpolate(template: string, values: Record<string, string>): string {
  return template.replace(/\{\{(\w+)\}\}/g, (_, key) => values[key] || '');
}
