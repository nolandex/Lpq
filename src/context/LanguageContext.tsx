import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Locale, translations } from "../lib/translations";

const LanguageContext = createContext({
  locale: "id-ID" as Locale,
  setLocale: (l: Locale) => {},
  t: (key: string) => key,
  formatPrice: (price: number) => `$${price}`,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>("id-ID");

  useEffect(() => {
    const lang = translations[locale] || translations["en-US"];
    document.documentElement.style.setProperty("--brand-accent", (lang as any).color);
  }, [locale]);

  const t = (key: string) => {
    const lang = translations[locale] || translations["en-US"];
    return (lang as any)[key] || key;
  };
  const formatPrice = (price: number) => `$${price}`;
  return (
    <LanguageContext.Provider value={{ locale, setLocale, t, formatPrice }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
