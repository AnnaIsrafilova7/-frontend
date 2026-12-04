import { useAppSelector } from "@/app/hooks";
import { translations, type TKey } from "@/i18n/translations";

export function useT() {
  const lang = useAppSelector((s) => s.lang.lang);
  return (key: TKey) => translations[lang][key];
}
