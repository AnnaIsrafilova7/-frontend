import { Link } from "react-router-dom";
import { useT } from "@/hooks/useT";

export default function NotFound() {
  const t = useT();
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="font-serif text-6xl font-semibold">404</h1>
      <p className="mt-3 text-forest/70">{t("notfound.text")}</p>
      <Link to="/" className="mt-6 inline-block rounded-full bg-forest px-6 py-3 text-sm text-white">{t("notfound.home")}</Link>
    </div>
  );
}
