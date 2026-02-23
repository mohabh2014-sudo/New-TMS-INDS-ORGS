import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { translations, type Language } from '@/i18n';

// Type inferred from en.json structure - includes accreditation and approver sections
type TranslationType = typeof translations.en;

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: TranslationType;
  isRTL: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en');

  const isRTL = language === 'ar';

  useEffect(() => {
    const saved = localStorage.getItem('ncosh-language');
    if (saved === 'ar' || saved === 'en') {
      setLanguageState(saved);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('ncosh-language', language);
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language, isRTL]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const t = translations[language];

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, isRTL }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  // Fallback to avoid a full blank screen if the provider tree is temporarily
  // unavailable (e.g. during dev reloads). The proper fix is still to ensure
  // LanguageProvider wraps the app.
  if (context === undefined) {
    if (import.meta.env.DEV) {
      // eslint-disable-next-line no-console
      console.warn('useLanguage used without LanguageProvider; using fallback values.');
    }

    return {
      language: 'en' as const,
      setLanguage: () => {
        // no-op (provider is required for real updates)
      },
      t: translations.en,
      isRTL: false,
    };
  }

  return context;
}
