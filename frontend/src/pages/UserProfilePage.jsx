import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Calendar, Film } from "lucide-react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import MovieCard from "../components/MovieCard";
import MovieDetailModal from "../components/MovieDetailModal";

export default function UserProfilePage() {
  const { username } = useParams();
  const { user: currentUser } = useAuth();

  const [profile, setProfile] = useState(null);
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedMovie, setSelectedMovie] = useState(null);

  useEffect(() => {
    const fetchUserVault = async () => {
      setLoading(true);
      setError("");
      try {
        const { data } = await api.get(`/users/${username}`);
        setProfile(data.profile);
        setMovies(data.movies || []);
      } catch (err) {
        setError(
          err.response?.data?.message || "Could not load this member's vault."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchUserVault();
  }, [username]);

  const isOwnProfile =
    currentUser?.username?.toLowerCase() === profile?.username?.toLowerCase();

  return (
    <div className="flex min-h-screen flex-col bg-[#14181C] text-[#D8E0E8]">
      <Navbar />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
        <div className="mb-6">
          <Link
            to="/explore"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#99AABB] transition hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Find Members
          </Link>
        </div>

        {loading ? (
          <div className="space-y-6">
            <div className="h-32 animate-pulse rounded-xl bg-[#1B2228]" />
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
              {Array.from({ length: 5 }).map((_, i) => (
                <div
                  key={i}
                  className="aspect-[2/3] animate-pulse rounded-md bg-[#2C3440]/60"
                />
              ))}
            </div>
          </div>
        ) : error ? (
          <div className="rounded-xl border border-red-500/40 bg-red-500/10 p-8 text-center">
            <p className="text-base font-semibold text-red-300">{error}</p>
            <Link
              to="/explore"
              className="mt-4 inline-block rounded bg-[#2C3440] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#445566]"
            >
              Return to Member Search
            </Link>
          </div>
        ) : (
          <>
            {/* Member Profile Header */}
            <section className="rounded-xl border border-white/10 bg-[#1B2228] p-6 shadow-lg">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#FF8000] via-[#00E054] to-[#40BCF4] text-2xl font-extrabold text-[#14181C]">
                    {profile?.name?.charAt(0)?.toUpperCase() || "U"}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h1 className="font-serif text-2xl font-bold text-white sm:text-3xl">
                        {profile?.name}
                      </h1>
                      <span className="rounded-full bg-[#2C3440] px-2.5 py-0.5 text-xs font-semibold text-[#40BCF4]">
                        @{profile?.username}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-[#99AABB]">
                      {profile?.bio || "CineVault member & film curator."}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-xs font-bold uppercase tracking-wider text-[#99AABB]">
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-[#14181C] px-3 py-2 text-white ring-1 ring-white/10">
                    <Film className="h-4 w-4 text-[#00E054]" />
                    {movies.length} {movies.length === 1 ? "Movie" : "Movies"}
                  </span>
                  {profile?.createdAt && (
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-4 w-4 text-[#FF8000]" />
                      Joined{" "}
                      {new Date(profile.createdAt).toLocaleDateString(undefined, {
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                  )}
                </div>
              </div>
            </section>

            {/* Member's Movies List */}
            <section className="mt-10">
              <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-2">
                <h2 className="text-xs font-bold uppercase tracking-widest text-[#99AABB]">
                  @{profile?.username}’s Movies List
                </h2>
                <span className="text-xs text-[#99AABB]">
                  Click any poster to view full details
                </span>
              </div>

              {movies.length === 0 ? (
                <div className="rounded-xl border border-dashed border-[#445566] bg-[#1B2228]/50 px-6 py-16 text-center">
                  <Film className="mx-auto mb-3 h-10 w-10 text-[#445566]" />
                  <h3 className="font-serif text-xl font-bold text-white">
                    No movies added yet
                  </h3>
                  <p className="mt-2 text-sm text-[#99AABB]">
                    @{profile?.username} hasn’t added any films to their vault yet.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                  {movies.map((movie) => (
                    <MovieCard
                      key={movie._id}
                      movie={movie}
                      onClick={setSelectedMovie}
                    />
                  ))}
                </div>
              )}
            </section>
          </>
        )}
      </main>

      <Footer />

      <MovieDetailModal
        movie={selectedMovie}
        isOwner={isOwnProfile}
        onClose={() => setSelectedMovie(null)}
      />
    </div>
  );
}

