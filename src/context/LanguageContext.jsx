import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import en from '../i18n/en.json';
import de from '../i18n/de.json';

const translations = { EN: en, DE: de };

const LanguageContext = createContext(null);

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => localStorage.getItem('preferred_language') || 'EN');

  useEffect(() => {
    localStorage.setItem('preferred_language', language);
  }, [language]);

  const languages = [
    { code: 'EN', label: 'English' },
    { code: 'DE', label: 'Deutsch' },
  ];

  const currentLanguage = languages.find((l) => l.code === language) || languages[0];

  // t("nav.signIn") → "Sign In" / "Anmelden"
  // t("greeting", { name: "Alex" }) interpolates {name}
  const t = useCallback((key, vars) => {
    const dict = translations[language] || translations.EN;
    const parts = key.split('.');
    let val = dict;
    for (const part of parts) {
      val = val?.[part];
    }
    if (val == null) {
      val = parts.reduce((obj, k) => obj?.[k], translations.EN);
    }
    if (typeof val !== 'string') return key;
    if (vars) {
      return val.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? `{${k}}`);
    }
    return val;
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, languages, currentLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
};
