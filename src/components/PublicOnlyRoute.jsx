import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import RouteLoader from "./RouteLoader";

export default function PublicOnlyRoute() {
  const { loading, isVerifiedStudent } = useAuth();

  if (loading) {
    return <RouteLoader />;
  }

  if (isVerifiedStudent) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
}
