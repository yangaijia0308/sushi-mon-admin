import { create } from "zustand";
import type { Locale } from "@/i18n/translations";

interface LanguageState {
  locale: Locale;
  setLocale: (locale: Locale) => void;
}

export const useLanguageStore = create<LanguageState>()((set) => ({
  locale: "es",
  setLocale: (locale) => set({ locale }),
}));
