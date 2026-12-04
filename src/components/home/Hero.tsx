import { Link } from "react-router-dom";
import { useT } from "@/hooks/useT";

export default function Hero() {
  const t = useT();
  return (
    <section
      className="relative flex min-h-[560px] items-center bg-forest bg-cover bg-center"
      style={{ backgroundImage: "url(/images/hero.jpg)" }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/20" />
      <div className="relative mx-auto w-full max-w-7xl px-4 pb-12 pt-28 text-white sm:px-6">
        <h1 className="font-serif text-6xl font-semibold leading-none lg:text-8xl">
          Explore <br />
          <span className="ml-10 font-bold sm:ml-16">Sheki</span>
        </h1>
        <p className="mt-5 font-serif text-xl italic sm:text-2xl">{t("hero.subtitle")}</p>
        <Link
          to="/destinations"
          className="mt-8 inline-block rounded-full bg-sand px-7 py-3 text-sm font-semibold text-forest"
        >
          {t("hero.cta")}
        </Link>
      </div>
    </section>
  );
}
