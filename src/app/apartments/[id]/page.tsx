import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { BookingCard } from "@/components/booking/booking-card";
import { AmenityIcon } from "@/components/site/amenity-icon";
import { PhotoButton } from "@/components/site/lightbox";
import { AirbnbReviews, GuestReviews } from "@/components/reviews/room-reviews";
import { airbnbReviews } from "@/lib/airbnb-reviews";
import { PhotoCarousel } from "@/components/site/photo-carousel";
import { BookDirectNote, Container, HostAvatar } from "@/components/site/ui";
import { APARTMENTS, CONFIG } from "@/lib/data";
import { SITE } from "@site";

export function generateStaticParams() {
  return APARTMENTS.map((a) => ({ id: a.id }));
}

export const dynamicParams = false;

export async function generateMetadata(props: PageProps<"/apartments/[id]">): Promise<Metadata> {
  const { id } = await props.params;
  const a = APARTMENTS.find((x) => x.id === id);
  if (!a) return {};
  return {
    title: a.name,
    description: `${a.name} in ${a.loc} — ${a.sleeps}, USD ${a.price}/night.`,
    openGraph: { images: [{ url: a.images[0] }] },
  };
}

function Heading({ children }: { children: React.ReactNode }) {
  return <h2 className="font-display mt-12 text-[clamp(26px,3vw,34px)] font-medium mportrait:text-center">{children}</h2>;
}

/** Two-column list of label / value rows with a hairline under each, like a spec sheet. */
function Rows({ rows }: { rows: [string, string][] }) {
  return (
    <dl className="mt-4 grid gap-x-10 sm:grid-cols-2">
      {rows.map(([k, v]) => (
        <div key={k} className="flex justify-between gap-4 border-b border-stone-200 py-3 text-[14.5px]">
          <dt className="text-stone-500">{k}</dt>
          <dd className="text-right text-stone-900">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

export default async function ApartmentPage(props: PageProps<"/apartments/[id]">) {
  const { id } = await props.params;
  const a = APARTMENTS.find((x) => x.id === id);
  if (!a) notFound();
  const h = SITE.house;

  return (
    <main>
      {/* Full-width photo with the apartment name; tap to open the album. */}
      <PhotoButton
        album={a.gallery}
        index={0}
        label={`View photos of ${a.name}`}
        className="relative isolate flex min-h-[80svh] w-full items-end justify-center overflow-hidden bg-stone-900"
      >
        <Image src={a.images[0]} alt="" fill priority sizes="100vw" className="-z-10 object-cover" />
        <span className="absolute inset-0 -z-10 bg-stone-900/35" />
        <span className="font-display mb-[clamp(32px,7vw,96px)] px-4 text-center text-[clamp(44px,8vw,110px)] font-medium leading-none text-stone-50">
          {a.name}
        </span>
      </PhotoButton>

      <Container className="pt-[clamp(32px,6vw,72px)] pb-[clamp(48px,8vw,96px)]">
        <div className="grid items-start gap-[clamp(32px,5vw,72px)] lg:grid-cols-[minmax(0,1.25fr)_minmax(340px,1fr)]">
          <div className="min-w-0">
            <div data-m-center>
              <div className="text-[15px]">
                <span className="text-[20px] font-semibold">USD {a.price}</span>
                <span className="text-stone-500"> / night</span>
              </div>
              <BookDirectNote className="mt-1" />
              <h1 className="font-display mt-1 text-[clamp(36px,4.6vw,56px)] font-medium leading-tight">{a.name}</h1>
              <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[14px] text-stone-600 mportrait:justify-center">
                <span className="text-brass" aria-hidden="true">
                  ★
                </span>
                <span>
                  <span className="font-semibold text-stone-900">{a.rating.toFixed(2).replace(/0$/, "")}</span> · {a.reviewCount}{" "}
                  <a href="#airbnb-reviews" className="hover:text-brand">
                    {a.reviewCount === 1 ? "review" : "reviews"} on Airbnb
                  </a>
                </span>
                {a.guestFavourite && (
                  <span className="rounded-full border border-brass/50 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[.12em] text-brass">
                    Guest Favourite
                  </span>
                )}
              </div>
              {a.desc.split("\n\n").map((para, i) => (
                <p key={i} className={`${i ? "mt-4" : "mt-5"} max-w-[62ch] text-[15.5px] leading-[1.75] text-stone-600`}>
                  {para}
                </p>
              ))}
            </div>
            <a
              href={a.airbnbUrl}
              target="_blank"
              rel="noopener"
              data-m-btn
              className="mt-7 flex h-12 w-fit items-center justify-center gap-2.5 border border-stone-900 px-6 text-[14.5px] font-medium text-stone-900 hover:bg-stone-900 hover:text-stone-50"
            >
              Book On Airbnb
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M7 17 17 7" />
                <path d="M8 7h9v9" />
              </svg>
            </a>

            <Heading>The Space</Heading>
            <Rows
              rows={[
                ["Guests", a.specs.guests.replace(/\D+/g, "")],
                ["Bedrooms", a.specs.bedrooms.replace(/\D+/g, "")],
                ["Beds", a.specs.beds],
                ["Bathrooms", a.specs.baths.replace(/[^\d.]+/g, "")],
              ]}
            />

            <Heading>Amenities</Heading>
            <ul className="mt-4 grid gap-x-10 sm:grid-cols-2">
              {a.amenities.map((x) => (
                <li key={x} className="flex items-center justify-between gap-4 border-b border-stone-200 py-3 text-[14.5px] text-stone-700">
                  {x}
                  <AmenityIcon label={x} className="flex-none text-brass" />
                </li>
              ))}
            </ul>

            <Heading>Good To Know</Heading>
            <Rows rows={a.rules} />
            {a.notes.length > 0 && (
              <ul className="mt-4 list-disc space-y-1.5 pl-5 text-[14px] leading-[1.6] text-stone-600">
                {a.notes.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            )}
            <p className="mt-4 text-[13.5px] leading-[1.6] text-stone-500 mportrait:text-center">
              {h.note}{" "}
              <Link href="/policies" className="font-medium text-brand hover:text-brand-hover">
                Read The Policies
              </Link>
            </p>

            <div id="reviews" className="scroll-mt-[92px]">
              <Heading>Guest Reviews</Heading>
              <GuestReviews apartmentId={a.id} />
            </div>

            <div id="airbnb-reviews" className="scroll-mt-[92px]">
              <Heading>As Reviewed On Airbnb</Heading>
              <AirbnbReviews reviews={airbnbReviews(a.id)} airbnbUrl={a.airbnbUrl} />
            </div>

            <Heading>Your Hosts</Heading>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              {[SITE.host, SITE.manager].map((p) => (
                <div key={p.name} className="flex items-center gap-[13px] mportrait:flex-col mportrait:text-center">
                  <HostAvatar person={p} size={54} />
                  <div>
                    <div className="text-[15px] font-semibold">{p.name}</div>
                    <div className="mt-[3px] text-[13.5px] text-stone-500">
                      {p.role}
                      {p === SITE.manager && " · replies on WhatsApp"}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <a href={`mailto:${CONFIG.founderEmail}`} className="mt-4 inline-block break-all text-[13.5px] font-medium text-brand hover:text-brand-hover mportrait:block mportrait:text-center">
              {CONFIG.founderEmail}
            </a>
          </div>

          <BookingCard apartmentId={a.id} />
        </div>
      </Container>

      <PhotoCarousel photos={a.gallery} />
    </main>
  );
}
