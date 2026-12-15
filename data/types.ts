export type SiteImage = { src: string; alt: string };

export type TravelStyle = "solo" | "couple" | "family" | "friends";

export type Theme =
  | "Delhi Local"
  | "Honeymoon"
  | "Adventure"
  | "Family"
  | "Group"
  | "Heritage"
  | "Pilgrimage"
  | "Nature";

export type Faq = { question: string; answer: string };

export type ItineraryDay = { day: number; title: string; desc: string };

export type VehicleOption = { name: string; examples: string; seats: string; price: number | null };

export type TourPackage = {
  slug: string;
  title: string;
  /** One or two sentences for cards and search results */
  summary: string;
  /** Display name of the main region */
  destination: string;
  /** Slugs from destinations.ts. The package is listed on each of these pages */
  destinationSlugs: string[];
  cities: string[];
  /** Short label on the card badge, for example "8-10 hrs" or "4N / 5D" */
  duration: string;
  durationDays: number;
  theme: Theme[];
  travelType: TravelStyle[];
  /** Number in rupees, or null to show "Get Custom Quote" */
  price: number | null;
  priceUnit: "per person" | "per car";
  /** Car choices with their own rates, shown on day tour pages */
  vehicleOptions?: VehicleOption[];
  rating: number;
  badge: "Most Popular" | "Best Seller" | null;
  images: SiteImage[];
  vehicle: string;
  hotelCategory: string;
  bestFor: string;
  highlights: string[];
  itinerary: ItineraryDay[];
  inclusions: string[];
  exclusions: string[];
  faqs: Faq[];
};

/** The slice of a package that cards and filters need, kept small for the browser */
export type PackageSummary = Pick<
  TourPackage,
  | "slug" | "title" | "summary" | "destination" | "destinationSlugs" | "cities" | "duration"
  | "durationDays" | "theme" | "travelType" | "price" | "priceUnit" | "rating" | "badge"
> & { image: SiteImage };

export type Destination = {
  slug: string;
  name: string;
  /** Matching choice in the trip planner */
  plannerLabel: string;
  tagline: string;
  intro: string;
  /** Approximate road distance from Delhi in km. 0 for Delhi itself */
  distanceKm: number;
  travelTime: string;
  bestTime: string;
  idealFor: string;
  attractions: { name: string; desc: string }[];
  image: SiteImage;
};

export type ServiceIconName =
  | "car" | "pin" | "hotel" | "plane" | "camera" | "paraglider" | "group" | "heart" | "calendar"
  | "sunrise" | "route";

export type Service = {
  slug: string;
  title: string;
  icon: ServiceIconName;
  short: string;
  description: string;
  points: string[];
  /** Choice pre-selected in step 3 of the planner */
  plannerNeed: string;
  travelStyle?: TravelStyle;
  image: SiteImage;
};
