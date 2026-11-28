import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, UserPlus } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    username: "",
    email: "",
    password: "",
    bio: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === "username" ? value.toLowerCase().replace(/\s+/g, "") : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.name.trim() || !form.username.trim() || !form.email.trim() || !form.password) {
      setError("Please fill in all required fields.");
      return;
    }

    if (form.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setSubmitting(true);
    try {
      await register(form);
      navigate("/dashboard");
    } catch (err) {
      setError(
        err.response?.data?.message || "Could not create account. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#14181C] text-[#D8E0E8]">
      <Navbar />

      <div className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-12">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(64,188,244,0.09),_transparent_50%)]" />

        <div className="relative w-full max-w-md rounded-xl border border-white/10 bg-[#1B2228] p-8 shadow-2xl">
          <div className="mb-6 text-center">
            <h1 className="font-serif text-3xl font-bold text-white">
              Join CineVault
            </h1>
            <p className="mt-1.5 text-sm text-[#99AABB]">
              Create your account to start curating your movie list.
            </p>
          </div>

          {error && (
            <div className="mb-5 rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#99AABB]">
                Full Name *
              </label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="e.g., Tushar Verma"
                className="w-full rounded-md border border-[#445566] bg-[#14181C] px-3.5 py-2.5 text-sm text-white placeholder-[#99AABB]/50 focus:border-[#00E054] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#99AABB]">
                Username *
              </label>
              <div className="relative">
                <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-sm text-[#99AABB]">
                  @
                </span>
                <input
                  type="text"
                  name="username"
                  value={form.username}
                  onChange={handleChange}
                  placeholder="tushar_films"
                  className="w-full rounded-md border border-[#445566] bg-[#14181C] py-2.5 pl-8 pr-3.5 text-sm text-white placeholder-[#99AABB]/50 focus:border-[#00E054] focus:outline-none"
                />
              </div>
              <p className="mt-1 text-[11px] text-[#99AABB]/80">
                Lowercase letters, numbers, and underscores only.
              </p>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#99AABB]">
                Email Address *
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="w-full rounded-md border border-[#445566] bg-[#14181C] px-3.5 py-2.5 text-sm text-white placeholder-[#99AABB]/50 focus:border-[#00E054] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#99AABB]">
                Password *
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Minimum 6 characters"
                  className="w-full rounded-md border border-[#445566] bg-[#14181C] px-3.5 py-2.5 pr-10 text-sm text-white placeholder-[#99AABB]/50 focus:border-[#00E054] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#99AABB] hover:text-white"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#99AABB]">
                Short Bio (Optional)
              </label>
              <input
                type="text"
                name="bio"
                value={form.bio}
                onChange={handleChange}
                placeholder="Sci-fi lover, 90s neo-noir enthusiast..."
                className="w-full rounded-md border border-[#445566] bg-[#14181C] px-3.5 py-2.5 text-sm text-white placeholder-[#99AABB]/50 focus:border-[#00E054] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#00E054] px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-[#14181C] transition hover:bg-[#00c94b] disabled:opacity-60"
            >
              <UserPlus className="h-4 w-4" />
              {submitting ? "Creating Account..." : "Create Account"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-[#99AABB]">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-semibold text-[#00E054] hover:underline"
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

