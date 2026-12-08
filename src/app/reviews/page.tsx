import type { Metadata } from "next";
import Link from "next/link";

import { AirbnbReviews, GuestReviews } from "@/components/reviews/room-reviews";
import { Container, Eyebrow } from "@/components/site/ui";
import { airbnbReviews, airbnbReviewsUrl, allAirbnbReviews } from "@/lib/airbnb-reviews";
import { APARTMENTS } from "@/lib/data";
import { SITE } from "@site";

export const metadata: Metadata = {
  title: "Reviews",
  description: `What guests say about their stay at ${SITE.name}: reviews left on this site and on Airbnb.`,
};

export default function ReviewsPage() {
  const airbnb = allAirbnbReviews();

  return (
    <main>
      <Container className="pt-[clamp(28px,5vw,48px)] pb-24">
        <div className="max-w-[820px]">
          <section id="guest-reviews" className="scroll-mt-[92px]">
            <div data-m-center>
              <Eyebrow>From Our Guests</Eyebrow>
              <h1 className="font-display mt-3 text-[clamp(32px,5.4vw,58px)] tracking-[-.02em] font-medium">Guest Reviews</h1>
              <p className="mt-4 max-w-[60ch] text-[16px] leading-[1.7] text-stone-600">
                Stayed with us? Tell future guests about your apartment, the views and the team — every review helps.
              </p>
            </div>
            <GuestReviews />
          </section>

          <section id="airbnb" className="mt-[clamp(48px,8vw,88px)] scroll-mt-[92px]">
            <div data-m-center>
              <Eyebrow>{airbnb.length} Reviews</Eyebrow>
              <h2 className="font-display mt-3 text-[clamp(28px,4.4vw,44px)] tracking-[-.015em] font-medium">As Reviewed On Airbnb</h2>
              <p className="mt-4 max-w-[60ch] text-[16px] leading-[1.7] text-stone-600">
                Every apartment is also listed on Airbnb. Read each one&apos;s reviews there:
              </p>
            </div>
            <ul className="mt-5 grid gap-x-8 sm:grid-cols-2">
              {APARTMENTS.filter((a) => airbnbReviews(a.id).length).map((a) => (
                <li key={a.id} className="flex items-baseline justify-between gap-3 border-b border-stone-200 py-3 text-[14.5px]">
                  <Link href={`/apartments/${a.id}#airbnb-reviews`} className="min-w-0 text-stone-800 hover:text-brand">
                    {a.name}
                  </Link>
                  <a
                    href={airbnbReviewsUrl(a.airbnbUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="whitespace-nowrap text-[13.5px] font-medium text-brand hover:text-brand-hover"
                  >
                    ★ {a.rating.toFixed(2).replace(/0$/, "")} · {airbnbReviews(a.id).length} ↗
                  </a>
                </li>
              ))}
            </ul>
            <AirbnbReviews reviews={airbnb} showApartment initial={6} />
          </section>
        </div>
      </Container>
    </main>
  );
}
