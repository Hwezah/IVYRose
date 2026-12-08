// Site content and booking configuration. Business details (name, contacts, location, host) come from
// content/site.ts; the copy below is written around them.
import { SITE, SITE_PLACE } from "@site";

export const CONFIG = {
  momo: SITE.payments.momo,
  momoName: SITE.payments.momoName,
  // WhatsApp goes to this number only.
  adminWhatsApp: SITE.contact.whatsapp.replace(/[^0-9]/g, ""),
  whatsappDisplay: SITE.contact.whatsapp,
  ugxRate: SITE.pricing.ugxRate,
  cleaningFee: SITE.pricing.cleaningFee,
  serviceFeePct: SITE.pricing.serviceFeePct,
  taxPct: SITE.pricing.taxPct,
  enableSplitPay: true,
  // Placeholder availability until bookings live in a database.
  showBlockedDates: true,
  phones: SITE.contact.phones,
  email: SITE.contact.email,
  // Booking questions: shown next to booking, checkout and payment steps.
  reservationsEmail: SITE.contact.reservationsEmail,
  // The host's address, shown where the site talks about them.
  founderEmail: SITE.host.email,
} as const;

// The eight Ivyrose apartments, all on Kololo Hill Drive. Copy, amenities, house rules, ratings and photos come
// from each apartment's Airbnb listing (linked as `airbnbUrl`). Nightly prices are set by bedroom count in
// `NIGHTLY_USD` below — lower than on Airbnb, as booking direct carries no app fee.
export type ApartmentId =
  | "gym-pool-residence"
  | "poolside-escape"
  | "acacia-walk"
  | "ivyrose-no-10"
  | "ivyrose-no-2"
  | "family-residence"
  | "balcony-view"
  | "acacia-suite";

export type Photo = { src: string; alt: string };
export type Sample = { quote: string; who: string };

export type Apartment = {
  id: ApartmentId;
  name: string;
  /** Bedroom count, used by the filter tabs on the home page. */
  kind: "1 Bedroom" | "2 Bedrooms" | "3 Bedrooms";
  /** One-line description for listing cards. */
  blurb: string;
  loc: string;
  price: number;
  sleeps: string;
  tag: string;
  /** Full description; paragraphs are separated by a blank line. */
  desc: string;
  amenities: string[];
  images: [string, string, string];
  /** Full album shown in the photo viewer (starts with `images`). */
  gallery: Photo[];
  specs: { guests: string; bedrooms: string; beds: string; baths: string };
  airbnbUrl: string;
  rating: number;
  reviewCount: number;
  guestFavourite?: boolean;
  /** "Good to know" rows on the apartment page. */
  rules: [string, string][];
  /** Extra house rules from the host, shown under the rows. */
  notes: string[];
  /** Guest reviews from Airbnb, shown until reviews left on this site come in. */
  reviews: Sample[];
};

/** Photos live in /public/images/apartments/<id>/NN.jpg. `[file number, label]`. */
function album(id: ApartmentId, name: string, photos: [string, string][]): Photo[] {
  return photos.map(([n, alt]) => ({ src: `/images/apartments/${id}/${n}.jpg`, alt: alt || name }));
}

/** Direct-booking rate per night, in USD, by bedroom count. */
const NIGHTLY_USD: Record<Apartment["kind"], number> = { "1 Bedroom": 55, "2 Bedrooms": 85, "3 Bedrooms": 100 };

function apartment(
  a: Omit<Apartment, "images" | "gallery" | "loc" | "tag" | "sleeps" | "price"> & { photos: [string, string][] },
): Apartment {
  const { photos, ...rest } = a;
  const gallery = album(a.id, a.name, photos);
  const price = NIGHTLY_USD[a.kind];
  return {
    ...rest,
    price,
    gallery,
    images: [gallery[0].src, gallery[1].src, gallery[2].src],
    loc: SITE_PLACE,
    tag: `USD ${price}/night`,
    sleeps: `Sleeps ${a.specs.guests.replace(/\D+/g, "")} · ${a.specs.bedrooms.toLowerCase()}`,
  };
}

const NO_LOUD_MUSIC = "Kindly keep noise low and avoid loud music after 8:00 pm, out of respect for neighbours and other residents.";
const BREAKFAST = "Stay 5+ nights and enjoy a complimentary breakfast for two at Ivory Restaurant on a day of your choice.";
const PICKUP = "Airport pickup is available for UGX 150,000.";

export const APARTMENTS: Apartment[] = [
  apartment({
    id: "poolside-escape",
    name: "The Poolside Escape",
    kind: "1 Bedroom",
    blurb: "A peaceful one-bedroom hideaway on Kololo Hill Drive — city views, a pool, a gym and a 5-minute walk to Acacia Mall.",
    desc: [
      "A peaceful luxury hideaway on Kololo Hill Drive. This cosy, elegant apartment is designed for rest and comfort, with high security and a calm, home-like feel, surrounded by embassies. It's just a 5-minute walk to Acacia Mall, yet quiet enough to truly unwind — and the 10th-floor rooftop gives you 360° views of Kampala.",
      "A quiet home with all the amenities, good internet and a working space, on the 6th floor with a 24-hour elevator. You have the whole apartment to yourself, and the gym and swimming pool are free to use during your stay. Cleaning is free throughout, and our manager is on site for any assistance.",
      `${BREAKFAST} ${PICKUP} Celebrating a special occasion? Let us know — we'd love to make it memorable.`,
    ].join("\n\n"),
    amenities: [
      "City Skyline View", "Bathtub", "Washer And Dryer (In Unit)", "43-Inch HDTV With Netflix", "Ethernet Connection",
      "Gym Equipment", "Pool Table", "Children’s Books And Toys", "High Chair", "Portable Fans", "Fast WiFi",
      "Dedicated Workspace", "Fully Equipped Kitchen", "Refrigerator", "Microwave", "Gas Stove", "Oven",
      "Private Balcony", "Outdoor Furniture", "Sun Loungers", "Free Secure Parking (2 Spaces)",
      "Swimming Pool, Open 24 Hours", "24-Hour Elevator", "Gym In The Building", "Self Check-In",
    ],
    specs: { guests: "3 Guests", bedrooms: "1 Bedroom", beds: "1 Queen Bed", baths: "1.5 Bathrooms" },
    airbnbUrl: "https://www.airbnb.com/rooms/26177497",
    rating: 4.82,
    reviewCount: 100,
    rules: [
      ["Check-In", "After 1:00 pm, self check-in"],
      ["Check-Out", "Before 11:00 am"],
      ["Guests", "Up to 3"],
      ["Pets", "Allowed, 1 maximum"],
      ["Smoking", "Allowed"],
    ],
    notes: [],
    reviews: [
      {
        quote:
          "Amazing, stand out place. Ms Happy and Geoffrey made sure my stay was amazing — the check-in was smooth, communication was great and they kept checking in to see all was okay. The views from the apartment are great also.",
        who: "Harry · October 2026",
      },
    ],
    photos: [
      ["01", "Living room"], ["02", "Queen bed with quality bedding"], ["03", "Wine glasses"], ["04", "Kitchenette"],
      ["05", "Full bathroom"], ["06", "Half bathroom"], ["07", "Workspace"], ["08", "Balcony"], ["09", "Washing machine"],
      ["10", "Pool table in the gym"], ["11", "Exterior"], ["12", "Front door"], ["13", "Living room"], ["14", "Full-length mirror"],
    ],
  }),
  apartment({
    id: "ivyrose-no-2",
    name: "Ivyrose No. 2",
    kind: "2 Bedrooms",
    blurb: "Wake up to Kampala views and a sparkling pool in this spacious, quiet two-bedroom home with orthopaedic mattresses.",
    desc: [
      "Wake up to stunning Kampala views and a sparkling pool in this spacious, quiet home. Fully equipped for a comfortable stay, it features orthopaedic mattresses for restful sleep. Just a 5-minute walk to Acacia Mall, enjoy shopping, dining and entertainment nearby. Perfect for business or leisure.",
      "Two self-contained bedrooms with an extra guest toilet, a fully equipped kitchen, a dining area and a sitting room with a city view from the balcony. Guests have the entire apartment, the gym, the swimming pool and two parking spaces at no extra cost.",
      PICKUP,
    ].join("\n\n"),
    amenities: [
      "Pool View", "City Skyline View", "Washer And Dryer (In Unit)", "50-Inch TV With Netflix", "Gym Equipment", "Pool Table",
      "Crib", "High Chair", "Children’s Books And Toys", "Air Conditioning", "Portable Fans", "Fast WiFi",
      "Dedicated Workspace", "Fully Equipped Kitchen", "Refrigerator", "Microwave", "Gas Stove", "Oven", "Private Balcony",
      "Outdoor Furniture", "Sun Loungers", "Free Secure Parking (2 Spaces)", "Swimming Pool", "24-Hour Elevator",
      "Gym In The Building", "Self Check-In",
    ],
    specs: { guests: "5 Guests", bedrooms: "2 Bedrooms", beds: "2 King Beds", baths: "2.5 Bathrooms" },
    airbnbUrl: "https://www.airbnb.com/rooms/992772718929728730",
    rating: 4.77,
    reviewCount: 101,
    rules: [
      ["Check-In", "After 2:00 pm, self check-in"],
      ["Check-Out", "Before 11:00 am"],
      ["Guests", "Up to 5"],
      ["Pets", "Allowed, 1 maximum"],
      ["Smoking", "Allowed"],
      ["Parties", "Not allowed"],
      ["Quiet Hours", "10:00 pm – 6:00 am"],
    ],
    notes: ["No very loud music after 10:00 pm.", "Please lock up at check-out."],
    reviews: [
      {
        quote:
          "Both G and Miss Happy were extremely communicative and easy to reach. I absolutely enjoyed my visit, primarily because of my Airbnb. Everyone who came complimented me on the room and how everything was set up.",
        who: "Airbnb Guest · October 2026",
      },
    ],
    photos: [
      ["01", "Living room"], ["02", "Bedroom"], ["03", "Living room"], ["04", "Full kitchen"], ["05", "Microwave"],
      ["06", "Dining table"], ["07", "Bedroom 2"], ["08", "Full bathroom 1"], ["09", "Full bathroom 2"], ["10", "Table setting"],
      ["11", "Office"], ["12", "Gym"], ["13", "Washing machine"], ["14", ""],
    ],
  }),
  apartment({
    id: "ivyrose-no-10",
    name: "Ivyrose No. 10",
    kind: "1 Bedroom",
    blurb: "A stylish one-bedroom with a rich teal sofa, a pool and an on-site gym — your private retreat in the heart of Kololo.",
    desc: [
      "Wake up in the heart of Kololo at Ivyrose No. 10, where your Kampala stay feels like a private retreat. Start your morning with a coffee in the elegant living space, take a refreshing swim, or fit in a workout at the gym. Step outside into the secure, peaceful surroundings of Kololo, surrounded by embassies and close to Kampala's restaurants, shopping and attractions.",
      "From the moment you step inside, a warm, thoughtfully designed living space welcomes you. The rich teal sofa is a beautiful focal point, with elegant cushions, carefully selected artwork and soft curtains giving the room a calm, sophisticated feel. The bedroom is a peaceful retreat, with a beautifully finished wooden bed and crisp white bedding.",
      "When you're ready to unwind, enjoy the complex's swimming pool, or keep up your routine at the on-site gym. Come home to comfort, wake up in a secure and prestigious neighbourhood, and return to a space that feels warm, elegant and inviting.",
    ].join("\n\n"),
    amenities: [
      "Washing Machine", "Safe", "Smart TV", "Gym Equipment", "Pool Table", "Children’s Books And Toys", "Air Conditioning",
      "Smoke Alarm", "Fast WiFi", "Dedicated Workspace", "Fully Equipped Kitchen", "Refrigerator", "Microwave", "Stove", "Oven",
      "Private Balcony", "Outdoor Furniture", "Free Secure Parking", "Swimming Pool", "24-Hour Elevator", "Gym In The Building",
    ],
    specs: { guests: "4 Guests", bedrooms: "1 Bedroom", beds: "1 Queen Bed", baths: "1 Bathroom" },
    airbnbUrl: "https://www.airbnb.com/rooms/1787613919855163896",
    rating: 5,
    reviewCount: 3,
    rules: [
      ["Check-In", "After 2:00 pm"],
      ["Check-Out", "Before 11:00 am"],
      ["Guests", "Up to 4"],
    ],
    notes: [],
    reviews: [
      {
        quote:
          "Amazing hospitality, great location — close to restaurants and Acacia Mall while being in a serene environment, smooth check-in, and a very friendly, communicative host. Ms Happy was great and Geoffrey was very supportive.",
        who: "Harry · November 2026",
      },
    ],
    photos: [["01", "Living room"], ["02", "Living and dining area"], ["03", "Bedroom"], ["04", "Swimming pool"], ["05", ""]],
  }),
  apartment({
    id: "balcony-view",
    name: "The Balcony View Apartment",
    kind: "2 Bedrooms",
    blurb: "A Guest Favourite: two self-contained bedrooms, a private balcony with sweeping views and a 10th-floor rooftop.",
    guestFavourite: true,
    desc: [
      "Stay in the heart of Kololo Hill Drive, just 5 minutes from Acacia Mall, restaurants and cafés. Enjoy a beautiful balcony view and a stunning 10th-floor rooftop with 360° views of Kampala, in a high-security area surrounded by embassies. Fast Wi-Fi, games and full guest support are included.",
      "A spacious, stylish two-bedroom apartment designed for comfort — perfect for families, groups or business travellers. Both bedrooms are self-contained. The master bedroom has air conditioning and a king-size bed, and the second bedroom a cosy queen-size bed. Cook in the fully equipped modern kitchen, unwind on the private balcony, and enjoy the convenience of an extra guest toilet.",
      `Guests have the gym, the swimming pool and the 10th-floor rooftop. ${BREAKFAST} ${PICKUP}`,
    ].join("\n\n"),
    amenities: [
      "Washing Machine", "Smart TV", "Gym Equipment", "Board Games", "Air Conditioning", "Portable Fans", "Fast WiFi",
      "Dedicated Workspace", "Fully Equipped Kitchen", "Refrigerator", "Microwave", "Gas Stove", "Oven", "Private Balcony",
      "Outdoor Furniture", "Rooftop Access", "Free Secure Parking", "Swimming Pool", "24-Hour Elevator", "Gym In The Building",
      "Self Check-In",
    ],
    specs: { guests: "4 Guests", bedrooms: "2 Bedrooms", beds: "1 King, 1 Queen Bed", baths: "2.5 Bathrooms" },
    airbnbUrl: "https://www.airbnb.com/rooms/1680437085435566640",
    rating: 4.9,
    reviewCount: 10,
    rules: [
      ["Check-In", "After 2:00 pm, self check-in"],
      ["Check-Out", "Before 11:00 am"],
      ["Guests", "Up to 4"],
      ["Pets", "Allowed, 1 maximum"],
      ["Parties", "Not allowed"],
    ],
    notes: [NO_LOUD_MUSIC],
    reviews: [
      {
        quote:
          "Such a beautiful Airbnb where my family and I stayed for 2 weeks and had an amazing time! We especially loved the pool, gym and the location. The host Happy was amazing and helped us with everything we needed — would 100% recommend!",
        who: "Caitlin · September 2026",
      },
      {
        quote:
          "This was one of the best Airbnb experiences I have had yet! Happy and her team were incredibly helpful, helped us with everything we needed and always went above and beyond.",
        who: "Airbnb Guest · September 2026",
      },
    ],
    photos: [["01", "Living room"], ["02", "Master bedroom"], ["04", "Bedroom"], ["05", ""]],
  }),
  apartment({
    id: "acacia-walk",
    name: "The Acacia Walk Apartment",
    kind: "2 Bedrooms",
    blurb: "A stylish two-bedroom five minutes' walk from Acacia Mall, with a king-size master, city views and a balcony.",
    desc: [
      "Enjoy a stylish two-bedroom apartment in Kololo with breathtaking city views and excellent security. The master bedroom has a king-size bed with charging ports, and the second bedroom a queen-size bed. Fast Wi-Fi, a fully equipped kitchen, a living area, a balcony and a guest toilet — perfect for business travellers, couples, families and long stays.",
      "Relax on the balcony, cook in the fully equipped kitchen and enjoy the convenience of an extra visitor's toilet. Every detail is designed for comfort, privacy and a memorable stay, hosted by a dedicated Superhost committed to giving you a five-star experience.",
      BREAKFAST,
    ].join("\n\n"),
    amenities: [
      "Washing Machine", "Safe", "Smart TV", "Children’s Books And Toys", "Board Games", "Air Conditioning", "Fast WiFi",
      "Dedicated Workspace", "Fully Equipped Kitchen", "Refrigerator", "Microwave", "Stove", "Oven", "Private Balcony",
      "Outdoor Furniture", "Free Secure Parking", "Swimming Pool", "24-Hour Elevator", "Gym In The Building", "Self Check-In",
    ],
    specs: { guests: "4 Guests", bedrooms: "2 Bedrooms", beds: "2 Beds", baths: "2.5 Bathrooms" },
    airbnbUrl: "https://www.airbnb.com/rooms/1460934628372876210",
    rating: 4.75,
    reviewCount: 20,
    rules: [
      ["Check-In", "After 2:00 pm, self check-in"],
      ["Check-Out", "Before 11:00 am"],
      ["Guests", "Up to 4"],
      ["Pets", "Allowed, 1 maximum"],
      ["Parties", "Not allowed"],
      ["Quiet Hours", "9:00 pm – 7:00 am"],
    ],
    notes: [NO_LOUD_MUSIC],
    reviews: [],
    photos: [["01", "Master bedroom"], ["02", "King-size bed"], ["03", "Bedroom 2"], ["04", "Living room"], ["05", ""], ["06", ""], ["07", ""]],
  }),
  apartment({
    id: "family-residence",
    name: "The Family Residence",
    kind: "3 Bedrooms",
    blurb: "Our largest home: three bedrooms on the second floor, a pool, views over Kampala and secure parking for four cars.",
    desc: [
      "A spacious, family-friendly three-bedroom apartment on the 2nd floor. With two bathrooms and three toilets, everyone has space and privacy. Modern amenities and a welcoming feel make it perfect for an unforgettable family getaway.",
      "Kololo puts Acacia Mall and Kampala's restaurants within easy reach by foot or a short Uber ride. Enjoy the shared pool, the private balcony with outdoor seating, and free secure parking for up to four cars. Building staff are available 24 hours a day to let you in.",
    ].join("\n\n"),
    amenities: [
      "Washing Machine", "Safe", "Smart TV", "Gym Equipment", "Children’s Books And Toys", "Air Conditioning", "Smoke Alarm",
      "Fast WiFi", "Dedicated Workspace", "Fully Equipped Kitchen", "Refrigerator", "Microwave", "Stove", "Oven",
      "Private Balcony", "Outdoor Furniture", "Free Secure Parking (4 Spaces)", "Swimming Pool", "24-Hour Elevator",
      "Gym In The Building", "24-Hour Building Staff",
    ],
    specs: { guests: "6 Guests", bedrooms: "3 Bedrooms", beds: "3 Queen Beds", baths: "2.5 Bathrooms" },
    airbnbUrl: "https://www.airbnb.com/rooms/1460934724542351607",
    rating: 4.92,
    reviewCount: 12,
    rules: [
      ["Check-In", "After 1:00 pm, with building staff"],
      ["Check-Out", "Before 11:00 am"],
      ["Guests", "Up to 6"],
      ["Pets", "Allowed, 1 maximum"],
      ["Smoking", "Allowed"],
      ["Parties", "Not allowed"],
    ],
    notes: [NO_LOUD_MUSIC],
    reviews: [
      {
        quote:
          "5 stars all around! This is a great place to stay with your friends and family. Safe area, beautiful scenery and views. Very cosy home away from home, and Ms. Happy was very responsive. Will definitely stay again!",
        who: "Fatuma · April 2026",
      },
      {
        quote: "The place is perfect and safe, with a fantastic view of Kampala. The staff have been helpful. I'll definitely come back next time.",
        who: "Martina · September 2026",
      },
      { quote: "Kololo is one of the best districts in Kampala. A nice, big and safe flat in the heart of Kololo.", who: "Oskars · August 2026" },
    ],
    photos: [
      ["01", "Living room"], ["02", "Second bedroom, self-contained"], ["03", "Bedroom 3"], ["04", "Living room"], ["05", "Full kitchen"],
      ["06", "Dining area"], ["07", "Full bathroom 1"], ["08", "Full bathroom 2"], ["09", "Half bathroom"], ["10", ""],
      ["11", "Dining table"], ["12", "Bedroom 1"], ["13", "Bedroom 2"], ["14", ""],
    ],
  }),
  apartment({
    id: "gym-pool-residence",
    name: "The Gym & Pool Residence",
    kind: "2 Bedrooms",
    blurb: "Two self-contained bedrooms on the third floor, a private balcony, and the building's pool and gym on your doorstep.",
    desc: [
      "A well-appointed home on Kololo Hill Drive, just five minutes from Acacia Mall for shopping and dining. The building has a swimming pool and a fitness centre, and a stunning 360-degree view from the rooftop.",
      "In a desirable, secure part of Kololo Hill, the apartment is cosy and peaceful — an ideal retreat for you and a loved one. It's on the third floor: two bedrooms, each self-contained, with an extra toilet for visitors. Guests have full access to the parking, the gym and the swimming pool.",
    ].join("\n\n"),
    amenities: [
      "Washing Machine", "Smart TV", "Gym Equipment", "Pool Table", "Children’s Books And Toys", "Fast WiFi",
      "Dedicated Workspace", "Fully Equipped Kitchen", "Refrigerator", "Microwave", "Stove", "Oven", "Private Balcony",
      "Outdoor Furniture", "Free Secure Parking", "Swimming Pool", "24-Hour Elevator", "Gym In The Building", "Self Check-In",
    ],
    specs: { guests: "5 Guests", bedrooms: "2 Bedrooms", beds: "2 Beds", baths: "2 Bathrooms" },
    airbnbUrl: "https://www.airbnb.com/rooms/1200073051671297092",
    rating: 4.67,
    reviewCount: 15,
    rules: [
      ["Check-In", "After 1:00 pm, self check-in"],
      ["Check-Out", "Before 11:00 am"],
      ["Guests", "Up to 5"],
      ["Pets", "Allowed, 1 maximum"],
    ],
    notes: [],
    reviews: [
      {
        quote:
          "If I travel to Uganda again and need to rent an Airbnb, it would definitely be Ms. Happy's. Even if there are cheaper houses around, I prefer Ms. Happy — understanding communication, and a solution whenever you have a problem.",
        who: "Seyfi · August 2026",
      },
    ],
    photos: [
      ["01", "Living room"], ["02", "Living room"], ["03", "Dining area"], ["04", "Bedroom 1"], ["05", "Full bathroom 1"],
      ["06", "Full bathroom 2"], ["08", "Bedroom 2"], ["09", ""], ["10", ""], ["11", ""], ["12", ""], ["13", "Living room"], ["14", "Living room"],
    ],
  }),
  apartment({
    id: "acacia-suite",
    name: "The Acacia Suite",
    kind: "1 Bedroom",
    blurb: "A bright one-bedroom near Acacia Mall with air conditioning, a pool and a private balcony to unwind on.",
    desc: [
      "A comfortable one-bedroom apartment near Acacia Mall, with air conditioning, a fully equipped kitchen and a private balcony. Cool off in the pool, then unwind on your balcony.",
      "You're in the middle of Kampala's rhythm — busy streets, boda-bodas, Rolex stalls and Afrobeats nightlife — yet back in a calm, secure building at the end of the day.",
    ].join("\n\n"),
    amenities: [
      "Washing Machine", "Safe", "Smart TV", "Board Games", "Air Conditioning", "Smoke Alarm", "Fast WiFi", "Dedicated Workspace",
      "Fully Equipped Kitchen", "Refrigerator", "Microwave", "Gas Stove", "Oven", "Private Balcony", "Outdoor Furniture",
      "Free Secure Parking", "Swimming Pool", "24-Hour Elevator", "Gym In The Building",
    ],
    specs: { guests: "3 Guests", bedrooms: "1 Bedroom", beds: "1 Bed", baths: "1 Bathroom" },
    airbnbUrl: "https://www.airbnb.com/rooms/1703647393019962879",
    rating: 4.33,
    reviewCount: 6,
    rules: [
      ["Check-In", "After 12:00 pm"],
      ["Check-Out", "Before 11:00 am"],
      ["Guests", "Up to 3"],
      ["Pets", "Not allowed"],
      ["Smoking", "Not allowed"],
      ["Parties", "Not allowed"],
    ],
    notes: [],
    reviews: [],
    photos: [
      ["01", "Living room"], ["02", "Kitchenette"], ["03", "Dining area"], ["04", "Dining area"], ["05", "Bedroom"],
      ["06", "Full bathroom"], ["07", "Laundry area"], ["08", "Exterior"], ["10", ""], ["11", "Living room"], ["12", ""], ["14", ""],
    ],
  }),
];

/** Photo tour played by the home "Take a tour" block until the video is ready: a few rooms from each apartment. */
export const TOUR_SLIDES: Photo[] = APARTMENTS.flatMap((a) =>
  a.gallery.slice(0, 3).map((p) => ({ src: p.src, alt: `${a.name} · ${p.alt}` })),
);

export function getApartment(id: string | null | undefined): Apartment {
  return APARTMENTS.find((a) => a.id === id) ?? APARTMENTS[0];
}

/** Album behind the home page photo collage. */
export const HOME_PHOTOS: Photo[] = [
  { src: "/images/apartments/ivyrose-no-10/04.jpg", alt: "Rooftop swimming pool over Kampala" },
  ...APARTMENTS.map((a) => ({ src: a.gallery[0].src, alt: `${a.name} · ${a.gallery[0].alt}` })),
];

/** Home page tour video. Drop the file at public/videos/ivyrose-tour.mp4. */
export const TOUR_VIDEO = {
  src: "/videos/ivyrose-tour.mp4",
  poster: "/images/apartments/ivyrose-no-10/04.jpg",
  title: `A Walk Through ${SITE.wordmark}`,
};

export const FILTERS = ["All Apartments", "1 Bedroom", "2 Bedrooms", "3 Bedrooms"] as const;

export const ICONS = {
  area: ["M3.8 3.8h16.4v16.4H3.8z", "m9.6 14.4 4.8-4.8", "M9.6 11.6v2.8h2.8", "M14.4 12.4V9.6h-2.8"],
  guests: [
    "M9.4 11.2a3.3 3.3 0 1 0 0-6.6 3.3 3.3 0 0 0 0 6.6",
    "M2.9 19.6a6.5 6.5 0 0 1 13 0",
    "M15.8 5.2a3.1 3.1 0 0 1 0 5.9",
    "M17.3 13.6a5.7 5.7 0 0 1 3.8 6",
  ],
  bed: ["M3 18.4v-6.6h18v6.6", "M3 18.4v2.2", "M21 18.4v2.2", "M6 11.8V8.2h12v3.6", "M8.6 11.8v-1.6h6.8v1.6"],
  bath: [
    "M2.8 12.6h18.4",
    "M4.6 12.6v3.4a3.2 3.2 0 0 0 3.2 3.2h8.4a3.2 3.2 0 0 0 3.2-3.2v-3.4",
    "M6.8 12.6V5.9a1.9 1.9 0 0 1 3.8 0",
    "m7.4 19.4-1.2 2.2",
    "m16.6 19.4 1.2 2.2",
  ],
  wifi: ["M2.9 9.1a13 13 0 0 1 18.2 0", "M6.1 12.5a8.4 8.4 0 0 1 11.8 0", "M9.3 15.9a4 4 0 0 1 5.4 0", "M12 19.3h.02"],
  ac: ["M3.2 6.2h17.6v6.2H3.2z", "M6 15v3.2", "M10 15v3.2", "M14 15v3.2", "M18 15v3.2"],
  parking: [
    "M4.2 16.6h15.6",
    "M6 16.6v2.2",
    "M18 16.6v2.2",
    "M4.6 16.6v-3.2l1.9-4.2h11l1.9 4.2v3.2",
    "M7.4 13.6h.02",
    "M16.6 13.6h.02",
  ],
  solar: [
    "M12 7.6a4.4 4.4 0 1 0 0 8.8 4.4 4.4 0 0 0 0-8.8",
    "M12 2.6v2.2",
    "M12 19.2v2.2",
    "M2.6 12h2.2",
    "M19.2 12h2.2",
    "m5.5 5.5 1.6 1.6",
    "m16.9 16.9 1.6 1.6",
    "m18.5 5.5-1.6 1.6",
    "m7.1 16.9-1.6 1.6",
  ],
  security: ["M12 2.9 4.6 6v6.1c0 4.4 3.1 7.5 7.4 9 4.3-1.5 7.4-4.6 7.4-9V6z", "m8.9 12 2.2 2.2 4-4.4"],
} as const;

export type IconName = keyof typeof ICONS;
export type Spec = { label: string; icon: IconName };

/** Spec row on the detail page. */
export function fullSpecs(a: Apartment): Spec[] {
  return [
    { label: a.specs.guests, icon: "guests" },
    { label: a.specs.bedrooms, icon: "bed" },
    { label: a.specs.baths, icon: "bath" },
  ];
}

export type ServiceCategory = "Services" | "Neighbourhood";
export type Service = {
  cat: ServiceCategory;
  title: string;
  meta: string;
  body: string;
  /** Label for things without a fee, e.g. "Nearby". */
  price: string;
  /** Fee for the whole stay in USD (prices are stored in USD), added to the total when the guest picks it. */
  amount?: number;
  image: string;
};

/** "USD 8 per stay" for a paid extra, or the plain label (e.g. "Nearby"). */
export function servicePrice(s: Service, money: (usd: number) => string) {
  return s.amount ? `${money(s.amount)} per stay` : s.price;
}

/** Fee for each extra service, in Ugandan shillings. */
const EXTRA_FEE_UGX = 20000;
const extraFee = EXTRA_FEE_UGX / SITE.pricing.ugxRate;

export const SERVICES: Service[] = [
  {
    cat: "Services",
    title: "Laundry Services",
    meta: "Washed, Dried And Folded",
    body: "Keep your wardrobe fresh without the hassle during your stay. Washed, dried and folded for you.",
    price: "",
    amount: extraFee,
    image: "https://images.pexels.com/photos/6492065/pexels-photo-6492065.jpeg?auto=compress&cs=tinysrgb&w=1600",
  },
  {
    cat: "Services",
    title: "Airport Pickup",
    meta: "Entebbe Airport · On Request",
    body: "Arrive without the hassle: we'll meet you at Entebbe International Airport and drive you straight to Kololo.",
    price: "",
    amount: 150000 / SITE.pricing.ugxRate,
    image: "/images/apartments/poolside-escape/11.jpg",
  },
  {
    cat: "Services",
    title: "Car Wash Service",
    meta: "Wash And Dry",
    body: `Keep your vehicle spotless while you relax at ${SITE.wordmark}.`,
    price: "",
    amount: extraFee,
    image: "https://images.pexels.com/photos/4870724/pexels-photo-4870724.jpeg?auto=compress&cs=tinysrgb&w=1600",
  },
  {
    cat: "Neighbourhood",
    title: "Supermarket",
    meta: "Shopping · Short Drive",
    body: "Well-stocked supermarkets are a short drive away for essentials, snacks or fresh ingredients.",
    price: "Nearby",
    image: "/images/svc-supermarket.jpg",
  },
  {
    cat: "Neighbourhood",
    title: "Easy Access",
    meta: "Location · Central Kampala",
    body: `Kololo is one of Kampala's best-connected neighbourhoods, with the city centre, embassies and business districts just minutes away.`,
    price: "Nearby",
    image: "/images/svc-access.jpg",
  },
  {
    cat: "Neighbourhood",
    title: "Hangouts",
    meta: "Proximity · Cafés & Restaurants",
    body: "Some of Kampala's best restaurants, cafés and lounges are close by, from quiet brunch spots to lively evenings out.",
    price: "Nearby",
    image: "/images/svc-hangouts.jpg",
  },
];

export const SERVICE_FILTERS = ["Everything", "Services", "Neighbourhood"] as const;

export const NAV_ITEMS = [
  { label: "Rooms", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Trips", href: "/trips" },
  { label: "Contact", href: "/contact" },
  { label: "Policies", href: "/policies" },
] as const;

export const PERKS = [
  { mark: "01", title: "Pool, Gym & Rooftop", body: "A swimming pool, an in-building gym and a 10th-floor rooftop with 360° views of Kampala." },
  { mark: "02", title: "Breakfast On Us", body: "Stay 5+ nights and enjoy a complimentary breakfast for two at Ivory Restaurant." },
  { mark: "03", title: "Secure & Central", body: "A gated building among Kololo's embassies, a 5-minute walk from Acacia Mall." },
  { mark: "04", title: "Host On Call", body: "Ms Happy, Geoffrey and the team reply within the hour, every day of your stay." },
];

// A guest review from Airbnb, shown large on the home page.
export const REVIEWS = [
  {
    quote: "Incredible Airbnb — great facilities, great views, a great pool and an even more amazing host team!",
    who: "Caitlin · The Balcony View Apartment",
  },
];

export const FAQS = [
  {
    q: "What's The Cancellation Policy?",
    a: "Free cancellation up to 7 days before arrival. Within 7 days a 50% charge applies; within 3 days, or a no-show, the full booking is charged. Group bookings of three rooms or more need 30 days' notice, and promotional rates are final.",
  },
  {
    q: "How Do Refunds Work?",
    a: "7+ days before arrival: full refund. 3–7 days: 50% refund. Within 3 days or no-show: non-refundable. Refunds go back to the original payment method within 7–14 business days.",
  },
  {
    q: "Can I Change My Dates Or Leave Early?",
    a: "Date changes are welcome, subject to availability — changes within 7 days of arrival count as a cancellation and rebooking. Early departures are charged the full original reservation.",
  },
  {
    q: "What Are The House Rules?",
    a: "Ivyrose is a calm, private residence: no parties or loud gatherings, please respect other guests and the neighbourhood, and observe check-in/check-out times and any pet or smoking rules.",
  },
];

export const STATS = [
  { n: String(APARTMENTS.length), label: "Apartments In Kololo" },
  { n: "4.8", label: "Host Rating On Airbnb" },
  { n: "260+", label: "Guest Reviews" },
  { n: "1 hr", label: "Typical Reply Time" },
];

export const TIMELINE = [
  {
    year: "Where",
    title: "Kololo Drive Hill",
    body: "Set on one of Kampala's most prestigious hills — leafy, quiet and secure, yet minutes from the city centre.",
  },
  {
    year: "Who",
    title: "Who We Welcome",
    body: "Business travellers, diplomats, couples and families visiting Kampala who want a private, beautifully kept home rather than a hotel room.",
  },
  { year: "Why", title: "Luxury, Made Personal", body: "Hotel-grade comfort with the space, privacy and care of a home — and a host who is always one message away." },
  {
    year: "Décor",
    title: "Ivy, Rose And Gold",
    body: "Deep greens, soft blush tones and warm gold accents, chosen to feel elegant, calm and welcoming.",
  },
];

export const CONTACT_CARDS: { label: string; value: string; note: string; email?: string; phones?: boolean }[] = [
  {
    label: "Direct Reservations",
    value: SITE.contact.phones.join(" · "),
    phones: true,
    note: `Call to book, WhatsApp ${SITE.contact.whatsapp}, or email us.`,
    email: CONFIG.reservationsEmail,
  },
  { label: "Email", value: CONFIG.email, note: "For general enquiries and longer stays.", email: CONFIG.email },
  { label: "Address", value: SITE_PLACE, note: `${SITE.name}, ${SITE.location.country}.` },
  {
    label: "Approximate Travel Time",
    value: SITE.location.travel,
    note: "In the heart of the city, high enough to switch off.",
  },
];

export const BANK_ROWS = [
  { label: "Bank", value: SITE.payments.bank.name },
  { label: "Account Name", value: SITE.payments.bank.accountName },
  { label: "Account Number", value: SITE.payments.bank.accountNumber },
  { label: "Branch / SWIFT", value: SITE.payments.bank.branch },
];

export type PayMethod = "Mobile Money" | "Bank Transfer" | "Card" | "Apple Pay" | "PayPal";

export const PAY_METHODS: { label: PayMethod; note: string; tag?: string; off?: boolean }[] = [
  { label: "Mobile Money", note: `${SITE.payments.momo.map((m) => `${m.network} ${m.number}`).join(" or ")} — ${SITE.payments.momoName}`, tag: "Recommended" },
  { label: "Bank Transfer", note: "Direct bank transfer — details below" },
  { label: "Card", note: "DPO Pay (Visa & Mastercard) — coming soon", off: true },
  { label: "Apple Pay", note: "Coming soon", off: true },
  { label: "PayPal", note: "Coming soon", off: true },
];
