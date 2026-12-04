import { Globe } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import { setLang } from "@/features/lang/langSlice";
import type { Lang } from "@/i18n/translations";

const langs: Lang[] = ["en", "az"];

export default function LanguageSwitcher() {
  const lang = useAppSelector((s) => s.lang.lang);
  const dispatch = useAppDispatch();

  return (
    <div className="flex items-center gap-1 text-xs">
      <Globe size={14} aria-hidden="true" />
      {langs.map((l) => (
        <button
          key={l}
          onClick={() => dispatch(setLang(l))}
          aria-pressed={lang === l}
          className={`rounded-full px-2 py-1 font-semibold uppercase ${
            lang === l ? "bg-sand text-forest" : "hover:bg-white/10"
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}
