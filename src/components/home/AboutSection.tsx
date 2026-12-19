import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { useT } from "@/hooks/useT";
import type { TKey } from "@/i18n/translations";

const points: TKey[] = ["about.l1", "about.l2", "about.l3", "about.l4"];

export default function AboutSection() {
  const t = useT();
  return (
    <section className="grid items-center gap-10 lg:grid-cols-2">
      <img
        src="/images/about.jpg"
        alt="Sheki"
        className="h-80 w-full rounded-2xl border border-line bg-surface-2 object-cover lg:h-[420px]"
      />
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-accent">{t("about.label")}</p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">{t("about.title")}</h2>
        <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted">{t("about.text")}</p>
        <ul className="mt-6 space-y-3 text-sm">
          {points.map((p) => (
            <li key={p} className="flex items-start gap-3">
              <Check size={18} className="mt-0.5 shrink-0 text-accent" />
              <span>{t(p)}</span>
            </li>
          ))}
        </ul>
        <Link
          to="/travel-guide"
          className="mt-8 inline-flex rounded-full bg-accent px-6 py-3 text-sm font-semibold text-onaccent transition hover:bg-accent-dark"
        >
          {t("about.more")}
        </Link>
      </div>
    </section>
  );
}
