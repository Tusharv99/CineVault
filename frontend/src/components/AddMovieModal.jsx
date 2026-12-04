import { useEffect, useState } from "react";
import { Film, Plus, Save, Star, X } from "lucide-react";

const GENRE_SUGGESTIONS = [
  "Action",
  "Adventure",
  "Animation",
  "Comedy",
  "Crime",
  "Documentary",
  "Drama",
  "Fantasy",
  "Horror",
  "Mystery",
  "Romance",
  "Sci-Fi",
  "Thriller",
];

const INITIAL_FORM = {
  title: "",
  imageUrl: "",
  actor: "",
  director: "",
  releaseYear: "",
  genre: "",
  description: "",
  myRating: 0,
};

export default function AddMovieModal({
  isOpen,
  editingMovie = null,
  onClose,
  onSave,
}) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [hoverRating, setHoverRating] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [previewError, setPreviewError] = useState(false);

  useEffect(() => {
    if (editingMovie) {
      setForm({
        title: editingMovie.title || "",
        imageUrl: editingMovie.imageUrl || "",
        actor: editingMovie.actor || "",
        director: editingMovie.director || "",
        releaseYear: editingMovie.releaseYear?.toString() || "",
        genre: editingMovie.genre || "",
        description: editingMovie.description || "",
        myRating: Number(editingMovie.myRating) || 0,
      });
    } else {
      setForm(INITIAL_FORM);
    }
    setHoverRating(0);
    setError("");
    setPreviewError(false);
  }, [editingMovie, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (name === "imageUrl") {
      setPreviewError(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (
      !form.title.trim() ||
      !form.imageUrl.trim() ||
      !form.actor.trim() ||
      !form.director.trim() ||
      !form.releaseYear.trim() ||
      !form.genre.trim() ||
      !form.description.trim()
    ) {
      setError("Please fill in all movie fields.");
      return;
    }

    if (!form.myRating || form.myRating < 1 || form.myRating > 10) {
      setError("Please select your rating from 1 to 10 stars.");
      return;
    }

    setSubmitting(true);
    try {
      await onSave(
        {
          ...form,
          releaseYear: Number(form.releaseYear),
          myRating: Number(form.myRating),
        },
        editingMovie?._id
      );
      onClose();
    } catch (err) {
      setError(
        err.response?.data?.message || "Could not save movie. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-white/10 bg-[#1B2228] p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4">
          <div>
            <h2 className="font-serif text-2xl font-bold text-white">
              {editingMovie ? "Edit Film Details" : "Add Film to Your Vault"}
            </h2>
            <p className="mt-0.5 text-xs text-[#99AABB]">
              Log a movie with poster artwork, cast, director, and synopsis.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-[#2C3440] p-2 text-[#99AABB] transition hover:text-white"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {error && (
          <div className="mb-4 rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="grid gap-6 md:grid-cols-[190px_1fr]">
          {/* Live Poster Preview */}
          <div className="flex flex-col items-center">
            <span className="mb-2 self-start text-[11px] font-bold uppercase tracking-wider text-[#99AABB]">
              Card Preview
            </span>
            <div className="relative aspect-[2/3] w-44 overflow-hidden rounded-md bg-[#2C3440] shadow-poster ring-1 ring-white/10 md:w-full">
              {form.imageUrl.trim() && !previewError ? (
                <img
                  src={form.imageUrl.trim()}
                  alt="Poster preview"
                  onError={() => setPreviewError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center p-4 text-center">
                  <Film className="mb-2 h-8 w-8 text-[#445566]" />
                  <span className="text-xs text-[#99AABB]">
                    Paste a poster image URL to preview
                  </span>
                </div>
              )}

              <div className="pointer-events-none absolute inset-x-0 top-0 bg-gradient-to-b from-black/90 via-black/55 to-transparent px-3 pt-3 pb-8">
                <p className="line-clamp-2 text-xs font-bold text-white">
                  {form.title.trim() || "Movie Title"}
                </p>
              </div>
            </div>
          </div>

          {/* Form Fields */}
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#99AABB]">
                  Movie Title *
                </label>
                <input
                  type="text"
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="e.g., Interstellar"
                  className="w-full rounded-md border border-[#445566] bg-[#14181C] px-3.5 py-2.5 text-sm text-white placeholder-[#99AABB]/50 focus:border-[#00E054] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#99AABB]">
                  Poster Image URL *
                </label>
                <input
                  type="url"
                  name="imageUrl"
                  value={form.imageUrl}
                  onChange={handleChange}
                  placeholder="https://image.tmdb.org/t/p/w500/..."
                  className="w-full rounded-md border border-[#445566] bg-[#14181C] px-3.5 py-2.5 text-sm text-white placeholder-[#99AABB]/50 focus:border-[#00E054] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#99AABB]">
                  Lead Actor(s) *
                </label>
                <input
                  type="text"
                  name="actor"
                  value={form.actor}
                  onChange={handleChange}
                  placeholder="e.g., Matthew McConaughey, Anne Hathaway"
                  className="w-full rounded-md border border-[#445566] bg-[#14181C] px-3.5 py-2.5 text-sm text-white placeholder-[#99AABB]/50 focus:border-[#00E054] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#99AABB]">
                  Director *
                </label>
                <input
                  type="text"
                  name="director"
                  value={form.director}
                  onChange={handleChange}
                  placeholder="e.g., Christopher Nolan"
                  className="w-full rounded-md border border-[#445566] bg-[#14181C] px-3.5 py-2.5 text-sm text-white placeholder-[#99AABB]/50 focus:border-[#00E054] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#99AABB]">
                  Release Year *
                </label>
                <input
                  type="number"
                  name="releaseYear"
                  min="1888"
                  max="2100"
                  value={form.releaseYear}
                  onChange={handleChange}
                  placeholder="e.g., 2014"
                  className="w-full rounded-md border border-[#445566] bg-[#14181C] px-3.5 py-2.5 text-sm text-white placeholder-[#99AABB]/50 focus:border-[#00E054] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#99AABB]">
                  Genre *
                </label>
                <input
                  type="text"
                  name="genre"
                  list="cinevault-genres"
                  value={form.genre}
                  onChange={handleChange}
                  placeholder="e.g., Sci-Fi"
                  className="w-full rounded-md border border-[#445566] bg-[#14181C] px-3.5 py-2.5 text-sm text-white placeholder-[#99AABB]/50 focus:border-[#00E054] focus:outline-none"
                />
                <datalist id="cinevault-genres">
                  {GENRE_SUGGESTIONS.map((g) => (
                    <option key={g} value={g} />
                  ))}
                </datalist>
              </div>

              <div className="sm:col-span-2">
                <div className="mb-1.5 flex items-center justify-between">
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#99AABB]">
                    My Rating (10 Stars) *
                  </label>
                  <span className="text-xs font-bold text-[#00E054]">
                    {(hoverRating || form.myRating) > 0
                      ? `${hoverRating || form.myRating} / 10`
                      : "Select stars"}
                  </span>
                </div>
                <div
                  className="flex flex-wrap items-center gap-1.5 rounded-md border border-[#445566] bg-[#14181C] px-3.5 py-2.5"
                  onMouseLeave={() => setHoverRating(0)}
                >
                  {Array.from({ length: 10 }, (_, idx) => {
                    const value = idx + 1;
                    const active = value <= (hoverRating || form.myRating);
                    return (
                      <button
                        key={value}
                        type="button"
                        onClick={() =>
                          setForm((prev) => ({ ...prev, myRating: value }))
                        }
                        onMouseEnter={() => setHoverRating(value)}
                        aria-label={`Rate ${value} out of 10 stars`}
                        className="rounded p-0.5 transition-transform hover:scale-110 focus:outline-none focus:ring-1 focus:ring-[#00E054]"
                      >
                        <Star
                          className={`h-6 w-6 transition-colors ${
                            active
                              ? "fill-[#00E054] text-[#00E054]"
                              : "text-[#445566] hover:text-[#99AABB]"
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#99AABB]">
                  Description *
                </label>
                <textarea
                  name="description"
                  rows={4}
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Write a brief synopsis or your thoughts about this film..."
                  className="w-full resize-none rounded-md border border-[#445566] bg-[#14181C] px-3.5 py-2.5 text-sm text-white placeholder-[#99AABB]/50 focus:border-[#00E054] focus:outline-none"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-md bg-[#2C3440] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#99AABB] transition hover:text-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-1.5 rounded-md bg-[#00E054] px-5 py-2 text-xs font-bold uppercase tracking-wider text-[#14181C] transition hover:bg-[#00c94b] disabled:opacity-60"
              >
                {editingMovie ? (
                  <>
                    <Save className="h-4 w-4" />
                    {submitting ? "Saving..." : "Save Changes"}
                  </>
                ) : (
                  <>
                    <Plus className="h-4 w-4 stroke-[2.5]" />
                    {submitting ? "Adding..." : "Add to Vault"}
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

