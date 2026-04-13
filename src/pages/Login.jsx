import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { ArrowRight, Mail, ShieldCheck, Sparkles } from "lucide-react";
import { signInWithEmailAndPassword, signOut } from "firebase/auth";
import Navbar from "../components/Navbar";
import { auth } from "../lib/firebase";
import {
  getFriendlyAuthError,
  isLsuEmail,
  normalizeEmail,
  sendStudentVerificationEmail,
} from "../lib/auth";
import { useAuth } from "../hooks/useAuth";

const trustPoints = [
  "Only @lsu.edu accounts can get in.",
  "Unverified accounts are blocked from protected pages.",
  "Firebase keeps your session signed in on this device.",
];

export default function Login() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { refreshUser } = useAuth();

  const redirectTo = searchParams.get("redirect") || "/dashboard";
  const cameFromVerification = searchParams.get("verified") === "1";
  const verificationRequired = searchParams.get("verification") === "required";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState(
    cameFromVerification
      ? "Your LSU email has been verified. You can log in now."
      : verificationRequired
        ? "Verify your @lsu.edu email before using StudentNest."
        : "",
  );
  const [submitting, setSubmitting] = useState(false);
  const [resending, setResending] = useState(false);

  async function handleLogin(event) {
    event.preventDefault();
    setError("");
    setMessage("");

    const normalizedEmail = normalizeEmail(email);

    if (!isLsuEmail(normalizedEmail)) {
      setError("Use your @lsu.edu email address to log in.");
      return;
    }

    if (!password) {
      setError("Enter your password to continue.");
      return;
    }

    setSubmitting(true);

    try {
      await signInWithEmailAndPassword(auth, normalizedEmail, password);
      const currentUser = await refreshUser();

      if (!currentUser?.emailVerified) {
        await signOut(auth);
        setMessage(
          "Your account exists, but your LSU email is not verified yet. Check your inbox before logging in.",
        );
        return;
      }

      navigate(redirectTo, { replace: true });
    } catch (firebaseError) {
      setError(getFriendlyAuthError(firebaseError));
    } finally {
      setSubmitting(false);
    }
  }

  async function handleResendVerification() {
    setError("");
    setMessage("");

    const normalizedEmail = normalizeEmail(email);

    if (!isLsuEmail(normalizedEmail) || !password) {
      setError(
        "Enter the same @lsu.edu email and password you used to sign up so we can resend the verification email.",
      );
      return;
    }

    setResending(true);

    try {
      const credentials = await signInWithEmailAndPassword(
        auth,
        normalizedEmail,
        password,
      );
      const result = await sendStudentVerificationEmail(credentials.user);
      await signOut(auth);

      setMessage(
        result.redirectedBackToApp
          ? "Verification email sent. After you confirm it, Firebase will bring you back here to log in."
          : "Verification email sent. Firebase could not attach the local redirect, so verify from your inbox and then return here to log in.",
      );
    } catch (firebaseError) {
      setError(getFriendlyAuthError(firebaseError));
    } finally {
      setResending(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(168,85,247,0.28),_transparent_34%),radial-gradient(circle_at_bottom_right,_rgba(250,204,21,0.18),_transparent_28%)]" />

        <div className="relative mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl gap-12 px-4 py-12 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-20">
          <div className="flex flex-col justify-center">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-purple-400/30 bg-purple-400/10 px-4 py-2 text-sm font-semibold text-purple-100">
              <Sparkles className="h-4 w-4" />
              Verified LSU community access
            </div>

            <h1 className="mt-6 max-w-xl text-4xl font-black tracking-tight text-white sm:text-5xl">
              Log back into StudentNest with your LSU email.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-slate-300">
              Student-only access keeps the roommate and housing search safer.
              Sign in with your verified <span className="font-semibold text-yellow-300">@lsu.edu</span> account to unlock the app.
            </p>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {trustPoints.map((point) => (
                <div
                  key={point}
                  className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm leading-6 text-slate-200 backdrop-blur"
                >
                  <ShieldCheck className="mb-3 h-5 w-5 text-yellow-300" />
                  {point}
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center">
            <div className="w-full rounded-[2rem] border border-white/10 bg-white p-8 text-slate-900 shadow-2xl shadow-purple-950/30 sm:p-10">
              <div className="mb-8 flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-700">
                    Login
                  </p>
                  <h2 className="mt-2 text-3xl font-bold text-slate-900">
                    Welcome back
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    Your email must be LSU-issued and verified before you can
                    access the site.
                  </p>
                </div>
                <div className="rounded-2xl bg-purple-100 p-3 text-purple-700">
                  <Mail className="h-6 w-6" />
                </div>
              </div>

              {message ? (
                <div className="mb-5 rounded-2xl border border-green-200 bg-green-50 px-4 py-3 text-sm leading-6 text-green-800">
                  {message}
                </div>
              ) : null}

              {error ? (
                <div className="mb-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-6 text-red-700">
                  {error}
                </div>
              ) : null}

              <form className="space-y-5" onSubmit={handleLogin}>
                <label className="block">
                  <span className="mb-2 block text-sm font-semibold text-slate-700">
                    LSU Email
                  </span>
                  <input
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@lsu.edu"
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-base text-slate-900 outline-none transition focus:border-purple-400 focus:bg-white focus:ring-4 focus:ring-purple-100"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-semibold text-slate-700">
                    Password
                  </span>
                  <input
                    type="password"
                    autoComplete="current-password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="Enter your password"
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-base text-slate-900 outline-none transition focus:border-purple-400 focus:bg-white focus:ring-4 focus:ring-purple-100"
                  />
                </label>

                <button
                  type="submit"
                  disabled={submitting}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-purple-700 px-5 py-3.5 text-base font-semibold text-white transition hover:bg-purple-800 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {submitting ? "Signing you in..." : "Log In"}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>

              <button
                type="button"
                onClick={handleResendVerification}
                disabled={resending}
                className="mt-4 w-full rounded-2xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-purple-300 hover:text-purple-700 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {resending
                  ? "Resending verification email..."
                  : "Resend verification email"}
              </button>

              <p className="mt-6 text-sm leading-6 text-slate-500">
                Need an account?{" "}
                <Link
                  to="/signup"
                  className="font-semibold text-purple-700 hover:text-purple-800"
                >
                  Create your LSU account
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
