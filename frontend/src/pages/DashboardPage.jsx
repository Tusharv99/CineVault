import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Clock, Film, Plus, Search, Users } from "lucide-react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import MovieCard from "../components/MovieCard";
import MovieDetailModal from "../components/MovieDetailModal";
import AddMovieModal from "../components/AddMovieModal";

export default function DashboardPage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchFilter, setSearchFilter] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [userSearchQuery, setUserSearchQuery] = useState("");

  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editingMovie, setEditingMovie] = useState(null);
  const [selectedMovie, setSelectedMovie] = useState(null);

  const fetchMovies = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const { data } = await api.get("/movies");
      setMovies(data.movies || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to load your movie vault."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMovies();
  }, [fetchMovies]);

  const handleSaveMovie = async (payload, movieId) => {
    if (movieId) {
      const { data } = await api.put(`/movies/${movieId}`, payload);
      setMovies((prev) =>
        prev.map((m) => (m._id === movieId ? data.movie : m))
      );
    } else {
      const { data } = await api.post("/movies", payload);
      setMovies((prev) => [data.movie, ...prev]);
    }
  };

  const handleDeleteMovie = async (movieId) => {
    await api.delete(`/movies/${movieId}`);
    setMovies((prev) => prev.filter((m) => m._id !== movieId));
  };

  const handleUserSearchSubmit = (e) => {
    e.preventDefault();
    const trimmed = userSearchQuery.trim();
    navigate(trimmed ? `/explore?q=${encodeURIComponent(trimmed)}` : "/explore");
  };

  const recentMovies = useMemo(() => movies.slice(0, 5), [movies]);

  const genres = useMemo(() => {
    const unique = new Set(movies.map((m) => m.genre).filter(Boolean));
    return ["All", ...Array.from(unique)];
  }, [movies]);

  const filteredMovies = useMemo(() => {
    return movies.filter((movie) => {
      const matchesGenre =
        selectedGenre === "All" ||
        movie.genre?.toLowerCase() === selectedGenre.toLowerCase();
      const q = searchFilter.trim().toLowerCase();
      const matchesQuery =
        !q ||
        movie.title?.toLowerCase().includes(q) ||
        movie.director?.toLowerCase().includes(q) ||
        movie.actor?.toLowerCase().includes(q);
      return matchesGenre && matchesQuery;
    });
  }, [movies, selectedGenre, searchFilter]);

  return (
    <div className="flex min-h-screen flex-col bg-[#14181C] text-[#D8E0E8]">
      <Navbar
        onOpenAddMovie={() => {
          setEditingMovie(null);
          setIsAddOpen(true);
        }}
      />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
        {/* Profile Header & Quick User Search */}
        <section className="rounded-xl border border-white/10 bg-[#1B2228] p-6 shadow-lg">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#00E054] to-[#40BCF4] text-xl font-extrabold text-[#14181C]">
                {user?.name?.charAt(0)?.toUpperCase() || "C"}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h1 className="font-serif text-2xl font-bold text-white sm:text-3xl">
                    {user?.name}’s Vault
                  </h1>
                  <span className="rounded-full bg-[#2C3440] px-2.5 py-0.5 text-xs font-semibold text-[#40BCF4]">
                    @{user?.username}
                  </span>
                </div>
                <p className="mt-1 text-sm text-[#99AABB]">
                  {user?.bio || "Personal film diary and curated movie collection."}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              {/* Search Other Users Quick Bar */}
              <form
                onSubmit={handleUserSearchSubmit}
                className="flex items-center overflow-hidden rounded-md border border-[#445566] bg-[#14181C] focus-within:border-[#40BCF4]"
              >
                <Search className="ml-3 h-4 w-4 shrink-0 text-[#99AABB]" />
                <input
                  type="text"
                  value={userSearchQuery}
                  onChange={(e) => setUserSearchQuery(e.target.value)}
                  placeholder="Search other users..."
                  className="w-full bg-transparent px-2.5 py-2 text-sm text-white placeholder-[#99AABB]/60 focus:outline-none sm:w-48"
                />
                <button
                  type="submit"
                  className="border-l border-[#445566] bg-[#2C3440] px-3 py-2 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#445566]"
                >
                  Find
                </button>
              </form>

              <button
                type="button"
                onClick={() => {
                  setEditingMovie(null);
                  setIsAddOpen(true);
                }}
                className="inline-flex items-center justify-center gap-1.5 rounded-md bg-[#00E054] px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-[#14181C] transition hover:bg-[#00c94b]"
              >
                <Plus className="h-4 w-4 stroke-[2.5]" />
                Add Movie
              </button>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-6 border-t border-white/10 pt-4 text-xs font-bold uppercase tracking-wider text-[#99AABB]">
            <span className="inline-flex items-center gap-2 text-white">
              <Film className="h-4 w-4 text-[#00E054]" />
              {movies.length} {movies.length === 1 ? "Film" : "Films"} Logged
            </span>
            <button
              type="button"
              onClick={() => navigate("/explore")}
              className="inline-flex items-center gap-1.5 text-[#40BCF4] transition hover:underline"
            >
              <Users className="h-4 w-4" />
              Browse All Members
            </button>
          </div>
        </section>

        {error && (
          <div className="mt-6 rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">
            {error}
          </div>
        )}

        {/* Recently Added Movies Section */}
        {!loading && recentMovies.length > 0 && (
          <section className="mt-10">
            <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-2">
              <h2 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#99AABB]">
                <Clock className="h-4 w-4 text-[#FF8000]" />
                Recently Added Movies
              </h2>
              <span className="text-xs text-[#99AABB]">
                Click any poster for full details
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
              {recentMovies.map((movie) => (
                <MovieCard
                  key={`recent-${movie._id}`}
                  movie={movie}
                  onClick={setSelectedMovie}
                />
              ))}
            </div>
          </section>
        )}

        {/* Complete Movies List */}
        <section className="mt-12">
          <div className="mb-5 flex flex-col gap-4 border-b border-white/10 pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xs font-bold uppercase tracking-widest text-[#99AABB]">
                Your Movies List
              </h2>
              <p className="mt-1 text-sm text-[#99AABB]/80">
                Showing {filteredMovies.length} of {movies.length} films
              </p>
            </div>

            {movies.length > 0 && (
              <div className="flex flex-wrap items-center gap-3">
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#99AABB]" />
                  <input
                    type="text"
                    value={searchFilter}
                    onChange={(e) => setSearchFilter(e.target.value)}
                    placeholder="Filter your films..."
                    className="rounded-md border border-[#445566] bg-[#1B2228] py-1.5 pl-8 pr-3 text-xs text-white placeholder-[#99AABB]/60 focus:border-[#00E054] focus:outline-none"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Genre Filter Chips */}
          {genres.length > 1 && (
            <div className="mb-6 flex flex-wrap gap-2">
              {genres.map((genre) => (
                <button
                  key={genre}
                  type="button"
                  onClick={() => setSelectedGenre(genre)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                    selectedGenre === genre
                      ? "bg-[#00E054] text-[#14181C]"
                      : "bg-[#2C3440] text-[#99AABB] hover:text-white"
                  }`}
                >
                  {genre}
                </button>
              ))}
            </div>
          )}

          {loading ? (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {Array.from({ length: 5 }).map((_, idx) => (
                <div
                  key={idx}
                  className="aspect-[2/3] animate-pulse rounded-md bg-[#2C3440]/60"
                />
              ))}
            </div>
          ) : filteredMovies.length === 0 ? (
            <div className="rounded-xl border border-dashed border-[#445566] bg-[#1B2228]/50 px-6 py-16 text-center">
              <Film className="mx-auto mb-3 h-10 w-10 text-[#445566]" />
              <h3 className="font-serif text-xl font-bold text-white">
                {movies.length === 0
                  ? "Your CineVault is empty"
                  : "No matching films found"}
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm text-[#99AABB]">
                {movies.length === 0
                  ? "Start building your collection by adding your favorite movies with their posters and details."
                  : "Try clearing your search or selecting a different genre filter."}
              </p>
              {movies.length === 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingMovie(null);
                    setIsAddOpen(true);
                  }}
                  className="mt-6 inline-flex items-center gap-2 rounded-md bg-[#00E054] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#14181C] transition hover:bg-[#00c94b]"
                >
                  <Plus className="h-4 w-4 stroke-[2.5]" />
                  Add Your First Movie
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {filteredMovies.map((movie) => (
                <MovieCard
                  key={movie._id}
                  movie={movie}
                  onClick={setSelectedMovie}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      <Footer />

      <AddMovieModal
        isOpen={isAddOpen}
        editingMovie={editingMovie}
        onClose={() => {
          setIsAddOpen(false);
          setEditingMovie(null);
        }}
        onSave={handleSaveMovie}
      />

      <MovieDetailModal
        movie={selectedMovie}
        isOwner={true}
        onClose={() => setSelectedMovie(null)}
        onEdit={(movie) => {
          setEditingMovie(movie);
          setIsAddOpen(true);
        }}
        onDelete={handleDeleteMovie}
      />
    </div>
  );
}

