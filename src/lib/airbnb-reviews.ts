import data from "./airbnb-reviews.json";

/**
 * Guest reviews copied from each apartment's Airbnb listing, newest first. Reviews written in another language
 * use Airbnb's English translation (`translated`). Refresh the JSON when new reviews come in.
 */
export type AirbnbReview = {
  name: string;
  /** "October 2026" */
  date: string;
  /** "2026-10-14", for sorting */
  iso: string;
  rating: number;
  text: string;
  /** Airbnb's note on the stay, e.g. "Stayed a few nights" (may be empty). */
  stay: string;
  translated: boolean;
};

const ALL = data as Record<string, AirbnbReview[]>;

export function airbnbReviews(apartmentId: string): AirbnbReview[] {
  return ALL[apartmentId] ?? [];
}

/** Every Airbnb review with the apartment it belongs to, newest first. */
export function allAirbnbReviews(): (AirbnbReview & { apartmentId: string })[] {
  return Object.entries(ALL)
    .flatMap(([apartmentId, list]) => list.map((r) => ({ ...r, apartmentId })))
    .sort((a, b) => b.iso.localeCompare(a.iso));
}

/** The listing's reviews page on Airbnb. */
export function airbnbReviewsUrl(airbnbUrl: string) {
  return `${airbnbUrl.replace(/\/$/, "")}/reviews`;
}
