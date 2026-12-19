import { useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { Heart, Leaf, Menu, X } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import { baseApi } from "@/api/baseApi";
import { logout } from "@/features/auth/authSlice";
import { useT } from "@/hooks/useT";
import type { TKey } from "@/i18n/translations";
import LanguageSwitcher from "./LanguageSwitcher";

const links: { to: string; label: TKey }[] = [
  { to: "/", label: "nav.home" },
  { to: "/destinations", label: "nav.destinations" },
  { to: "/gallery", label: "nav.gallery" },
  { to: "/travel-guide", label: "nav.guide" },
  { to: "/contact", label: "nav.contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const isHome = useLocation().pathname === "/";
  const user = useAppSelector((s) => s.auth.user);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const t = useT();

  const handleLogout = () => {
    dispatch(logout());
    dispatch(baseApi.util.resetApiState());
    setOpen(false);
    navigate("/");
  };

  return (
    <header
      className={`inset-x-0 top-0 z-50 text-ink ${
        isHome ? "absolute" : "relative border-b border-line bg-base"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-5 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5">
          <Leaf size={26} className="text-accent" />
          <span className="leading-tight">
            <span className="block text-base font-semibold tracking-wide">Explore Sheki</span>
            <span className="block text-[11px] text-muted">Azerbaijan</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 text-sm lg:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end
              className={({ isActive }) =>
                `transition ${isActive ? "text-accent" : "text-ink/80 hover:text-ink"}`
              }
            >
              {t(l.label)}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3 text-sm">
          <LanguageSwitcher />
          {user ? (
            <div className="hidden items-center gap-3 sm:flex">
              <Link to="/favorites" aria-label={t("auth.favorites")} className="text-ink/80 hover:text-accent">
                <Heart size={20} />
              </Link>
              {user.role === "admin" && (
                <Link to="/admin" className="text-ink/80 hover:text-ink">{t("auth.admin")}</Link>
              )}
              <span className="text-muted">{user.name}</span>
              <button
                onClick={handleLogout}
                className="rounded-full border border-white/25 px-4 py-2 font-medium hover:bg-white/10"
              >
                {t("auth.logout")}
              </button>
            </div>
          ) : (
            <div className="hidden items-center gap-3 sm:flex">
              <Link to="/login" className="text-ink/80 hover:text-ink">{t("auth.login")}</Link>
              <Link
                to="/register"
                className="rounded-full bg-accent px-5 py-2.5 font-semibold text-onaccent transition hover:bg-accent-dark"
              >
                {t("auth.register")}
              </Link>
            </div>
          )}
          <button className="lg:hidden" onClick={() => setOpen(!open)} aria-label={t("nav.menu")}>
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-line bg-base px-4 pb-4 lg:hidden">
          {links.map((l) => (
            <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 hover:bg-surface">
              {t(l.label)}
            </Link>
          ))}
          {user ? (
            <>
              <Link to="/favorites" onClick={() => setOpen(false)} className="px-3 py-3">{t("auth.favorites")}</Link>
              {user.role === "admin" && (
                <Link to="/admin" onClick={() => setOpen(false)} className="px-3 py-3">{t("auth.adminPanel")}</Link>
              )}
              <button onClick={handleLogout} className="mt-2 rounded-full bg-accent px-5 py-3 font-semibold text-onaccent">
                {t("auth.logout")} ({user.name})
              </button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setOpen(false)} className="px-3 py-3">{t("auth.login")}</Link>
              <Link
                to="/register"
                onClick={() => setOpen(false)}
                className="rounded-full bg-accent px-5 py-3 text-center font-semibold text-onaccent"
              >
                {t("auth.register")}
              </Link>
            </>
          )}
        </nav>
      )}
    </header>
  );
}
