import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Clapperboard,
  Eye,
  Film,
  Layers,
  PlusCircle,
  Search,
  Sparkles,
  Users,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import MovieCard from "../components/MovieCard";
import MovieDetailModal from "../components/MovieDetailModal";
import { useAuth } from "../context/AuthContext";

const SAMPLE_FILMS = [
  {
    _id: "sample-1",
    title: "Interstellar",
    imageUrl:
      "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    actor: "Matthew McConaughey, Anne Hathaway, Jessica Chastain",
    director: "Christopher Nolan",
    releaseYear: 2014,
    genre: "Sci-Fi",
    description:
      "When Earth becomes uninhabitable in the future, a farmer and ex-NASA pilot is tasked to pilot a spacecraft, along with a team of researchers, to find a new planet for humans.",
    myRating: 9,
    user: { username: "cinephile_alex" },
  },
  {
    _id: "sample-2",
    title: "Parasite",
    imageUrl:
      "https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg",
    actor: "Song Kang-ho, Lee Sun-kyun, Cho Yeo-jeong",
    director: "Bong Joon-ho",
    releaseYear: 2019,
    genre: "Thriller",
    description:
      "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.",
    myRating: 10,
    user: { username: "seoul_frames" },
  },
  {
    _id: "sample-3",
    title: "Dune: Part Two",
    imageUrl:
      "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg",
    actor: "Timothée Chalamet, Zendaya, Rebecca Ferguson",
    director: "Denis Villeneuve",
    releaseYear: 2024,
    genre: "Sci-Fi",
    description:
      "Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.",
    myRating: 9,
    user: { username: "arrakis_log" },
  },
  {
    _id: "sample-4",
    title: "The Dark Knight",
    imageUrl:
      "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    actor: "Christian Bale, Heath Ledger, Aaron Eckhart",
    director: "Christopher Nolan",
    releaseYear: 2008,
    genre: "Action",
    description:
      "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
    myRating: 10,
    user: { username: "gotham_reels" },
  },
  {
    _id: "sample-5",
    title: "Whiplash",
    imageUrl:
      "https://image.tmdb.org/t/p/w500/7fn624j5lj3xTme2SgiLCeuedmO.jpg",
    actor: "Miles Teller, J.K. Simmons, Melissa Benoist",
    director: "Damien Chazelle",
    releaseYear: 2014,
    genre: "Drama",
    description:
      "A promising young drummer enrolls at a cut-throat music conservatory where his dreams of greatness are mentored by an abusive instructor.",
    myRating: 9,
    user: { username: "tempo_archive" },
  },
  {
    _id: "sample-6",
    title: "Spirited Away",
    imageUrl:
      "https://image.tmdb.org/t/p/w500/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg",
    actor: "Rumi Hiiragi, Miyu Irino, Mari Natsuki",
    director: "Hayao Miyazaki",
    releaseYear: 2001,
    genre: "Animation",
    description:
      "During her family's move to the suburbs, a sullen 10-year-old girl wanders into a world ruled by gods, witches, and spirits, where humans are changed into beasts.",
    myRating: 10,
    user: { username: "ghibli_vault" },
  },
];

const FEATURES = [
  {
    icon: PlusCircle,
    accent: "text-[#00E054]",
    title: "Catalog Every Film",
    text: "Add movies to your vault with poster artwork, lead actors, director, release year, genre, and personal notes.",
  },
  {
    icon: Layers,
    accent: "text-[#FF8000]",
    title: "Poster-First Grid",
    text: "Enjoy a clean Letterboxd-inspired visual wall displaying crisp poster art with the film title overlaid on top.",
  },
  {
    icon: Eye,
    accent: "text-[#40BCF4]",
    title: "Click to Inspect Details",
    text: "Tap any movie poster on your dashboard or a friend's list to open a complete cinema card with full credits.",
  },
  {
    icon: Search,
    accent: "text-[#00E054]",
    title: "Search Other Members",
    text: "Find other cinephiles by name or @username and explore the films they have curated in their personal vaults.",
  },
  {
    icon: Users,
    accent: "text-[#FF8000]",
    title: "Browse Friends' Lists",
    text: "Visit any member's public profile to view their recently added films and discover new recommendations.",
  },
  {
    icon: Clapperboard,
    accent: "text-[#40BCF4]",
    title: "Designed for Film Lovers",
    text: "Crafted in dark cinema slate with high-contrast typography so your movie posters always take center stage.",
  },
];

export default function LandingPage() {
  const { isAuthenticated } = useAuth();
  const [previewMovie, setPreviewMovie] = useState(null);

  return (
    <div className="min-h-screen bg-[#14181C] text-[#D8E0E8]">
      <Navbar />

      {/* Atmospheric Cinema Hero */}
      <section className="relative overflow-hidden border-b border-white/10">
        {/* Background Cinema Glow & Subtle Backdrop */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(64,188,244,0.16),_transparent_55%),radial-gradient(ellipse_at_bottom_right,_rgba(0,224,84,0.12),_transparent_50%),radial-gradient(ellipse_at_left,_rgba(255,128,0,0.1),_transparent_45%)]" />
          <div
            className="letterboxd-backdrop-mask absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-16 sm:px-6 sm:pb-24 sm:pt-24">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#1B2228]/90 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#99AABB]">
              <Sparkles className="h-3.5 w-3.5 text-[#00E054]" />
              Your Social Film Diary &amp; Vault
            </div>

            <h1 className="font-serif text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl">
              Track films you’ve watched.
              <br />
              Save the ones you love.
              <br />
              <span className="text-[#99AABB]">
                Explore other cinephiles’ vaults.
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#99AABB] sm:text-lg">
              CineVault is a sleek, Letterboxd-inspired home for your movie
              collection. Build a visual wall of film posters, inspect rich cast
              and director details in one click, and search friends’ accounts to
              see what they’re watching.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              {isAuthenticated ? (
                <Link
                  to="/dashboard"
                  className="inline-flex items-center gap-2 rounded bg-[#00E054] px-7 py-3.5 text-sm font-extrabold uppercase tracking-wider text-[#14181C] shadow-lg shadow-[#00E054]/20 transition hover:bg-[#00c94b]"
                >
                  <Film className="h-4 w-4" />
                  Go to Your Dashboard
                </Link>
              ) : (
                <>
                  <Link
                    to="/register"
                    className="inline-flex items-center gap-2 rounded bg-[#00E054] px-7 py-3.5 text-sm font-extrabold uppercase tracking-wider text-[#14181C] shadow-lg shadow-[#00E054]/20 transition hover:bg-[#00c94b]"
                  >
                    Get Started — It’s Free
                  </Link>
                  <Link
                    to="/login"
                    className="inline-flex items-center gap-2 rounded bg-[#2C3440] px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-white ring-1 ring-white/15 transition hover:bg-[#445566]"
                  >
                    Sign In
                  </Link>
                </>
              )}
            </div>
          </div>

          {/* Interactive Poster Showcase Strip */}
          <div id="showcase" className="mt-16">
            <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#99AABB]">
                Curated Preview — Click Any Poster to Inspect Details
              </span>
              <span className="hidden text-xs text-[#99AABB]/70 sm:inline">
                Poster-first layout
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
              {SAMPLE_FILMS.map((movie) => (
                <MovieCard
                  key={movie._id}
                  movie={movie}
                  onClick={setPreviewMovie}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Letterboxd-style "CineVault lets you..." 6-Card Grid */}
      <section id="features" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="mb-8">
          <h2 className="text-xs font-bold uppercase tracking-widest text-[#99AABB]">
            CineVault lets you...
          </h2>
          <p className="mt-2 font-serif text-3xl font-bold text-white">
            Designed around the art of cinema
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="group rounded-lg border border-white/5 bg-[#2C3440]/60 p-6 transition hover:border-white/15 hover:bg-[#2C3440]"
              >
                <div className="mb-4 inline-flex rounded-lg bg-[#14181C] p-3 ring-1 ring-white/10">
                  <Icon className={`h-6 w-6 ${feature.accent}`} />
                </div>
                <h3 className="text-base font-bold text-white">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#99AABB]">
                  {feature.text}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Design Philosophy & CTA */}
      <section className="border-t border-white/10 bg-[#1B2228]/60">
        <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6">
          <div className="mb-4 flex justify-center gap-2">
            <span className="h-3 w-3 rounded-full bg-[#FF8000]" />
            <span className="h-3 w-3 rounded-full bg-[#00E054]" />
            <span className="h-3 w-3 rounded-full bg-[#40BCF4]" />
          </div>
          <h2 className="font-serif text-3xl font-bold text-white sm:text-4xl">
            Write your own film history.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#99AABB] sm:text-base">
            Create an account in seconds, log your recently watched movies, and
            browse what other film fans are adding to their collections.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link
              to={isAuthenticated ? "/dashboard" : "/register"}
              className="rounded bg-[#00E054] px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-[#14181C] transition hover:bg-[#00c94b]"
            >
              {isAuthenticated ? "Open My Vault" : "Create Free Account"}
            </Link>
          </div>
        </div>
      </section>

      <Footer />

      <MovieDetailModal
        movie={previewMovie}
        isOwner={false}
        onClose={() => setPreviewMovie(null)}
      />
    </div>
  );
}

