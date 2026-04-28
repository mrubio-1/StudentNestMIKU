import { Link } from "react-router-dom";
import {
  Map,
  MessageSquareText,
  PenSquare,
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
  const displayName = user?.displayName || user?.email?.split("@")[0] || "there";

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <section className="overflow-hidden rounded-[2rem] bg-slate-900 px-8 py-10 text-white shadow-2xl sm:px-10">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <h1 className="text-4xl font-black tracking-tight">
                Welcome back, {displayName}.
              </h1>
              <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-300">
                Find a place, post an opening, or pick up a conversation with
                another LSU student.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-yellow-300">
                Today
              </p>
              <p className="mt-4 text-sm leading-7 text-slate-300">
                Listings, messages, and your profile are ready when you are.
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
