import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useGetDestinationsQuery } from "@/api/destinationsApi";
import { fallbackDestinations } from "@/data/destinations";
import { useT } from "@/hooks/useT";

export default function Hero() {
  const t = useT();
  const { data } = useGetDestinationsQuery();
  const places = (data ?? fallbackDestinations).length;

  const stats = [
    { value: String(places), label: t("stats.places") },
    { value: "2019", label: t("stats.unesco") },
    { value: "5-6 h", label: t("stats.baku") },
  ];

  return (
    <section
      className="relative flex min-h-[700px] items-end bg-surface bg-cover bg-center"
      style={{ backgroundImage: "url(/images/hero.jpg)" }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-base/90 via-base/50 to-base/10" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-base to-transparent" />

      <div className="relative mx-auto w-full max-w-7xl px-4 pb-14 pt-40 sm:px-6">
        <span className="inline-block rounded-full border border-accent/40 bg-base/40 px-3 py-1 text-xs font-medium uppercase tracking-widest text-accent">
          {t("hero.tag")}
        </span>
        <h1 className="mt-5 text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
          Explore <br />
          <span className="text-accent">Sheki.</span>
        </h1>
        <p className="mt-5 max-w-md text-base text-ink/80 sm:text-lg">{t("hero.subtitle")}</p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            to="/destinations"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-onaccent transition hover:bg-accent-dark"
          >
            {t("hero.cta")} <ArrowRight size={16} />
          </Link>
          <Link
            to="/travel-guide"
            className="inline-flex items-center rounded-full border border-white/25 px-6 py-3 text-sm font-medium transition hover:bg-white/10"
          >
            {t("nav.guide")}
          </Link>
        </div>

        <div className="mt-12 grid max-w-2xl grid-cols-3 gap-px overflow-hidden rounded-2xl border border-line bg-line">
          {stats.map((s) => (
            <div key={s.label} className="bg-surface/85 px-4 py-4 backdrop-blur sm:px-6">
              <p className="text-2xl font-semibold sm:text-3xl">{s.value}</p>
              <p className="mt-1 text-xs text-muted sm:text-sm">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
