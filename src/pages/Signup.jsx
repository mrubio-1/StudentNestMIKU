import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MailCheck } from "lucide-react";
import {
  createUserWithEmailAndPassword,
  signOut,
  updateProfile,
} from "firebase/auth";
import Navbar from "../components/Navbar";
import { auth } from "../lib/firebase";
import {
  getFriendlyAuthError,
  isLsuEmail,
  normalizeEmail,
  sendStudentVerificationEmail,
} from "../lib/auth";
import { createInitialProfile } from "../lib/api/profile";

export default function Signup() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [verificationSentTo, setVerificationSentTo] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSignup(event) {
    event.preventDefault();
    setError("");

    const normalizedEmail = normalizeEmail(email);
    const trimmedName = fullName.trim();

    if (trimmedName.length < 2) {
      setError("Enter your first and last name.");
      return;
    }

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
      const credential = await createUserWithEmailAndPassword(
        auth,
        normalizedEmail,
        password,
      );

      await updateProfile(credential.user, {
        displayName: trimmedName,
      });
      await createInitialProfile(credential.user, trimmedName);
      await sendStudentVerificationEmail(credential.user);
      await signOut(auth);

      setVerificationSentTo(normalizedEmail);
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

        <div className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-2xl items-center px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
          <div className="w-full rounded-[2rem] border border-slate-200 bg-white p-8 shadow-xl shadow-purple-200/40 sm:p-10">
            <div className="mb-8 flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-700">
                  Sign Up
                </p>
                <h1 className="mt-2 text-3xl font-bold text-slate-900">
                  Create your account
                </h1>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Use your LSU email to get started.
                </p>
              </div>
              <div className="rounded-2xl bg-yellow-100 p-3 text-yellow-700">
                <MailCheck className="h-6 w-6" />
              </div>
            </div>

            {verificationSentTo ? (
              <div className="mb-5 rounded-2xl border border-green-200 bg-green-50 px-4 py-4 text-sm leading-6 text-green-800">
                We sent a one-time verification link to{" "}
                <span className="font-semibold">{verificationSentTo}</span>.
                Open that link, then log in to finish setting up your profile.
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
                  Full Name
                </span>
                <input
                  type="text"
                  autoComplete="name"
                  value={fullName}
                  onChange={(event) => setFullName(event.target.value)}
                  placeholder="Maya Johnson"
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-base text-slate-900 outline-none transition focus:border-purple-400 focus:bg-white focus:ring-4 focus:ring-purple-100"
                />
              </label>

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
      </section>
    </div>
  );
}
