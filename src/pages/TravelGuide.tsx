import { useT } from "@/hooks/useT";
import type { TKey } from "@/i18n/translations";

const tips: { title: TKey; text: TKey }[] = [
  { title: "guide.t1.title", text: "guide.t1.text" },
  { title: "guide.t2.title", text: "guide.t2.text" },
  { title: "guide.t3.title", text: "guide.t3.text" },
  { title: "guide.t4.title", text: "guide.t4.text" },
];

export default function TravelGuide() {
  const t = useT();
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
      <h1 className="text-4xl font-semibold tracking-tight">{t("guide.title")}</h1>
      <p className="mt-2 text-muted">{t("guide.subtitle")}</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {tips.map((tip, i) => (
          <div key={tip.title} className="rounded-2xl border border-line bg-surface p-6">
            <span className="text-sm font-semibold text-accent">0{i + 1}</span>
            <h2 className="mt-3 text-xl font-semibold">{t(tip.title)}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">{t(tip.text)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
