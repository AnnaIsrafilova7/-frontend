import { Link } from "react-router-dom";
import { useT } from "@/hooks/useT";
import type { TKey } from "@/i18n/translations";

const links: { to: string; label: TKey }[] = [
  { to: "/", label: "nav.home" },
  { to: "/destinations", label: "nav.destinations" },
  { to: "/gallery", label: "nav.gallery" },
  { to: "/travel-guide", label: "nav.guide" },
  { to: "/contact", label: "nav.contact" },
];

export default function Footer() {
  const t = useT();
  return (
    <footer className="mt-12 bg-forest-dark text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 py-6 text-sm sm:px-6 lg:flex-row lg:justify-between">
        <span className="font-serif text-lg">Explore Sheki</span>
        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
          {links.map((l) => (
            <Link key={l.to} to={l.to} className="hover:text-sand">{t(l.label)}</Link>
          ))}
        </nav>
        <p className="text-xs text-white/70">{t("footer.rights")}</p>
      </div>
    </footer>
  );
}
