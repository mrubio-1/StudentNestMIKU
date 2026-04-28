import { useEffect, useState } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { getProfile, isProfileComplete } from "../lib/api/profile";
import RouteLoader from "./RouteLoader";

export default function ProfileCompletionGate() {
  const location = useLocation();
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [profileComplete, setProfileComplete] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadProfile() {
      setLoading(true);
      const profile = await getProfile("me", user);

      if (active) {
        setProfileComplete(isProfileComplete(profile));
        setLoading(false);
      }
    }

    if (user) {
      void loadProfile();
    }

    return () => {
      active = false;
    };
  }, [user, location.pathname]);

  if (loading) {
    return <RouteLoader />;
  }

  if (!profileComplete && location.pathname !== "/onboarding") {
    return <Navigate to="/onboarding" replace />;
  }

  if (profileComplete && location.pathname === "/onboarding") {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
}
