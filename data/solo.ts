import { photos } from "./images";
import type { SiteImage } from "./types";

export type SoloTrip = {
  slug: string;
  title: string;
  short: string;
  description: string;
  goodFor: string;
  /** Slugs from packages.ts that suit this style */
  packageSlugs: string[];
  plannerNeed: string;
  image: SiteImage;
};

export const soloTrips: SoloTrip[] = [
  {
    slug: "solo-travel-packages",
    title: "Solo Travel Packages",
    short: "Customised trips for individual travellers.",
    description:
      "A private plan built around one person: your pace, your interests and stays where solo guests feel comfortable. We share driver and hotel details in advance and stay reachable throughout.",
    goodFor: "First solo trips, and anyone who likes their own company",
    packageSlugs: ["golden-triangle-tour", "dharamshala-dalhousie-tour"],
    plannerNeed: "Tour Package",
    image: photos.soloLake,
  },
  {
    slug: "group-trips-for-solo-travellers",
    title: "Group Trips for Solo Travellers",
    short: "Join other solo travellers and explore together.",
    description:
      "Come alone, travel together. We match you with other solo travellers heading the same way, so you share the car, the costs and the stories. Ask us which dates are forming.",
    goodFor: "Meeting people and splitting costs",
    packageSlugs: ["rishikesh-rafting-camping", "manali-volvo-package"],
    plannerNeed: "Tour Package",
    image: photos.friends,
  },
  {
    slug: "backpacking-trips",
    title: "Backpacking Trips",
    short: "Budget-friendly adventure and exploration.",
    description:
      "Volvo buses, hostels and simple guesthouses, with enough structure to be easy and enough free time to wander. Spend less on the room and more on the experience.",
    goodFor: "Students and travellers on a budget",
    packageSlugs: ["manali-volvo-package", "dharamshala-dalhousie-tour"],
    plannerNeed: "Tour Package",
    image: photos.soloMeadow,
  },
  {
    slug: "weekend-solo-getaways",
    title: "Weekend Solo Getaways",
    short: "Short trips to mountains and popular destinations.",
    description:
      "Leave on Friday night and be back at your desk on Monday. Short hops from Delhi to Rishikesh, Mussoorie, Jaipur or Agra that don't need a leave request.",
    goodFor: "Working professionals in Delhi NCR",
    packageSlugs: ["rishikesh-rafting-camping", "same-day-agra-tour"],
    plannerNeed: "Tour Package",
    image: photos.soloHiker,
  },
  {
    slug: "adventure-trips",
    title: "Adventure Trips",
    short: "Trekking, paragliding, rafting and camping.",
    description:
      "Fly at Bir Billing, raft at Rishikesh, or walk up to a camp with a view. Activities run with experienced local operators, and single bookings are welcome.",
    goodFor: "Thrill seekers, beginners included",
    packageSlugs: ["bir-billing-paragliding", "rishikesh-rafting-camping"],
    plannerNeed: "Adventure Activity",
    image: photos.trekkers,
  },
];
