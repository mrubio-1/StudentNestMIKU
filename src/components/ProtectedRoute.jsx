import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import RouteLoader from "./RouteLoader";

export default function ProtectedRoute() {
  const { user, loading, isVerifiedStudent } = useAuth();
  const location = useLocation();

  if (loading) {
    return <RouteLoader />;
  }

  if (!user || !isVerifiedStudent) {
    const params = new URLSearchParams();
    params.set("redirect", `${location.pathname}${location.search}`);

    if (user && !isVerifiedStudent) {
      params.set("verification", "required");
    }

    return (
      <Navigate
        to={{ pathname: "/login", search: `?${params.toString()}` }}
        replace
      />
    );
  }

  return <Outlet />;
}
