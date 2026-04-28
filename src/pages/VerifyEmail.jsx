import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { applyActionCode, reload } from "firebase/auth";
import { CheckCircle2, MailWarning } from "lucide-react";
import Navbar from "../components/Navbar";
import { auth } from "../lib/firebase";

export default function VerifyEmail() {
  const [searchParams] = useSearchParams();
  const [status, setStatus] = useState("checking");
  const [message, setMessage] = useState("Verifying your LSU email...");

  useEffect(() => {
    const mode = searchParams.get("mode");
    const code = searchParams.get("oobCode");

    async function verifyEmailCode() {
      if (mode !== "verifyEmail" || !code) {
        setStatus("error");
        setMessage("This verification link is missing information.");
        return;
      }

      try {
        await applyActionCode(auth, code);

        if (auth.currentUser) {
          await reload(auth.currentUser);
        }

        setStatus("success");
        setMessage("Your LSU email is verified. You can log in now.");
      } catch {
        setStatus("error");
        setMessage("This verification link is expired or has already been used.");
      }
    }

    void verifyEmailCode();
  }, [searchParams]);

  const isSuccess = status === "success";
  const StatusIcon = isSuccess ? CheckCircle2 : MailWarning;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />

      <main className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-xl items-center px-4 py-12 sm:px-6">
        <section className="w-full rounded-[2rem] border border-slate-200 bg-white p-8 text-center shadow-xl sm:p-10">
          <div
            className={`mx-auto flex h-14 w-14 items-center justify-center rounded-2xl ${
              isSuccess
                ? "bg-green-100 text-green-700"
                : status === "checking"
                  ? "bg-purple-100 text-purple-700"
                  : "bg-red-100 text-red-700"
            }`}
          >
            <StatusIcon className="h-7 w-7" />
          </div>

          <h1 className="mt-6 text-3xl font-bold text-slate-900">
            {status === "checking" ? "Checking your link" : isSuccess ? "Email verified" : "Link did not work"}
          </h1>
          <p className="mt-3 text-sm leading-7 text-slate-500">{message}</p>

          <Link
            to="/login?verified=1"
            className="mt-8 inline-flex items-center justify-center rounded-2xl bg-purple-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-purple-800"
          >
            Continue to login
          </Link>
        </section>
      </main>
    </div>
  );
}
