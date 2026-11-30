import {createContext, useContext, useEffect, useState, type ReactNode} from 'react';

export type Language = 'pt' | 'en';

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: (pt: string, en: string) => string;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'pt',
  setLang: () => {},
  toggleLang: () => {},
  t: (pt) => pt,
});

export function LanguageProvider({children}: {children: ReactNode}) {
  const [lang, setLangState] = useState<Language>(() => {
    if (typeof window === 'undefined') return 'pt';
    const saved = window.localStorage.getItem('dolphin_lang');
    return saved === 'en' ? 'en' : 'pt';
  });

  useEffect(() => {
    document.documentElement.lang = lang === 'en' ? 'en' : 'pt-MZ';
    try {
      window.localStorage.setItem('dolphin_lang', lang);
    } catch {
      // ignore storage failures
    }
  }, [lang]);

  function setLang(next: Language) {
    setLangState(next);
  }

  function toggleLang() {
    setLangState((prev) => (prev === 'pt' ? 'en' : 'pt'));
  }

  function t(pt: string, en: string): string {
    return lang === 'en' ? en : pt;
  }

  return (
    <LanguageContext.Provider value={{lang, setLang, toggleLang, t}}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}
