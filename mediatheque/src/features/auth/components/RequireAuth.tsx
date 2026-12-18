import { Navigate, Outlet, useLocation } from "react-router";
import { useAuthStore } from "../store";
import type { User } from "../api";

export function RequireAuth({ role }: { role?: User["role"] }) {
  const user = useAuthStore((state) => state.user);
  const location = useLocation();

  if (user === null) {
    return (
      <Navigate
        to={`/login?redirect=${encodeURIComponent(location.pathname)}`}
        replace
      />
    );
  }
  if (role !== undefined && user.role !== role) {
    return <Navigate to="/catalogue" replace />;
  }
  return <Outlet />;
}
