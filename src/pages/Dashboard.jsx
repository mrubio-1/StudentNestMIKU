import { useNavigate } from "react-router-dom";
import { Bell, Map, MessageSquare, ShieldCheck } from "lucide-react";
import Navbar from "../components/Navbar";
import { useAuth } from "../hooks/useAuth";

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <section className="rounded-[2rem] bg-slate-950 p-8 text-white shadow-xl sm:p-10">
          <div className="grid gap-8 lg:grid-cols-[1.4fr_0.8fr] lg:items-center">
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-green-500/10 px-4 py-2 text-sm font-semibold text-green-300">
                <ShieldCheck className="h-4 w-4" />
                Verified LSU account
              </div>

              <h1 className="text-4xl font-black tracking-tight sm:text-5xl">
                Welcome to StudentNest.
              </h1>

              <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
                You are signed in as{" "}
                <span className="font-bold text-white">{user?.email}</span>. The
                protected side of the app is now open to you.
              </p>
            </div>

            <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-6 shadow-inner">
              <div className="mb-4 flex items-center gap-3 text-yellow-300">
                <Bell className="h-5 w-5" />
                <p className="font-bold uppercase tracking-[0.25em]">
                  Access Status
                </p>
              </div>

              <p className="text-sm leading-7 text-slate-300">
                You&apos;re signed in on this device and your LSU email is verified.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-10 grid gap-6 md:grid-cols-2">
          <button
            type="button"
            onClick={() => navigate("/map")}
            className="group rounded-[2rem] border border-slate-200 bg-white p-8 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="mb-6 inline-flex rounded-2xl bg-purple-100 p-3 text-purple-700">
              <Map className="h-6 w-6" />
            </div>

            <h2 className="text-2xl font-black text-slate-950">
              Browse the map
            </h2>

            <p className="mt-4 text-sm leading-6 text-slate-500">
              See listings and roommates around campus.
            </p>
          </button>

          <button
            type="button"
            onClick={() => navigate("/messages")}
            className="group rounded-[2rem] border border-slate-200 bg-white p-8 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="mb-6 inline-flex rounded-2xl bg-purple-100 p-3 text-purple-700">
              <MessageSquare className="h-6 w-6" />
            </div>

            <h2 className="text-2xl font-black text-slate-950">
              Open messages
            </h2>

            <p className="mt-4 text-sm leading-6 text-slate-500">
              Jump back into your conversations.
            </p>
          </button>
        </section>
      </main>
    </div>
  );
}