import { photos } from "./images";
import type { Service } from "./types";

export const services: Service[] = [
  {
    slug: "car-rental",
    title: "Car Rental",
    icon: "car",
    short: "AC sedans, SUVs and tempo travellers with a driver.",
    description:
      "Book a clean, air-conditioned car with an experienced driver for a few hours, a full day or a long road trip. Tell us how many people and how much luggage, and we'll suggest the right size.",
    points: ["Sedan, SUV, Innova Crysta and Tempo Traveller", "Local, outstation and one-way trips", "Tolls, parking and driver allowance explained before you book"],
    plannerNeed: "Car/Taxi Only",
    image: photos.sedan,
  },
  {
    slug: "customised-tour-packages",
    title: "Customised Tour Packages",
    icon: "pin",
    short: "Your dates, your pace, your budget.",
    description:
      "No two travellers want the same trip. Share your dates, interests and budget, and we'll build a day-by-day plan you can change until it feels right.",
    points: ["A personal itinerary on WhatsApp", "Swap hotels, sights or cars freely", "One contact person from planning to return"],
    plannerNeed: "Tour Package",
    image: photos.map,
  },
  {
    slug: "hotel-resort-bookings",
    title: "Hotel & Resort Bookings",
    icon: "hotel",
    short: "Budget stays to luxury resorts, picked for you.",
    description:
      "We shortlist stays by location, cleanliness and guest feedback so you don't have to read a hundred reviews. Choose budget, 3-star, 4-star or luxury.",
    points: ["Options for every budget", "Family rooms and couple-friendly stays", "Meal plans arranged on request"],
    plannerNeed: "Hotel Booking",
    image: photos.resort,
  },
  {
    slug: "airport-transfers",
    title: "Airport Transfers",
    icon: "plane",
    short: "On-time pickups and drops, day or night.",
    description:
      "Landing late or leaving early? Your driver tracks the flight, meets you at arrivals and helps with the bags. We cover Delhi airport and hotels across NCR.",
    points: ["Available 24/7", "Driver details shared before pickup", "Delhi, Noida, Gurugram, Ghaziabad and Faridabad"],
    plannerNeed: "Airport Transfer",
    image: photos.plane,
  },
  {
    slug: "local-sightseeing",
    title: "Local Sightseeing",
    icon: "camera",
    short: "Half-day and full-day tours of Delhi and nearby.",
    description:
      "See the highlights without worrying about traffic, parking or the order to do things in. Choose a ready-made route or give us your own list of stops.",
    points: ["Half day (4-5 hrs) or full day (8-10 hrs)", "Licensed guide available on request", "Same-day Agra and Mathura-Vrindavan trips"],
    plannerNeed: "Tour Package",
    image: photos.humayun,
  },
  {
    slug: "adventure-activities",
    title: "Adventure Activities",
    icon: "paraglider",
    short: "Paragliding, rafting, camping and treks.",
    description:
      "Tandem flights at Bir Billing, rapids at Rishikesh and camps under the stars. We book with established local operators and tell you honestly when the season isn't right.",
    points: ["Tandem flights with experienced pilots", "Safety gear and briefing included", "Beginner-friendly options"],
    plannerNeed: "Adventure Activity",
    image: photos.rafting,
  },
  {
    slug: "group-tours",
    title: "Group Tours",
    icon: "group",
    short: "Friends, offices, schools and big families.",
    description:
      "Moving twenty people is a different job from moving two. We handle the vehicles, rooming lists, meals and timings, so the organiser gets a holiday too.",
    points: ["Tempo travellers and buses", "Group rates on stays", "A trip coordinator on request"],
    plannerNeed: "Tour Package",
    travelStyle: "friends",
    image: photos.friendsHug,
  },
  {
    slug: "honeymoon-packages",
    title: "Honeymoon Packages",
    icon: "heart",
    short: "Quiet stays, private cars and small surprises.",
    description:
      "Private transfers, rooms with a view and an unhurried plan. Tell us what matters to you both and we'll arrange the details, from candlelight dinners to a shikara at sunset.",
    points: ["Kashmir, Himachal and Rajasthan", "Private car throughout", "Room decoration and special dinners on request"],
    plannerNeed: "Tour Package",
    travelStyle: "couple",
    image: photos.couple,
  },
  {
    slug: "multi-day-holiday-packages",
    title: "Multi-Day Holiday Packages",
    icon: "calendar",
    short: "Stays, travel and sightseeing in one plan.",
    description:
      "Complete holidays of three to ten days, with hotels, transport and sightseeing planned together. You get one clear price and one number to call.",
    points: ["Himachal, Uttarakhand, Kashmir and Rajasthan", "Stays, transport and sightseeing together", "24/7 support while you travel"],
    plannerNeed: "Tour Package",
    image: photos.valley,
  },
  {
    slug: "weekend-getaways",
    title: "Weekend Getaways",
    icon: "sunrise",
    short: "Short trips and weekend holidays.",
    description:
      "Leave on Friday evening, be back by Sunday night. Rishikesh, Mussoorie, Jaipur, Agra and the hills of Himachal are all within easy reach of Delhi, and we plan them so you spend the weekend there, not on the road.",
    points: ["2 to 3 day plans from Delhi NCR", "Friday night or Saturday morning departures", "Stays, transport and sightseeing in one booking"],
    plannerNeed: "Tour Package",
    image: photos.campfire,
  },
  {
    slug: "multi-destination-tours",
    title: "Multi-Destination Tours",
    icon: "route",
    short: "Explore multiple destinations in one trip.",
    description:
      "Shimla and Manali, Jaipur and Udaipur, Srinagar, Gulmarg and Pahalgam. We link several places into one smooth route, with sensible drive times and the right number of nights in each.",
    points: ["Routes planned to avoid back-tracking", "One car and driver for the whole journey", "Mix hills, heritage and adventure in one trip"],
    plannerNeed: "Tour Package",
    image: photos.mountainRoad,
  },
];
