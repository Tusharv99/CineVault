import { useState } from "react";
import { Film } from "lucide-react";

/**
 * Displays strictly the movie poster image with the movie title overlaid on top of the image.
 * Clicking the card opens the full movie details modal.
 */
export default function MovieCard({ movie, onClick }) {
  const [imgError, setImgError] = useState(false);

  return (
    <button
      type="button"
      onClick={() => onClick(movie)}
      className="group relative aspect-[2/3] w-full overflow-hidden rounded-md bg-[#2C3440] text-left shadow-poster ring-1 ring-white/10 transition-all duration-200 hover:-translate-y-1 hover:ring-2 hover:ring-[#00E054] focus:outline-none focus:ring-2 focus:ring-[#00E054]"
    >
      {!imgError && movie.imageUrl ? (
        <img
          src={movie.imageUrl}
          alt={movie.title}
          onError={() => setImgError(true)}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#2C3440] to-[#14181C] p-4 text-center">
          <Film className="mb-2 h-9 w-9 text-[#445566]" />
          <span className="text-xs text-[#99AABB]">No Poster Preview</span>
        </div>
      )}

      {/* Title overlaid cleanly on top of the image */}
      <div className="pointer-events-none absolute inset-x-0 top-0 bg-gradient-to-b from-black/90 via-black/60 to-transparent px-3 pt-3 pb-10">
        <h3 className="line-clamp-2 text-sm font-bold leading-snug text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)]">
          {movie.title}
        </h3>
      </div>

      {/* Subtle hover ring glow */}
      <div className="pointer-events-none absolute inset-0 rounded-md ring-inset ring-white/10 transition group-hover:ring-[#00E054]/40" />
    </button>
  );
}

