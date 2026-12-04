import { NavLink, Outlet, Link } from "react-router-dom";
import { LayoutDashboard, MapPin, Image, Users, Mail } from "lucide-react";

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
      <aside className="bg-forest text-white md:w-60 md:shrink-0">
        <div className="flex items-center justify-between px-4 py-4 md:block">
          <Link to="/" className="font-serif text-xl leading-tight">Explore Sheki</Link>
          <p className="text-xs text-white/60 md:mt-1">Admin panel</p>
        </div>
        <nav className="flex gap-1 overflow-x-auto px-2 pb-3 md:flex-col md:px-3">
          {items.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-2 whitespace-nowrap rounded-lg px-3 py-2 text-sm ${
                  isActive ? "bg-white/20" : "hover:bg-white/10"
                }`
              }
            >
              <Icon size={16} /> {label}
            </NavLink>
          ))}
          <Link to="/" className="rounded-lg px-3 py-2 text-sm text-sand hover:bg-white/10 md:mt-4">← Sayta qayıt</Link>
        </nav>
      </aside>
      <section className="flex-1 p-4 sm:p-8">
        <Outlet />
      </section>
    </div>
  );
}
