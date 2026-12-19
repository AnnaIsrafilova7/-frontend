import { NavLink, Outlet, Link } from "react-router-dom";
import { LayoutDashboard, Leaf, MapPin, Image, Users, Mail } from "lucide-react";

const items = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/admin/destinations", label: "Destinations", icon: MapPin, end: false },
  { to: "/admin/gallery", label: "Gallery", icon: Image, end: false },
  { to: "/admin/users", label: "Users", icon: Users, end: false },
  { to: "/admin/messages", label: "Messages", icon: Mail, end: false },
];

export default function AdminLayout() {
  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <aside className="border-b border-line bg-surface md:w-60 md:shrink-0 md:border-b-0 md:border-r">
        <div className="flex items-center justify-between px-4 py-5 md:block">
          <Link to="/" className="flex items-center gap-2 font-semibold">
            <Leaf size={22} className="text-accent" /> Explore Sheki
          </Link>
          <p className="text-xs text-muted md:mt-1">Admin panel</p>
        </div>
        <nav className="flex gap-1 overflow-x-auto px-2 pb-3 md:flex-col md:px-3">
          {items.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-2 whitespace-nowrap rounded-lg px-3 py-2 text-sm transition ${
                  isActive ? "bg-accent font-semibold text-onaccent" : "text-ink/80 hover:bg-surface-2"
                }`
              }
            >
              <Icon size={16} /> {label}
            </NavLink>
          ))}
          <Link to="/" className="rounded-lg px-3 py-2 text-sm text-accent hover:bg-surface-2 md:mt-4">← Sayta qayıt</Link>
        </nav>
      </aside>
      <section className="flex-1 p-4 sm:p-8">
        <Outlet />
      </section>
    </div>
  );
}
