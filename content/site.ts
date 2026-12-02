/**
 * Every business detail for this lodge site lives here. To set the template up for a new client,
 * edit this file (and swap the photos in /public/images); nothing else needs to change.
 */
export const SITE = {
  // Identity
  name: "Ivyrose Luxury Apartments",
  // Shown in the header and footer. Usually the same as `name`.
  wordmark: "Ivyrose",
  // The full logo (mark, IVYROSE and LUXURY APARTMENTS), exactly as in the brand PDF, in the brand gold.
  // Rendered white over photos.
  logo: "/brand/logo.svg",
  // The house-key mark on its own, for very small spots.
  mark: "/brand/mark.svg",
  tagline: "Luxury apartments on Kololo Drive Hill — refined, private and minutes from the heart of Kampala.",

  // Home page hero: one short line, it's set very large.
  hero: {
    headline: "Live Beautifully On The Hill.",
  },

  // Location
  location: {
    area: "Kololo Drive Hill",
    // Optional; leave empty to show the area alone.
    city: "Kampala",
    country: "Uganda",
    // How long from the nearest centre, in plain words.
    travel: "Minutes from Kampala city centre",
  },

  // Contact. All phone numbers are tap-to-call; WhatsApp goes to `whatsapp` only.
  contact: {
    phones: ["+25600000000"],
    whatsapp: "+25600000000",
    email: "info@example.com",
    // Shown next to booking, checkout and payment steps.
    reservationsEmail: "info@example.com",
  },

  // The person guests deal with. Their photo is optional (leave it empty to show initials).
  host: {
    name: "Admin",
    firstName: "Admin",
    role: "Owner & host",
    email: "info@example.com",
    photo: "",
    quote:
      "We created Ivyrose for guests who expect more from a stay — elegant spaces, quiet comfort and genuine care from the moment you arrive on the hill.",
  },

  // House details shown on every apartment page under "Good to know".
  house: {
    checkIn: "From 2:00 pm",
    checkOut: "By 11:00 am",
    pets: "On request",
    smoking: "No",
    children: "Welcome",
    parties: "No",
    note: "Free cancellation up to 7 days before arrival. See our policies for the full terms.",
  },

  // Optional charges added to every booking. Leave at 0 to show just nights × nightly rate.
  pricing: {
    // Currency the site opens in ("USD" or "UGX"); nightly prices in src/lib/data.ts are in USD.
    currency: "USD" as "USD" | "UGX",
    // Shillings per dollar, used for the UGX prices.
    ugxRate: 3800,
    cleaningFee: 0,
    serviceFeePct: 0,
    taxPct: 0,
  },

  // Mobile money numbers guests pay into, and the registered name.
  payments: {
    momo: [
      { network: "MTN", number: "+25600000000", tel: "+25600000000" },
    ],
    momoName: "Admin",
    bank: { name: "To confirm", accountName: "Ivyrose Luxury Apartments", accountNumber: "To confirm", branch: "To confirm" },
  },

  // Social links (leave a value empty to hide it).
  socials: {
    instagram: "https://instagram.com/",
    tiktok: "https://tiktok.com/",
    facebook: "",
  },

  // Brand colours. `brand` is the main accent (buttons, links, highlights).
  theme: {
    // Deep ivy green from the logo.
    brand: "#142725",
    brandHover: "#1F3A37",
    brandTint: "#E4ECEA",
    brandSoft: "#B5C7C3",
    // Warm off-white with a touch of the logo's dusty rose (#C6B0AD).
    page: "#F7F3F1",
    // Second, sparing accent: eyebrows, stars, active underlines and small rules.
    accent: "#B38F4B",
  },

  // Search engines and link previews
  seo: {
    title: "Ivyrose Luxury Apartments · Kololo Drive Hill, Kampala",
    description:
      "Fully furnished luxury apartments on Kololo Drive Hill, Kampala, with self check-in, fast Wi-Fi and a host on call.",
    ogImage: "https://images.pexels.com/photos/6580396/pexels-photo-6580396.jpeg?auto=compress&cs=tinysrgb&w=1600",
  },
} as const;

/** "Area, City", or just the area when no city is set. */
export const SITE_PLACE = [SITE.location.area, SITE.location.city].filter(Boolean).join(", ");
