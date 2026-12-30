import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  LANGUAGES,
  TRANSLATIONS,
  type LanguageCode,
} from "@/i18n/translations";
import { LanguageContext, type LanguageContextValue } from "@/context/useLanguage";

const STORAGE_KEY = "manasek-language";

const isValidLanguage = (value: string | null): value is LanguageCode =>
  value === "en" || value === "ar" || value === "ur" || value === "fr" || value === "id";

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<LanguageCode>(() => {
    if (typeof window === "undefined") return "en";
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (isValidLanguage(saved)) return saved;
    } catch {
      // Ignore storage access errors in restricted preview contexts.
    }
    return "en";
  });

  const setLanguage = useCallback((code: LanguageCode) => {
    setLanguageState(code);
    try {
      window.localStorage.setItem(STORAGE_KEY, code);
    } catch {
      // Ignore storage access errors.
    }
  }, []);

  const currentMeta = useMemo(
    () => LANGUAGES.find((item) => item.code === language) ?? LANGUAGES[0],
    [language],
  );
  const copy = TRANSLATIONS[language];
  const dir = currentMeta.dir;
  const isRtl = dir === "rtl";

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = dir;
    document.title = copy.meta.title;
  }, [language, dir, copy.meta.title]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      setLanguage,
      dir,
      isRtl,
      currentMeta,
      copy,
      languages: LANGUAGES,
    }),
    [language, setLanguage, dir, isRtl, currentMeta, copy],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}
