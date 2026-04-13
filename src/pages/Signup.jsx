import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MailCheck, Shield, Sparkles } from "lucide-react";
import { createUserWithEmailAndPassword, signOut } from "firebase/auth";
import Navbar from "../components/Navbar";
import { auth } from "../lib/firebase";
import {
  getFriendlyAuthError,
  isLsuEmail,
  normalizeEmail,
  sendStudentVerificationEmail,
} from "../lib/auth";

const signupHighlights = [
  "LSU email addresses only",
  "Verification email required before access",
  "Separate login page after verification",
];

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [pendingEmail, setPendingEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSignup(event) {
    event.preventDefault();
    setError("");
    setMessage("");

    const normalizedEmail = normalizeEmail(email);

    if (!isLsuEmail(normalizedEmail)) {
      setError("Only @lsu.edu email addresses can create accounts.");
      return;
    }

    if (password.length < 6) {
      setError("Choose a password with at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Your password confirmation does not match.");
      return;
    }

    setSubmitting(true);

    try {
      const credentials = await createUserWithEmailAndPassword(
        auth,
        normalizedEmail,
        password,
      );
      const result = await sendStudentVerificationEmail(credentials.user);
      await signOut(auth);

      setPendingEmail(normalizedEmail);
      setMessage(
        result.redirectedBackToApp
          ? "Verification email sent. Open the message in your LSU inbox, confirm your address, and you will be sent back to the login page."
          : "Verification email sent. Firebase could not attach the local redirect, so verify from your inbox and then return to the login page manually.",
      );
      setPassword("");
      setConfirmPassword("");
    } catch (firebaseError) {
      setError(getFriendlyAuthError(firebaseError));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(168,85,247,0.20),_transparent_30%),radial-gradient(circle_at_bottom_left,_rgba(250,204,21,0.16),_transparent_26%)]" />

        <div className="relative mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl gap-12 px-4 py-12 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8 lg:py-20">
          <div className="flex items-center">
            <div className="w-full rounded-[2rem] border border-slate-200 bg-white p-8 shadow-xl shadow-purple-200/40 sm:p-10">
              <div className="mb-8 flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-700">
                    Sign Up
                  </p>
                  <h1 className="mt-2 text-3xl font-bold text-slate-900">
                    Create your LSU account
                  </h1>
                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    Sign-ups are limited to LSU student emails, and every
                    account must pass email verification before it can log in.
                  </p>
                </div>
                <div className="rounded-2xl bg-yellow-100 p-3 text-yellow-700">
                  <MailCheck className="h-6 w-6" />
                </div>
              </div>

              {message ? (
                <div className="mb-5 rounded-2xl border border-green-200 bg-green-50 px-4 py-3 text-sm leading-6 text-green-800">
                  {message}
                  {pendingEmail ? (
                    <div className="mt-2 font-semibold text-green-900">
                      Sent to: {pendingEmail}
                    </div>
                  ) : null}
                </div>
              ) : null}

              {error ? (
                <div className="mb-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-6 text-red-700">
                  {error}
                </div>
              ) : null}

              <form className="space-y-5" onSubmit={handleSignup}>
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
                    autoComplete="new-password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="At least 6 characters"
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-base text-slate-900 outline-none transition focus:border-purple-400 focus:bg-white focus:ring-4 focus:ring-purple-100"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-semibold text-slate-700">
                    Confirm Password
                  </span>
                  <input
                    type="password"
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(event) => setConfirmPassword(event.target.value)}
                    placeholder="Repeat your password"
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-base text-slate-900 outline-none transition focus:border-purple-400 focus:bg-white focus:ring-4 focus:ring-purple-100"
                  />
                </label>

                <button
                  type="submit"
                  disabled={submitting}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-900 px-5 py-3.5 text-base font-semibold text-white transition hover:bg-slate-950 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {submitting ? "Creating your account..." : "Create Account"}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>

              <p className="mt-6 text-sm leading-6 text-slate-500">
                Already registered?{" "}
                <Link
                  to="/login"
                  className="font-semibold text-purple-700 hover:text-purple-800"
                >
                  Go to login
                </Link>
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-yellow-300 bg-yellow-50 px-4 py-2 text-sm font-semibold text-yellow-700">
              <Sparkles className="h-4 w-4" />
              Student-only onboarding
            </div>

            <h2 className="mt-6 max-w-xl text-4xl font-black tracking-tight text-slate-900 sm:text-5xl">
              Keep housing matches limited to real LSU students.
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">
              StudentNest now checks for a valid LSU email at sign-up and then
              requires verification before the account can access the site.
            </p>

            <div className="mt-10 space-y-4">
              {signupHighlights.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white/80 p-5 shadow-sm"
                >
                  <div className="rounded-2xl bg-purple-100 p-3 text-purple-700">
                    <Shield className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-semibold text-slate-900">{item}</div>
                    <p className="mt-1 text-sm leading-6 text-slate-500">
                      Built with Firebase Authentication so the signup and login
                      pages stay separate but connected.
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
