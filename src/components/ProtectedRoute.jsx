import { useEffect } from "react";
import { signOut } from "firebase/auth";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { auth } from "../lib/firebase";
import RouteLoader from "./RouteLoader";

export default function ProtectedRoute() {
  const { user, loading, isVerifiedStudent } = useAuth();
  const location = useLocation();

  useEffect(() => {
    if (loading || !user || isVerifiedStudent) {
      return;
    }

    void signOut(auth);
  }, [isVerifiedStudent, loading, user]);

  if (loading || (user && !isVerifiedStudent)) {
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
