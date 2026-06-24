import { useLanguageStore } from "@/store/language";
import { translations } from "@/i18n/translations";

export function useTranslation() {
  const locale = useLanguageStore((s) => s.locale);
  const t = translations[locale];
  return { t, locale };
}
