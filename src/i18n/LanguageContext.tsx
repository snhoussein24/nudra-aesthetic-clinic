import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { UI_COPY, type Lang } from './translations';

interface LanguageContextValue {
  lang: Lang;
  isRtl: boolean;
  toggleLang: () => void;
  setLang: (lang: Lang) => void;
  copy: (typeof UI_COPY)[Lang];
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function getInitialLang(): Lang {
  if (typeof window === 'undefined') return 'ar';
  try {
    return window.localStorage.getItem('nudra-lang') === 'en' ? 'en' : 'ar';
  } catch {
    return 'ar';
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(getInitialLang);

  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = UI_COPY[lang].pageTitle;
    try {
      window.localStorage.setItem('nudra-lang', lang);
    } catch {
      // Ignore storage restrictions
    }
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((prev) => (prev === 'ar' ? 'en' : 'ar'));
  }, []);

  return (
    <LanguageContext.Provider
      value={{
        lang,
        isRtl: lang === 'ar',
        toggleLang,
        setLang,
        copy: UI_COPY[lang],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
