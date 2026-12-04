import { Link } from "react-router-dom";
import { useT } from "@/hooks/useT";

export default function AboutSection() {
  const t = useT();
  return (
    <div>
      <img src="/images/about.jpg" alt="Kish Alban Temple" className="h-52 w-full rounded-2xl bg-sand/40 object-cover" />
      <p className="mt-5 text-xs font-semibold tracking-[0.18em]">{t("about.label")}</p>
      <h2 className="mt-2 font-serif text-3xl font-semibold">{t("about.title")}</h2>
      <p className="mt-3 text-sm leading-relaxed text-forest/70">{t("about.text")}</p>
      <Link to="/travel-guide" className="mt-4 inline-block rounded-full bg-forest px-5 py-2 text-sm text-white">
        {t("about.more")}
      </Link>
    </div>
  );
}
