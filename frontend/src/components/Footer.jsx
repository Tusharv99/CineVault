import { Link } from "react-router-dom";
import { BrandLogo } from "./Navbar";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#1B2228]/70 py-10 text-sm text-[#99AABB]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6">
        <div className="flex flex-col items-center gap-2 sm:items-start">
          <BrandLogo size="sm" />
          <p className="text-xs text-[#99AABB]/80">
            Social film cataloging &amp; personal movie vaults for cinephiles.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-bold uppercase tracking-wider">
          <Link to="/" className="transition hover:text-white">
            Home
          </Link>
          <Link to="/login" className="transition hover:text-white">
            Sign In
          </Link>
          <Link to="/register" className="transition hover:text-white">
            Create Account
          </Link>
          <Link to="/explore" className="transition hover:text-white">
            Members
          </Link>
        </div>

        <p className="text-xs text-[#99AABB]/70">
          &copy; {new Date().getFullYear()} CineVault. Built with MERN &amp; Tailwind CSS.
        </p>
      </div>
    </footer>
  );
}

