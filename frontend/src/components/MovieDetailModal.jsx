import { useEffect, useState } from "react";
import {
  Calendar,
  Clapperboard,
  Edit3,
  Film,
  Star,
  Tag,
  Trash2,
  User,
  Users,
  X,
} from "lucide-react";

export default function MovieDetailModal({
  movie,
  isOwner = false,
  onClose,
  onEdit,
  onDelete,
}) {
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setConfirmDelete(false);
    setImgError(false);

    const handleEsc = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [movie, onClose]);

  if (!movie) return null;

  const handleConfirmDelete = async () => {
    if (!onDelete) return;
    setDeleting(true);
    try {
      await onDelete(movie._id);
      onClose();
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-white/10 bg-[#1B2228] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-10 rounded-full bg-[#14181C]/80 p-2 text-[#99AABB] transition hover:bg-[#2C3440] hover:text-white"
          aria-label="Close movie details"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid gap-6 p-6 sm:grid-cols-[220px_1fr] sm:p-8">
          {/* Poster */}
          <div className="mx-auto w-48 sm:w-full">
            <div className="aspect-[2/3] overflow-hidden rounded-lg bg-[#2C3440] shadow-poster ring-1 ring-white/15">
              {!imgError && movie.imageUrl ? (
                <img
                  src={movie.imageUrl}
                  alt={movie.title}
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center p-4 text-center">
                  <Film className="mb-2 h-10 w-10 text-[#445566]" />
                  <span className="text-xs text-[#99AABB]">
                    Poster unavailable
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* All Movie Details */}
          <div className="flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 pr-8">
                <h2 className="font-serif text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {movie.title}
                </h2>
                <span className="inline-flex items-center gap-1 text-lg font-medium text-[#99AABB]">
                  <Calendar className="h-4 w-4 text-[#FF8000]" />
                  {movie.releaseYear}
                </span>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#00E054]/15 px-3 py-1 text-xs font-semibold text-[#00E054] ring-1 ring-[#00E054]/30">
                  <Tag className="h-3 w-3" />
                  {movie.genre}
                </span>
                {movie.user?.username && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2C3440] px-3 py-1 text-xs text-[#99AABB]">
                    <User className="h-3 w-3 text-[#40BCF4]" />
                    Added by @{movie.user.username}
                  </span>
                )}
              </div>

              {/* My Rating (10 Stars) */}
              <div className="mt-4 rounded-lg border border-white/10 bg-[#14181C]/70 px-4 py-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#99AABB]">
                    My Rating
                  </span>
                  {movie.myRating ? (
                    <span className="text-xs font-extrabold text-[#00E054]">
                      {movie.myRating} / 10 Stars
                    </span>
                  ) : (
                    <span className="text-xs text-[#99AABB]/70">Not rated</span>
                  )}
                </div>

                {movie.myRating ? (
                  <div
                    className="mt-2 flex flex-wrap items-center gap-1"
                    aria-label={`Rated ${movie.myRating} out of 10 stars`}
                  >
                    {Array.from({ length: 10 }, (_, idx) => {
                      const filled = idx + 1 <= Number(movie.myRating);
                      return (
                        <Star
                          key={idx}
                          className={`h-4 w-4 ${
                            filled
                              ? "fill-[#00E054] text-[#00E054]"
                              : "text-[#445566]"
                          }`}
                        />
                      );
                    })}
                  </div>
                ) : null}
              </div>

              <div className="mt-5 grid gap-3 rounded-lg border border-white/10 bg-[#14181C]/70 p-4 sm:grid-cols-2">
                <div>
                  <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#99AABB]">
                    <Clapperboard className="h-3.5 w-3.5 text-[#00E054]" />
                    Directed By
                  </p>
                  <p className="mt-1 text-sm font-semibold text-white">
                    {movie.director}
                  </p>
                </div>

                <div>
                  <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#99AABB]">
                    <Users className="h-3.5 w-3.5 text-[#40BCF4]" />
                    Starring / Actors
                  </p>
                  <p className="mt-1 text-sm font-semibold text-white">
                    {movie.actor}
                  </p>
                </div>
              </div>

              <div className="mt-5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#99AABB]">
                  Synopsis &amp; Notes
                </h4>
                <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-[#D8E0E8]">
                  {movie.description}
                </p>
              </div>
            </div>

            {/* Footer / Owner Actions */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
              <span className="text-xs text-[#99AABB]">
                Added{" "}
                {movie.createdAt
                  ? new Date(movie.createdAt).toLocaleDateString(undefined, {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })
                  : "recently"}
              </span>

              {isOwner && (
                <div className="flex items-center gap-2">
                  {!confirmDelete ? (
                    <>
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onEdit?.(movie);
                        }}
                        className="inline-flex items-center gap-1.5 rounded bg-[#2C3440] px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-white ring-1 ring-white/10 transition hover:bg-[#445566]"
                      >
                        <Edit3 className="h-3.5 w-3.5 text-[#40BCF4]" />
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDelete(true)}
                        className="inline-flex items-center gap-1.5 rounded bg-red-500/15 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-red-400 ring-1 ring-red-500/30 transition hover:bg-red-500/25"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Delete
                      </button>
                    </>
                  ) : (
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-red-300">Remove movie?</span>
                      <button
                        type="button"
                        disabled={deleting}
                        onClick={handleConfirmDelete}
                        className="rounded bg-red-600 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-red-500 disabled:opacity-50"
                      >
                        {deleting ? "Removing..." : "Confirm"}
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDelete(false)}
                        className="rounded bg-[#2C3440] px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-[#99AABB] hover:text-white"
                      >
                        Cancel
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

