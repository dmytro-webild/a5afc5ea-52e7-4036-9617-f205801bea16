import { createContext, useContext } from "react";
import type { LanguageCode, LanguageMeta, SiteCopy } from "@/i18n/translations";

export type LanguageContextValue = {
  language: LanguageCode;
  setLanguage: (code: LanguageCode) => void;
  dir: "ltr" | "rtl";
  isRtl: boolean;
  currentMeta: LanguageMeta;
  copy: SiteCopy;
  languages: LanguageMeta[];
};

export const LanguageContext = createContext<LanguageContextValue | null>(null);

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
