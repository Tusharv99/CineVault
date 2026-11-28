import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, Film, Search, Users } from "lucide-react";
import api from "../api/axios";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function ExploreUsersPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get("q") || "";

  const [query, setQuery] = useState(initialQuery);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setLoading(true);
      setError("");
      try {
        const { data } = await api.get("/users/search", {
          params: { q: query.trim() },
          signal: controller.signal,
        });
        setUsers(data.users || []);
      } catch (err) {
        if (err.name !== "CanceledError") {
          setError(
            err.response?.data?.message || "Failed to search CineVault members."
          );
        }
      } finally {
        setLoading(false);
      }
    }, 250);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  const handleInputChange = (e) => {
    const val = e.target.value;
    setQuery(val);
    if (val.trim()) {
      setSearchParams({ q: val });
    } else {
      setSearchParams({});
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#14181C] text-[#D8E0E8]">
      <Navbar />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
        <div className="rounded-xl border border-white/10 bg-[#1B2228] p-6 sm:p-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#40BCF4]">
                <Users className="h-4 w-4" />
                CineVault Community
              </span>
              <h1 className="mt-1 font-serif text-3xl font-bold text-white">
                Search Members &amp; Movie Lists
              </h1>
              <p className="mt-1 text-sm text-[#99AABB]">
                Find other accounts by name or @username and explore their film
                vaults.
              </p>
            </div>

            <div className="relative w-full md:w-80">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#99AABB]" />
              <input
                type="text"
                value={query}
                onChange={handleInputChange}
                placeholder="Search by username or name..."
                className="w-full rounded-md border border-[#445566] bg-[#14181C] py-2.5 pl-10 pr-4 text-sm text-white placeholder-[#99AABB]/60 focus:border-[#00E054] focus:outline-none"
              />
            </div>
          </div>
        </div>

        {error && (
          <div className="mt-6 rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">
            {error}
          </div>
        )}

        <section className="mt-8">
          <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-2">
            <h2 className="text-xs font-bold uppercase tracking-widest text-[#99AABB]">
              {query.trim()
                ? `Search results for "${query.trim()}"`
                : "CineVault Members"}
            </h2>
            <span className="text-xs text-[#99AABB]">
              {users.length} {users.length === 1 ? "member" : "members"}
            </span>
          </div>

          {loading ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div
                  key={idx}
                  className="h-44 animate-pulse rounded-lg bg-[#2C3440]/50"
                />
              ))}
            </div>
          ) : users.length === 0 ? (
            <div className="rounded-xl border border-dashed border-[#445566] bg-[#1B2228]/50 px-6 py-16 text-center">
              <Users className="mx-auto mb-3 h-10 w-10 text-[#445566]" />
              <h3 className="font-serif text-xl font-bold text-white">
                No matching accounts found
              </h3>
              <p className="mt-2 text-sm text-[#99AABB]">
                Try searching with a different name or username.
              </p>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {users.map((member) => (
                <Link
                  key={member._id}
                  to={`/users/${member.username}`}
                  className="group flex flex-col justify-between rounded-lg border border-white/10 bg-[#1B2228] p-5 transition hover:-translate-y-0.5 hover:border-[#00E054]/60 hover:bg-[#2C3440]/70"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#FF8000] via-[#00E054] to-[#40BCF4] text-base font-extrabold text-[#14181C]">
                          {member.name?.charAt(0)?.toUpperCase() || "U"}
                        </div>
                        <div>
                          <h3 className="font-bold text-white group-hover:text-[#00E054]">
                            {member.name}
                          </h3>
                          <p className="text-xs text-[#40BCF4]">
                            @{member.username}
                          </p>
                        </div>
                      </div>

                      <span className="inline-flex items-center gap-1 rounded-full bg-[#14181C] px-2.5 py-1 text-xs font-semibold text-[#99AABB]">
                        <Film className="h-3 w-3 text-[#00E054]" />
                        {member.movieCount}
                      </span>
                    </div>

                    <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-[#99AABB]">
                      {member.bio || "Film enthusiast curating on CineVault."}
                    </p>
                  </div>

                  {/* Mini Poster Strip Preview */}
                  <div className="mt-4 border-t border-white/10 pt-3">
                    <div className="flex items-center justify-between">
                      <div className="flex -space-x-2 overflow-hidden">
                        {member.previewPosters?.length > 0 ? (
                          member.previewPosters.map((poster, i) => (
                            <img
                              key={i}
                              src={poster}
                              alt=""
                              className="h-12 w-8 rounded border border-[#14181C] bg-[#2C3440] object-cover"
                            />
                          ))
                        ) : (
                          <span className="text-[11px] italic text-[#99AABB]/60">
                            No films logged yet
                          </span>
                        )}
                      </div>

                      <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#99AABB] group-hover:text-white">
                        View Vault
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}

