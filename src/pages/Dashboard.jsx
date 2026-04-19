import { Link } from "react-router-dom";
import {
  Bell,
  Map,
  MessageSquareText,
  PenSquare,
  ShieldCheck,
} from "lucide-react";
import Navbar from "../components/Navbar";
import { useAuth } from "../hooks/useAuth";

const quickLinks = [
  {
    title: "Browse the map",
    description: "See listings and roommates around campus.",
    to: "/map",
    icon: Map,
  },
  {
    title: "Create a listing",
    description: "Post roommate needs and apartment details.",
    to: "/listings/new",
    icon: PenSquare,
  },
  {
    title: "Open messages",
    description: "Jump back into your conversations.",
    to: "/messages",
    icon: MessageSquareText,
  },
];

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <section className="overflow-hidden rounded-[2rem] bg-slate-900 px-8 py-10 text-white shadow-2xl sm:px-10">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-green-500/15 px-4 py-2 text-sm font-semibold text-green-300">
                <ShieldCheck className="h-4 w-4" />
                Verified LSU account
              </div>
              <h1 className="mt-5 text-4xl font-black tracking-tight">
                Welcome to StudentNest.
              </h1>
              <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-300">
                You are signed in as{" "}
                <span className="font-semibold text-white">{user?.email}</span>.
                The protected side of the app is now open to you.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
              <div className="flex items-center gap-3 text-yellow-300">
                <Bell className="h-5 w-5" />
                <span className="text-sm font-semibold uppercase tracking-[0.2em]">
                  Access Status
                </span>
              </div>
              <p className="mt-4 text-sm leading-7 text-slate-300">
                You&apos;re signed in on this device and your LSU email is
                verified.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {quickLinks.map((item) => (
            <Link
              key={item.title}
              to={item.to}
              className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="inline-flex rounded-2xl bg-purple-100 p-3 text-purple-700">
                <item.icon className="h-5 w-5" />
              </div>
              <h2 className="mt-5 text-2xl font-bold text-slate-900">
                {item.title}
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-500">
                {item.description}
              </p>
            </Link>
          ))}
        </section>
      </main>
    </div>
  );
}
