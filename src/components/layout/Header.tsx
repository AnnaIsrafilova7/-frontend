import { useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { Heart, Menu, X } from "lucide-react";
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
    <header className={`inset-x-0 top-0 z-50 text-white ${isHome ? "absolute" : "relative bg-forest"}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
        <Link to="/" className="font-serif text-xl leading-tight">
          Explore <br /> Sheki
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-sm transition ${isActive ? "bg-white/20" : "hover:bg-white/10"}`
              }
            >
              {t(l.label)}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3 text-sm">
          <LanguageSwitcher />
          {user ? (
            <div className="hidden items-center gap-1 sm:flex">
              <Link to="/favorites" aria-label={t("auth.favorites")} className="rounded-full p-2 hover:bg-white/10">
                <Heart size={20} />
              </Link>
              {user.role === "admin" && (
                <Link to="/admin" className="rounded-full px-3 py-2 hover:bg-white/10">{t("auth.admin")}</Link>
              )}
              <span className="px-2 text-white/80">{user.name}</span>
              <button onClick={handleLogout} className="rounded-full bg-sand px-4 py-2 font-semibold text-forest">
                {t("auth.logout")}
              </button>
            </div>
          ) : (
            <div className="hidden items-center gap-1 sm:flex">
              <Link to="/login" className="px-4 py-2">{t("auth.login")}</Link>
              <Link to="/register" className="rounded-full bg-sand px-5 py-2 font-semibold text-forest">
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
        <nav className="flex flex-col gap-1 bg-forest-dark px-4 pb-4 lg:hidden">
          {links.map((l) => (
            <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 hover:bg-white/10">
              {t(l.label)}
            </Link>
          ))}
          {user ? (
            <>
              <Link to="/favorites" onClick={() => setOpen(false)} className="px-3 py-3">{t("auth.favorites")}</Link>
              {user.role === "admin" && (
                <Link to="/admin" onClick={() => setOpen(false)} className="px-3 py-3">{t("auth.adminPanel")}</Link>
              )}
              <button onClick={handleLogout} className="mt-2 rounded-full bg-sand px-5 py-3 font-semibold text-forest">
                {t("auth.logout")} ({user.name})
              </button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setOpen(false)} className="px-3 py-3">{t("auth.login")}</Link>
              <Link to="/register" onClick={() => setOpen(false)} className="rounded-full bg-sand px-5 py-3 text-center font-semibold text-forest">
                {t("auth.register")}
              </Link>
            </>
          )}
        </nav>
      )}
    </header>
  );
}
