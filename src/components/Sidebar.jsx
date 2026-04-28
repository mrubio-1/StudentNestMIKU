import { Link, useLocation, useNavigate } from "react-router-dom";
import { Search, PenSquare, Mail, UserCircle } from "lucide-react";

const navItems = [
  { icon: Search, to: "/map", label: "Search" },
  { icon: Mail, to: "/messages", label: "Messages" },
  { icon: UserCircle, to: "/profile/me", label: "Profile" },
];

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  function handlePostClick() {
    navigate("/map", { state: { openAddListing: true } });
  }

  return (
    <aside className="w-16 bg-purple-900 flex flex-col items-center py-6 gap-6 shrink-0">
      <div className="w-10 h-10 bg-yellow-400 rounded-lg flex items-center justify-center mb-4">
        <span className="text-purple-900 font-extrabold text-xs leading-none tracking-tight">
          SN
        </span>
      </div>

      <div className="flex flex-col gap-2 flex-1">
        <Link
          to="/map"
          title="Search"
          className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
            location.pathname === "/map"
              ? "bg-purple-700 text-white shadow-lg"
              : "text-purple-300 hover:bg-purple-800 hover:text-white"
          }`}
        >
          <Search className="w-5 h-5" />
        </Link>

        <button
          type="button"
          onClick={handlePostClick}
          title="Post a listing"
          className="w-10 h-10 rounded-xl flex items-center justify-center transition-all text-purple-300 hover:bg-purple-800 hover:text-white"
        >
          <PenSquare className="w-5 h-5" />
        </button>

        {navItems.slice(1).map((item) => {
          const active = location.pathname === item.to;
          const NavIcon = item.icon;

          return (
            <Link
              key={item.to}
              to={item.to}
              title={item.label}
              className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                active
                  ? "bg-purple-700 text-white shadow-lg"
                  : "text-purple-300 hover:bg-purple-800 hover:text-white"
              }`}
            >
              <NavIcon className="w-5 h-5" />
            </Link>
          );
        })}
      </div>
    </aside>
  );
}
