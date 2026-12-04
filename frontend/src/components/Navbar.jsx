import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Film, LogOut, Menu, Plus, Search, User, X } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export const BrandLogo = ({ size = "md" }) => {
  const dotSize = size === "sm" ? "h-2.5 w-2.5" : "h-3 w-3";
  const textSize = size === "sm" ? "text-lg" : "text-xl";

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span className="flex items-center -space-x-1">
        <span
          className={`${dotSize} rounded-full bg-[#FF8000] ring-2 ring-[#14181C]`}
        />
        <span
          className={`${dotSize} rounded-full bg-[#00E054] ring-2 ring-[#14181C]`}
        />
        <span
          className={`${dotSize} rounded-full bg-[#40BCF4] ring-2 ring-[#14181C]`}
        />
      </span>
      <span
        className={`${textSize} font-extrabold tracking-tight text-white`}
      >
        Cine<span className="text-[#00E054]">Vault</span>
      </span>
    </span>
  );
};

export default function Navbar({ onOpenAddMovie }) {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    setMobileOpen(false);
    navigate("/");
  };

  const navLinkClass = ({ isActive }) =>
    `text-xs font-bold uppercase tracking-wider transition-colors ${
      isActive ? "text-white" : "text-[#99AABB] hover:text-white"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#14181C]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          to={isAuthenticated ? "/dashboard" : "/"}
          className="flex items-center gap-2"
        >
          <BrandLogo />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-6 md:flex">
          {isAuthenticated ? (
            <>
              <NavLink to="/dashboard" className={navLinkClass}>
                <span className="inline-flex items-center gap-1.5">
                  <Film className="h-3.5 w-3.5" />
                  Dashboard
                </span>
              </NavLink>
              <NavLink to="/explore" className={navLinkClass}>
                <span className="inline-flex items-center gap-1.5">
                  <Search className="h-3.5 w-3.5" />
                  Find Members
                </span>
              </NavLink>

              {onOpenAddMovie && (
                <button
                  type="button"
                  onClick={onOpenAddMovie}
                  className="inline-flex items-center gap-1.5 rounded bg-[#00E054] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#14181C] shadow-sm transition hover:bg-[#00c94b]"
                >
                  <Plus className="h-3.5 w-3.5 stroke-[2.5]" />
                  Add Movie
                </button>
              )}

              <div className="flex items-center gap-3 border-l border-white/10 pl-5">
                <Link
                  to="/dashboard"
                  className="inline-flex items-center gap-2 rounded-full bg-[#2C3440] px-3 py-1 text-xs font-semibold text-white ring-1 ring-white/10 transition hover:ring-[#40BCF4]/60"
                >
                  <User className="h-3.5 w-3.5 text-[#40BCF4]" />
                  <span>@{user?.username}</span>
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  title="Sign out"
                  className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#99AABB] transition hover:text-[#FF8000]"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Sign Out
                </button>
              </div>
            </>
          ) : (
            <>
              <a
                href="#features"
                className="text-xs font-bold uppercase tracking-wider text-[#99AABB] transition hover:text-white"
              >
                Features
              </a>
              <a
                href="#showcase"
                className="text-xs font-bold uppercase tracking-wider text-[#99AABB] transition hover:text-white"
              >
                Showcase
              </a>
              <Link
                to="/login"
                className="text-xs font-bold uppercase tracking-wider text-[#99AABB] transition hover:text-white"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="rounded bg-[#00E054] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#14181C] transition hover:bg-[#00c94b]"
              >
                Create Account
              </Link>
            </>
          )}
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="rounded p-2 text-[#99AABB] hover:bg-[#2C3440] hover:text-white md:hidden"
          aria-label="Toggle navigation"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#1B2228] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {isAuthenticated ? (
              <>
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <span className="text-sm font-semibold text-white">
                    {user?.name}{" "}
                    <span className="text-xs text-[#99AABB]">
                      @{user?.username}
                    </span>
                  </span>
                </div>
                <Link
                  to="/dashboard"
                  onClick={() => setMobileOpen(false)}
                  className="text-sm font-semibold text-[#D8E0E8] hover:text-white"
                >
                  Dashboard
                </Link>
                <Link
                  to="/explore"
                  onClick={() => setMobileOpen(false)}
                  className="text-sm font-semibold text-[#D8E0E8] hover:text-white"
                >
                  Find Members
                </Link>
                {onOpenAddMovie && (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenAddMovie();
                    }}
                    className="mt-1 inline-flex items-center justify-center gap-1.5 rounded bg-[#00E054] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#14181C]"
                  >
                    <Plus className="h-4 w-4" />
                    Add Movie
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleLogout}
                  className="mt-1 text-left text-sm font-semibold text-[#FF8000]"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="text-sm font-semibold text-[#D8E0E8] hover:text-white"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex justify-center rounded bg-[#00E054] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#14181C]"
                >
                  Create Account
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

