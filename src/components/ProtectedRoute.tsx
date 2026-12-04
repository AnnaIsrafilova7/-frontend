import { Navigate, Outlet } from "react-router-dom";
import { useAppSelector } from "@/app/hooks";

export default function ProtectedRoute({ adminOnly = false }: { adminOnly?: boolean }) {
  const user = useAppSelector((s) => s.auth.user);

  if (!user) return <Navigate to="/login" replace />;
  if (adminOnly && user.role !== "admin") return <Navigate to="/" replace />;

  return <Outlet />;
}
