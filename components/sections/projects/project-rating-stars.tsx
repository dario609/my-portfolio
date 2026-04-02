function normalizeProjectRating(rating?: number | null) {
  if (typeof rating !== "number" || Number.isNaN(rating)) {
    return 5;
  }

  return Math.max(0, Math.min(5, rating));
}

function formatProjectRating(rating: number) {
  return Number.isInteger(rating) ? `${rating.toFixed(0)}.0` : rating.toFixed(1);
}

function getStarFillPercent(rating: number, starIndex: number) {
  const rawFill = (rating - starIndex) * 100;
  return Math.max(0, Math.min(100, rawFill));
}

function RatingStar({ fillPercent }: { fillPercent: number }) {
  return (
    <span className="relative inline-flex h-4 w-4 items-center justify-center overflow-hidden" aria-hidden="true">
      <svg viewBox="0 0 24 24" className="h-4 w-4" focusable="false">
        <path
          d="M12 2.75l2.91 5.9 6.51.95-4.71 4.59 1.11 6.48L12 17.61l-5.82 3.06 1.11-6.48-4.71-4.59 6.51-.95L12 2.75z"
          fill="#e2e8f0"
          stroke="#94a3b8"
          strokeWidth="1.35"
          strokeLinejoin="round"
        />
      </svg>
      {fillPercent > 0 ? (
        <span className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${fillPercent}%` }}>
          <svg viewBox="0 0 24 24" className="h-4 w-4" focusable="false">
            <path
              d="M12 2.75l2.91 5.9 6.51.95-4.71 4.59 1.11 6.48L12 17.61l-5.82 3.06 1.11-6.48-4.71-4.59 6.51-.95L12 2.75z"
              fill="#facc15"
              stroke="#eab308"
              strokeWidth="1.35"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      ) : null}
    </span>
  );
}

export function ProjectRatingStars({
  rating,
  developmentDate,
}: {
  rating?: number | null;
  developmentDate?: string | null;
}) {
  const normalizedRating = normalizeProjectRating(rating);
  const normalizedDevelopmentDate = developmentDate?.trim();

  return (
    <div
      className="project-rating-badge ml-auto flex shrink-0 flex-col items-end justify-center rounded-[12px] border border-cyan-400/30 px-3.5 py-2 text-right shadow-[0_8px_18px_rgba(15,23,42,0.05)]"
      aria-label={`${formatProjectRating(normalizedRating)} star rating${normalizedDevelopmentDate ? `, built ${normalizedDevelopmentDate}` : ""}`}
    >
      <div className="flex items-center gap-1">
        {Array.from({ length: 5 }, (_, index) => (
          <RatingStar key={`project-rating-star-${index}`} fillPercent={getStarFillPercent(normalizedRating, index)} />
        ))}
      </div>
      <span className="mt-1 whitespace-nowrap text-[11px] font-medium text-slate-500">
        {formatProjectRating(normalizedRating)} / 5{normalizedDevelopmentDate ? ` · ${normalizedDevelopmentDate}` : ""}
      </span>
    </div>
  );
}
