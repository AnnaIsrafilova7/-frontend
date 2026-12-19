import { Link } from "react-router-dom";
import { useT } from "@/hooks/useT";

export default function NotFound() {
  const t = useT();
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="text-6xl font-semibold tracking-tight text-accent">404</h1>
      <p className="mt-3 text-muted">{t("notfound.text")}</p>
      <Link to="/" className="mt-6 inline-block rounded-full bg-accent px-6 py-3 text-sm font-semibold text-onaccent">
        {t("notfound.home")}
      </Link>
    </div>
  );
}
