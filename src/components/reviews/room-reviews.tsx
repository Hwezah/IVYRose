"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { FieldLabel } from "@/components/site/ui";
import { useUI } from "@/context/ui-context";
import { airbnbReviewsUrl, type AirbnbReview } from "@/lib/airbnb-reviews";
import { APARTMENTS } from "@/lib/data";
import { fetchAllReviews, fetchReviews, REVIEWS_IN_DATABASE, stars, submitReview, type Review } from "@/lib/reviews";
import { cn } from "@/lib/utils";

const apartmentName = (id: string) => APARTMENTS.find((a) => a.id === id)?.name ?? "";

function Stars({ n, className }: { n: number; className?: string }) {
  return (
    <div className={cn("text-[15px] tracking-[.2em] text-brass", className)} aria-label={`${n} out of 5 stars`}>
      {stars(n)}
    </div>
  );
}

/**
 * Reviews left on this site, plus a form to write one. Pass `apartmentId` for one apartment's reviews; leave it
 * out for every apartment, and the form asks which apartment the guest stayed in. With the database connected
 * a review appears once an admin approves it; without it, it's kept in this browser and shows at once.
 */
export function GuestReviews({ apartmentId }: { apartmentId?: string }) {
  const [reviews, setReviews] = useState<Review[] | null>(null);
  const [writing, setWriting] = useState(false);

  const load = () => (apartmentId ? fetchReviews(apartmentId) : fetchAllReviews());

  useEffect(() => {
    let live = true;
    (apartmentId ? fetchReviews(apartmentId) : fetchAllReviews()).then((r) => live && setReviews(r));
    return () => {
      live = false;
    };
  }, [apartmentId]);

  const list = reviews ?? [];
  const average = list.length ? list.reduce((s, r) => s + r.rating, 0) / list.length : 0;

  return (
    <div className="mt-4">
      <p data-m-center className="text-[14px] text-stone-500">
        {list.length > 0 ? (
          <>
            <span className="text-brass" aria-hidden="true">
              ★
            </span>{" "}
            {average.toFixed(1)} · {list.length} {list.length === 1 ? "review" : "reviews"} from guests who booked direct
          </>
        ) : (
          reviews && "No reviews on this site yet. Stayed with us? Be the first to share your experience."
        )}
      </p>

      {list.length > 0 && (
        <div className="mt-2 grid gap-6">
          {list.map((r) => (
            <figure key={r.id} className="border-b border-stone-200 pb-6 mportrait:text-center">
              <Stars n={r.rating} />
              <blockquote className="mt-2 text-[15px] leading-[1.7] whitespace-pre-line text-stone-700">“{r.body}”</blockquote>
              <figcaption className="mt-2 text-[13.5px] font-medium text-stone-500">
                {r.name} · {new Date(r.created_at).toLocaleDateString("en-GB", { month: "long", year: "numeric" })}
                {!apartmentId && apartmentName(r.apartment_id) && <> · {apartmentName(r.apartment_id)}</>}
              </figcaption>
            </figure>
          ))}
        </div>
      )}

      {writing ? (
        <ReviewForm
          apartmentId={apartmentId}
          onDone={(saved) => {
            setWriting(false);
            if (saved && !REVIEWS_IN_DATABASE) load().then(setReviews);
          }}
        />
      ) : (
        <button
          type="button"
          data-m-btn
          onClick={() => setWriting(true)}
          className="mt-6 flex h-12 w-fit items-center justify-center border border-stone-900 px-6 text-[14.5px] font-medium text-stone-900 hover:bg-stone-900 hover:text-stone-50"
        >
          Write A Review
        </button>
      )}
    </div>
  );
}

/**
 * Reviews copied from Airbnb. Shows the first few, with a button for more and a link to the listing's
 * reviews on Airbnb. Pass `airbnbUrl` for one listing; with `showApartment`, each review names its apartment
 * and links to that apartment's page.
 */
export function AirbnbReviews({
  reviews,
  airbnbUrl,
  showApartment = false,
  initial = 4,
}: {
  reviews: (AirbnbReview & { apartmentId?: string })[];
  airbnbUrl?: string;
  showApartment?: boolean;
  initial?: number;
}) {
  const [shown, setShown] = useState(initial);
  if (!reviews.length) return null;
  const average = reviews.reduce((s, r) => s + r.rating, 0) / reviews.length;

  return (
    <div className="mt-4">
      <p data-m-center className="text-[14px] text-stone-500">
        <span className="text-brass" aria-hidden="true">
          ★
        </span>{" "}
        {average.toFixed(2).replace(/0$/, "")} · {reviews.length} {reviews.length === 1 ? "review" : "reviews"} on Airbnb
        {airbnbUrl && (
          <>
            {" · "}
            <a href={airbnbReviewsUrl(airbnbUrl)} target="_blank" rel="noopener noreferrer" className="font-medium text-brand hover:text-brand-hover">
              As Reviewed On Airbnb ↗
            </a>
          </>
        )}
      </p>

      <div className="mt-2 grid gap-6">
        {reviews.slice(0, shown).map((r, i) => (
          <figure key={`${r.name}-${r.iso}-${i}`} className="border-b border-stone-200 pb-6 mportrait:text-center">
            <Stars n={r.rating} />
            <blockquote className="mt-2 text-[15px] leading-[1.7] whitespace-pre-line text-stone-700">“{r.text}”</blockquote>
            <figcaption className="mt-2 text-[13.5px] font-medium text-stone-500">
              {r.name} · {r.date}
              {showApartment && r.apartmentId && (
                <>
                  {" · "}
                  <Link href={`/apartments/${r.apartmentId}`} className="text-brand hover:text-brand-hover">
                    {apartmentName(r.apartmentId)}
                  </Link>
                </>
              )}
              {" · "}
              <span className="font-normal">{r.translated ? "Translated from Airbnb" : "Airbnb"}</span>
            </figcaption>
          </figure>
        ))}
      </div>

      {shown < reviews.length && (
        <button
          type="button"
          data-m-btn
          onClick={() => setShown((n) => n + 10)}
          className="mt-6 flex h-12 w-fit items-center justify-center border border-stone-900 px-6 text-[14.5px] font-medium text-stone-900 hover:bg-stone-900 hover:text-stone-50"
        >
          Show More Reviews ({reviews.length - shown})
        </button>
      )}
    </div>
  );
}

function ReviewForm({ apartmentId, onDone }: { apartmentId?: string; onDone: (saved: boolean) => void }) {
  const { toast } = useUI();
  const [apartment, setApartment] = useState(apartmentId ?? "");
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [name, setName] = useState("");
  const [body, setBody] = useState("");
  const [sending, setSending] = useState(false);

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!apartment) return toast("warn", "Pick your apartment", "Choose the apartment you stayed in.");
    if (!rating) return toast("warn", "Pick a star rating", "Tap a star from 1 to 5.");
    if (!name.trim()) return toast("warn", "Add your name", "Your first name is enough.");
    if (body.trim().length < 10) return toast("warn", "Tell us a little more", "A sentence or two about your stay.");

    setSending(true);
    const ok = await submitReview({ apartment_id: apartment, name, rating, body });
    setSending(false);
    if (!ok) return toast("warn", "Couldn't send your review", "Please try again in a moment.");
    toast(
      "ok",
      "Thank you for your review",
      REVIEWS_IN_DATABASE ? "It will appear here once it has been checked." : `Your review of ${apartmentName(apartment)} is up.`,
    );
    onDone(true);
  };

  const shown = hover || rating;

  return (
    <form onSubmit={send} className="mt-6 grid gap-4 border border-stone-200 bg-white p-[clamp(16px,3vw,24px)]">
      <div className="font-display text-[22px] font-medium">{apartmentId ? `Review ${apartmentName(apartmentId)}` : "Write A Review"}</div>

      {!apartmentId && (
        <label className="grid gap-1.5">
          <FieldLabel>Apartment you stayed in</FieldLabel>
          <select
            value={apartment}
            onChange={(e) => setApartment(e.target.value)}
            className="h-11 border border-stone-300 bg-white px-3 text-[15px] outline-none focus:border-brand"
          >
            <option value="">Choose an apartment</option>
            {APARTMENTS.map((a) => (
              <option key={a.id} value={a.id}>
                {a.name}
              </option>
            ))}
          </select>
        </label>
      )}

      <fieldset>
        <legend>
          <FieldLabel>Your rating</FieldLabel>
        </legend>
        <div className="mt-1.5 flex gap-1" onMouseLeave={() => setHover(0)}>
          {[1, 2, 3, 4, 5].map((n) => (
            <label key={n} className="cursor-pointer" onMouseEnter={() => setHover(n)}>
              <input type="radio" name="rating" value={n} checked={rating === n} onChange={() => setRating(n)} className="peer sr-only" />
              <span
                aria-hidden="true"
                className={cn(
                  "block px-0.5 text-[30px] leading-none transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-brand",
                  n <= shown ? "text-brass" : "text-stone-300",
                )}
              >
                ★
              </span>
              <span className="sr-only">
                {n} {n === 1 ? "star" : "stars"}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className="grid gap-1.5">
        <FieldLabel>Your name</FieldLabel>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={60}
          autoComplete="given-name"
          className="h-11 border border-stone-300 bg-white px-3 text-[15px] outline-none focus:border-brand"
        />
      </label>

      <label className="grid gap-1.5">
        <FieldLabel>Your review</FieldLabel>
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          maxLength={1200}
          rows={4}
          placeholder="What did you enjoy about your stay?"
          className="border border-stone-300 bg-white px-3 py-2.5 text-[15px] leading-[1.6] outline-none focus:border-brand"
        />
      </label>

      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={sending}
          className="h-12 flex-1 bg-brand px-6 text-[15px] font-medium text-stone-50 hover:bg-brand-hover disabled:opacity-60"
        >
          {sending ? "Sending…" : "Submit Review"}
        </button>
        <button type="button" onClick={() => onDone(false)} className="h-12 px-4 text-[14.5px] text-stone-600 hover:text-stone-900">
          Cancel
        </button>
      </div>
    </form>
  );
}
