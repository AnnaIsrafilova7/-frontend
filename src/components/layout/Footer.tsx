import { Link } from "react-router-dom";
import { Leaf } from "lucide-react";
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
    <footer className="mt-24 border-t border-line bg-base">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-5 px-4 py-8 text-sm sm:px-6 lg:flex-row lg:justify-between">
        <span className="flex items-center gap-2 font-semibold">
          <Leaf size={20} className="text-accent" /> Explore Sheki
        </span>
        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-muted">
          {links.map((l) => (
            <Link key={l.to} to={l.to} className="hover:text-accent">{t(l.label)}</Link>
          ))}
        </nav>
        <p className="text-xs text-muted">{t("footer.rights")}</p>
      </div>
    </footer>
  );
}
