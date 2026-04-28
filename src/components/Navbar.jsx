import { Home, LogOut, ShieldCheck, MessageSquareText } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function Navbar() {
  const navigate = useNavigate();
  const { user, isVerifiedStudent, logout } = useAuth();

  async function handleLogout() {
    await logout();
    navigate("/login");
  }

  return (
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
              href="/#features"
              className="hover:text-purple-700 transition-colors"
            >
              Features
            </a>
            <a
              href="/#how-it-works"
              className="hover:text-purple-700 transition-colors"
            >
              How it Works
            </a>
          </div>

          <div className="flex gap-3 items-center">
            {isVerifiedStudent ? (
              <>
                <Link
                  to="/messages"
                  className="bg-purple-700 hover:bg-purple-800 text-white px-4 py-2.5 rounded-lg font-medium shadow-sm transition-all hover:shadow-md active:scale-95 flex gap-2 items-center"
                >
                  <MessageSquareText className="h-4 w-4" />
                  <span className="hidden sm:inline">Messages</span>
                </Link>

                <div className="hidden lg:flex items-center gap-2 rounded-full bg-green-50 px-3 py-2 text-sm font-medium text-green-700">
                  <ShieldCheck className="h-4 w-4" />
                  {user?.email}
                </div>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="bg-slate-900 hover:bg-slate-950 text-white px-5 py-2.5 rounded-lg font-medium shadow-sm transition-all hover:shadow-md active:scale-95 flex gap-2 items-center"
                >
                  <LogOut className="h-4 w-4" />
                  <span className="hidden sm:inline">Log Out</span>
                </button>
              </>
            ) : (
              <>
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
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}