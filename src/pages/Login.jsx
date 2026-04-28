import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { ArrowRight, Mail } from "lucide-react";
import { reload, signInWithEmailAndPassword, signOut } from "firebase/auth";
import Navbar from "../components/Navbar";
import { auth } from "../lib/firebase";
import {
  getFriendlyAuthError,
  isLsuEmail,
  normalizeEmail,
  sendStudentVerificationEmail,
} from "../lib/auth";

export default function Login() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const redirectTo = searchParams.get("redirect") || "/dashboard";
  const verified = searchParams.get("verified") === "1";
  const verificationRequired = searchParams.get("verification") === "required";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleLogin(event) {
    event.preventDefault();
    setError("");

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
      const credential = await signInWithEmailAndPassword(
        auth,
        normalizedEmail,
        password,
      );
      await reload(credential.user);

      if (!credential.user.emailVerified) {
        await sendStudentVerificationEmail(credential.user);
        await signOut(auth);
        setError("We sent a fresh verification link. Check your LSU inbox, spam, and quarantine before logging in.");
        return;
      }

      navigate(redirectTo, { replace: true });
    } catch (firebaseError) {
      setError(getFriendlyAuthError(firebaseError));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(168,85,247,0.28),_transparent_34%),radial-gradient(circle_at_bottom_right,_rgba(250,204,21,0.18),_transparent_28%)]" />

        <div className="relative mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl gap-12 px-4 py-12 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-20">
          <div className="flex flex-col justify-center">
            <h1 className="mt-6 max-w-xl text-4xl font-black tracking-tight text-white sm:text-5xl">
              Log in
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-slate-300">
              Use your <span className="font-semibold text-yellow-300">@lsu.edu</span>{" "}
              email and password to get back into StudentNest.
            </p>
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
                    Sign in with your @lsu.edu email.
                  </p>
                </div>
                <div className="rounded-2xl bg-purple-100 p-3 text-purple-700">
                  <Mail className="h-6 w-6" />
                </div>
              </div>

              {verified ? (
                <div className="mb-5 rounded-2xl border border-green-200 bg-green-50 px-4 py-3 text-sm leading-6 text-green-700">
                  Your LSU email is verified. Log in to finish setting up your profile.
                </div>
              ) : null}

              {verificationRequired ? (
                <div className="mb-5 rounded-2xl border border-yellow-200 bg-yellow-50 px-4 py-3 text-sm leading-6 text-yellow-800">
                  Check your LSU inbox for the verification link before continuing.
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
