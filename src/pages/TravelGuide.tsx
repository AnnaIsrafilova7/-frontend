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
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <h1 className="font-serif text-4xl font-semibold">{t("guide.title")}</h1>
      <p className="mt-2 text-forest/70">{t("guide.subtitle")}</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {tips.map((tip) => (
          <div key={tip.title} className="rounded-2xl bg-white p-6 shadow-md">
            <h2 className="font-serif text-xl font-semibold">{t(tip.title)}</h2>
            <p className="mt-2 text-sm leading-relaxed text-forest/70">{t(tip.text)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
