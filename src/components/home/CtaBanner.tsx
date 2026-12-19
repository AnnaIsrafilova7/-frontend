import { Link } from "react-router-dom";
import { useAppSelector } from "@/app/hooks";
import { useT } from "@/hooks/useT";

export default function CtaBanner() {
  const user = useAppSelector((s) => s.auth.user);
  const t = useT();
  return (
    <section className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-line bg-surface p-8 sm:p-12 md:flex-row md:items-center">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{t("cta.title")}</h2>
        <p className="mt-2 max-w-md text-sm text-muted">{t("cta.text")}</p>
      </div>
      <Link
        to={user ? "/favorites" : "/register"}
        className="inline-flex shrink-0 rounded-full bg-accent px-7 py-3 text-sm font-semibold text-onaccent transition hover:bg-accent-dark"
      >
        {user ? t("auth.favorites") : t("cta.button")}
      </Link>
    </section>
  );
}
