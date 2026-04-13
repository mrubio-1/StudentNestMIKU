import { useEffect, useState } from "react";
import {
  browserLocalPersistence,
  onAuthStateChanged,
  reload,
  setPersistence,
  signOut,
} from "firebase/auth";
import { auth } from "../lib/firebase";
import { isLsuEmail } from "../lib/auth";
import AuthContext from "./auth-context";

function mapUser(user) {
  if (!user) {
    return null;
  }

  return {
    uid: user.uid,
    email: user.email,
    displayName: user.displayName,
    emailVerified: user.emailVerified,
  };
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    void setPersistence(auth, browserLocalPersistence).catch(() => {
      // Local persistence is best-effort in dev and should not block auth.
    });

    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(mapUser(nextUser));
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  async function refreshUser() {
    if (!auth.currentUser) {
      setUser(null);
      return null;
    }

    await reload(auth.currentUser);

    const nextUser = mapUser(auth.currentUser);
    setUser(nextUser);

    return nextUser;
  }

  async function logout() {
    await signOut(auth);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isVerifiedStudent: Boolean(
          user?.email && user.emailVerified && isLsuEmail(user.email),
        ),
        refreshUser,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
