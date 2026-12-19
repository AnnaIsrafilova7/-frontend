import { Brush, Landmark, Mountain, Utensils, type LucideIcon } from "lucide-react";
import { useT } from "@/hooks/useT";
import type { TKey } from "@/i18n/translations";

const items: { icon: LucideIcon; title: TKey; text: TKey }[] = [
  { icon: Landmark, title: "why.c1.title", text: "why.c1.text" },
  { icon: Brush, title: "why.c2.title", text: "why.c2.text" },
  { icon: Mountain, title: "why.c3.title", text: "why.c3.text" },
  { icon: Utensils, title: "why.c4.title", text: "why.c4.text" },
];

export default function WhySheki() {
  const t = useT();
  return (
    <section>
      <p className="text-xs font-semibold uppercase tracking-widest text-accent">{t("why.label")}</p>
      <div className="mt-2 flex flex-col justify-between gap-3 lg:flex-row lg:items-end">
        <h2 className="max-w-md text-3xl font-semibold tracking-tight sm:text-4xl">{t("why.title")}</h2>
        <p className="max-w-md text-sm leading-relaxed text-muted">{t("why.sub")}</p>
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map(({ icon: Icon, title, text }) => (
          <div key={title} className="rounded-2xl border border-line bg-surface p-6 transition hover:border-accent/50">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent/15 text-accent">
              <Icon size={20} />
            </span>
            <h3 className="mt-5 text-lg font-semibold">{t(title)}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{t(text)}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
