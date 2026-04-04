export const MAX_PROJECT_RATING = 5;

export function normalizeProjectRating(rating?: number | null) {
  if (typeof rating !== "number" || Number.isNaN(rating)) {
    return MAX_PROJECT_RATING;
  }

  return Math.max(0, Math.min(MAX_PROJECT_RATING, rating));
}

export function formatProjectRating(rating: number) {
  return Number.isInteger(rating) ? `${rating.toFixed(0)}.0` : rating.toFixed(1);
}
