import { useAppDispatch, useAppSelector } from "@/app/hooks";
import { setLang } from "@/features/lang/langSlice";
import type { Lang } from "@/i18n/translations";

const langs: Lang[] = ["en", "az"];

export default function LanguageSwitcher() {
  const lang = useAppSelector((s) => s.lang.lang);
  const dispatch = useAppDispatch();

  return (
    <div className="flex items-center rounded-full border border-white/15 p-0.5 text-xs">
      {langs.map((l) => (
        <button
          key={l}
          onClick={() => dispatch(setLang(l))}
          aria-pressed={lang === l}
          className={`rounded-full px-2.5 py-1 font-semibold uppercase transition ${
            lang === l ? "bg-accent text-onaccent" : "text-ink/70 hover:text-ink"
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}
