import { Link } from "react-router-dom";
import {
  MapPin,
  ShieldCheck,
  Map,
  SlidersHorizontal,
  MessageSquare,
  ArrowRight,
  Home,
  UserCheck,
} from "lucide-react";

const mapImage =
  "https://images.unsplash.com/photo-1590393820812-8a2ed3ece96f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080";
const apartmentImage =
  "https://images.unsplash.com/photo-1552189864-e05b02af1697?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080";

const features = [
  {
    icon: ShieldCheck,
    title: "Verified Students Only",
    desc: "Every user requires an @lsu.edu email verification. No more sketchy scammers from social media.",
    color: "bg-blue-100 text-blue-700",
  },
  {
    icon: Map,
    title: "Map-Based Browsing",
    desc: "Visualize where you'll be living. Filter locations by distance to campus or popular student spots.",
    color: "bg-green-100 text-green-700",
  },
  {
    icon: SlidersHorizontal,
    title: "Smart Filtering",
    desc: "Quickly narrow options by maximum rent, number of bedrooms needed, and ideal move-in date.",
    color: "bg-purple-100 text-purple-700",
  },
  {
    icon: MessageSquare,
    title: "Secure Messaging",
    desc: "Chat directly with potential roommates and landlords safely within the application.",
    color: "bg-yellow-100 text-yellow-700",
  },
];

const steps = [
  {
    step: "01",
    title: "Verify & Create Profile",
    desc: "Sign up with your university email to ensure a trusted community.",
  },
  {
    step: "02",
    title: "Set Your Preferences",
    desc: "Input your budget, lifestyle habits, and exact roommate needs.",
  },
  {
    step: "03",
    title: "Match & Connect",
    desc: "Browse listings on the map, filter by criteria, and instantly message matches.",
  },
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 overflow-x-hidden">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <Link
              to="/"
              className="flex items-center gap-2 text-purple-800 hover:text-purple-900 transition-colors"
            >
              <div className="p-2 bg-purple-100 rounded-lg">
                <Home className="w-6 h-6" />
              </div>
              <span className="font-bold text-xl tracking-tight">
                StudentNest
              </span>
            </Link>
            <div className="hidden md:flex gap-8 items-center font-medium text-slate-600">
              <a
                href="#features"
                className="hover:text-purple-700 transition-colors"
              >
                Features
              </a>
              <a
                href="#how-it-works"
                className="hover:text-purple-700 transition-colors"
              >
                How it Works
              </a>
            </div>
            <div className="flex gap-4 items-center">
              <Link
                to="/login"
                className="hidden md:block font-medium text-slate-600 hover:text-purple-800 transition-colors"
              >
                Log In
              </Link>
              <Link
                to="/signup"
                className="bg-purple-700 hover:bg-purple-800 text-white px-5 py-2.5 rounded-lg font-medium shadow-sm transition-all hover:shadow-md active:scale-95 flex gap-2 items-center"
              >
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 lg:pt-32 lg:pb-40 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob" />
          <div className="absolute top-0 -right-4 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000" />
          <div className="absolute -bottom-8 left-20 w-72 h-72 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="max-w-2xl animate-fade-in-up">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-100 text-purple-800 text-sm font-semibold mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping-dot absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500" />
                </span>
                Built for LSU Students
              </div>
              <h1 className="text-5xl lg:text-6xl font-extrabold tracking-tight mb-6 leading-[1.1] text-slate-900">
                Find Your Perfect{" "}
                <span className="text-purple-700">Roommate</span> Without the
                Hassle.
              </h1>
              <p className="text-xl text-slate-600 mb-10 leading-relaxed">
                Stop scrolling through messy social media posts. Discover
                verified off-campus apartments, filtering by budget, move-in
                dates, and roommate preferences—all on one interactive map.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/map"
                  className="bg-purple-700 hover:bg-purple-800 text-white px-8 py-4 rounded-xl font-semibold shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl flex justify-center items-center gap-2"
                >
                  <MapPin className="w-5 h-5" />
                  Browse Map
                </Link>
                <Link
                  to="/signup"
                  className="bg-white hover:bg-slate-50 text-slate-800 border-2 border-slate-200 px-8 py-4 rounded-xl font-semibold shadow-sm transition-all hover:-translate-y-1 hover:border-purple-300 flex justify-center items-center gap-2"
                >
                  <UserCheck className="w-5 h-5 text-purple-700" />
                  Verify LSU Email
                </Link>
              </div>
            </div>

            {/* Hero Mockup Visual */}
            <div className="relative animate-fade-in-scale">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-200 bg-white aspect-[4/3]">
                <img
                  src={mapImage}
                  alt="Map View"
                  className="w-full h-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />

                {/* Floating Map Pins */}
                <div className="absolute top-1/4 left-1/4 animate-float">
                  <div className="bg-purple-700 text-white p-2 rounded-full shadow-lg">
                    <MapPin className="w-5 h-5" />
                  </div>
                </div>
                <div className="absolute bottom-1/3 right-1/4 animate-float-delayed">
                  <div className="bg-yellow-500 text-white p-2 rounded-full shadow-lg">
                    <MapPin className="w-5 h-5" />
                  </div>
                </div>
              </div>

              {/* Overlapping Mockup Card */}
              <div className="absolute -bottom-10 -left-10 sm:-bottom-12 sm:-left-12 bg-white rounded-2xl p-4 shadow-2xl border border-slate-100 max-w-[280px] animate-fade-in-up"
                   style={{ animationDelay: "0.5s" }}>
                <img
                  src={apartmentImage}
                  alt="Modern Apartment"
                  className="w-full h-32 object-cover rounded-xl mb-3"
                />
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-bold text-slate-900">
                      Tigerland Apartments
                    </h3>
                    <p className="text-sm text-slate-500">
                      2 beds available &middot; Aug 1st
                    </p>
                  </div>
                  <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded-md">
                    $750/mo
                  </span>
                </div>
                <div className="flex items-center gap-2 mt-3 text-sm text-slate-600">
                  <div className="flex -space-x-2">
                    <div className="w-6 h-6 rounded-full bg-purple-200 border-2 border-white flex items-center justify-center text-[10px] font-bold text-purple-700">
                      JD
                    </div>
                    <div className="w-6 h-6 rounded-full bg-blue-200 border-2 border-white flex items-center justify-center text-[10px] font-bold text-blue-700">
                      AR
                    </div>
                  </div>
                  <span>Looking for 2 more</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-purple-700 font-semibold tracking-wide uppercase text-sm mb-3">
              Core Features
            </h2>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
              Everything you need to find a home.
            </h3>
            <p className="text-lg text-slate-600">
              StudentNest is designed specifically to solve the headaches of
              finding college housing.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-md transition-shadow"
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${feature.color}`}
                >
                  <feature.icon className="w-6 h-6" />
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-3">
                  {feature.title}
                </h4>
                <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section id="how-it-works" className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                From search to move-in,{" "}
                <span className="text-yellow-400">simplified.</span>
              </h2>
              <p className="text-slate-300 text-lg mb-10">
                We&rsquo;ve streamlined the entire process. Here&rsquo;s how you
                can find your next off-campus home in minutes.
              </p>

              <div className="space-y-8">
                {steps.map((item, idx) => (
                  <div key={idx} className="flex gap-6">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-purple-800/50 border border-purple-500 flex items-center justify-center font-bold text-purple-300">
                      {item.step}
                    </div>
                    <div>
                      <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                      <p className="text-slate-400">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-purple-600 to-yellow-500 rounded-3xl transform rotate-3 opacity-50 blur-lg" />
              <div className="relative bg-slate-800 border border-slate-700 rounded-3xl p-8 shadow-2xl overflow-hidden">
                <div className="flex items-center justify-between mb-8 pb-6 border-b border-slate-700">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-purple-500 flex items-center justify-center font-bold">
                      SN
                    </div>
                    <div>
                      <h4 className="font-bold">Team MIKU</h4>
                      <p className="text-xs text-slate-400">
                        Project Proposal Demo
                      </p>
                    </div>
                  </div>
                  <div className="px-3 py-1 bg-green-500/20 text-green-400 text-xs font-bold rounded-full">
                    Active Sprint
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="h-4 bg-slate-700 rounded w-3/4" />
                  <div className="h-4 bg-slate-700 rounded w-full" />
                  <div className="h-4 bg-slate-700 rounded w-5/6" />
                </div>

                <div className="mt-8 flex gap-3">
                  <div className="h-10 bg-purple-600 rounded-lg w-1/3" />
                  <div className="h-10 bg-slate-700 rounded-lg w-1/4" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-purple-700 text-white text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to find your nest?
          </h2>
          <p className="text-purple-200 text-lg mb-10">
            Join the growing community of verified students finding reliable
            off-campus housing.
          </p>
          <div className="flex justify-center gap-4">
            <Link
              to="/signup"
              className="bg-yellow-400 hover:bg-yellow-500 text-yellow-950 px-8 py-4 rounded-xl font-bold shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl flex items-center gap-2"
            >
              Get Started Now <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-50 border-t border-slate-200 py-12 text-center text-slate-500">
        <div className="flex justify-center items-center gap-2 mb-4">
          <Home className="w-5 h-5 text-purple-700" />
          <span className="font-bold text-lg text-slate-800">StudentNest</span>
        </div>
        <p className="mb-2">
          A verified roommate matching platform designed for students.
        </p>
        <p className="text-sm">
          &copy; {new Date().getFullYear()} Team MIKU. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
