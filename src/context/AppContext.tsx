import React, { createContext, useContext, useState, useEffect } from 'react';
import type { Language, AppContextType, Translations } from '../types';
import { en } from '../i18n/en';
import { fr } from '../i18n/fr';
import { ar } from '../i18n/ar';

const translations: Record<Language, Translations> = { en, fr, ar };

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    return (localStorage.getItem('iris-lang') as Language) || 'fr';
  });

  const isRTL = language === 'ar';

  useEffect(() => {
    localStorage.setItem('iris-lang', language);
    document.documentElement.lang = language;
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
  }, [language, isRTL]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const value: AppContextType = {
    language,
    setLanguage,
    t: translations[language],
    isRTL,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextType {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
