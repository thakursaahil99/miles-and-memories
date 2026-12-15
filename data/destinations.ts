import { photos } from "./images";
import type { Destination } from "./types";

/** Distances and drive times are approximate, measured by road from Delhi. */
export const destinations: Destination[] = [
  {
    slug: "himachal-pradesh",
    name: "Himachal Pradesh",
    plannerLabel: "Himachal",
    tagline: "Snow, pine forests and slow mountain mornings",
    intro:
      "From the old colonial streets of Shimla to the snowfields above Manali, Himachal is the mountain escape Delhi turns to first. Come for snow in winter, apple blossom in spring, or cool air when the plains are baking.",
    distanceKm: 540,
    travelTime: "11 to 13 hours to Manali by road",
    bestTime: "March to June, or December to February for snow",
    idealFor: "Couples, families, adventure",
    attractions: [
      { name: "Solang Valley", desc: "Ropeway, zorbing and snow play in season, about 14 km from Manali." },
      { name: "The Ridge and Mall Road, Shimla", desc: "An easy evening walk past Christ Church and wood-fronted shops." },
      { name: "McLeod Ganj", desc: "Tibetan monasteries, cafes and the Dhauladhar range right behind town." },
      { name: "Bir Billing", desc: "One of the world's best known paragliding sites." },
      { name: "Khajjiar", desc: "A wide green meadow ringed by deodar forest near Dalhousie." },
    ],
    image: photos.shimla,
  },
  {
    slug: "uttarakhand",
    name: "Uttarakhand",
    plannerLabel: "Uttarakhand",
    tagline: "River rapids, hill towns and the Ganga at dusk",
    intro:
      "Uttarakhand fits a surprising amount into a short drive. Raft the Ganga at Rishikesh in the morning, sit by the evening aarti, and wake up the next day in a cedar forest above Mussoorie.",
    distanceKm: 240,
    travelTime: "5 to 6 hours to Rishikesh by road",
    bestTime: "March to June and September to November",
    idealFor: "Friends, families, pilgrims",
    attractions: [
      { name: "Rishikesh", desc: "White-water rafting, riverside camps and the aarti at Triveni Ghat." },
      { name: "Mussoorie", desc: "Mall Road, Kempty Falls and valley views from Gun Hill." },
      { name: "Dhanaulti", desc: "A quiet deodar forest town, about 30 km beyond Mussoorie." },
      { name: "Haridwar", desc: "The Ganga aarti at Har Ki Pauri, every evening at sunset." },
    ],
    image: photos.hillTown,
  },
  {
    slug: "kashmir",
    name: "Kashmir",
    plannerLabel: "Kashmir",
    tagline: "Shikaras, meadows and snow on the horizon",
    intro:
      "Spend a night on a Dal Lake houseboat, ride the gondola above Gulmarg and follow the Lidder river to Pahalgam. Kashmir changes completely with the season, and each version is worth the journey.",
    distanceKm: 810,
    travelTime: "About 1.5 hours by flight to Srinagar",
    bestTime: "April to October, or December to February for snow",
    idealFor: "Honeymoons, families",
    attractions: [
      { name: "Dal Lake", desc: "Shikara rides, floating gardens and carved wooden houseboats." },
      { name: "Gulmarg", desc: "The Gondola cable car, and skiing in winter." },
      { name: "Pahalgam", desc: "Betaab Valley, Aru Valley and riverside walks." },
      { name: "Sonamarg", desc: "Glacier views and wide alpine meadows, open in season." },
    ],
    image: photos.dalLake,
  },
  {
    slug: "rajasthan",
    name: "Rajasthan",
    plannerLabel: "Rajasthan",
    tagline: "Forts by day, desert skies by night",
    intro:
      "Painted palaces, lake cities and dunes that turn gold at sunset. Rajasthan suits a relaxed road trip, with a new city every couple of days and plenty of good food on the way.",
    distanceKm: 665,
    travelTime: "About 11 hours to Udaipur by road",
    bestTime: "October to March",
    idealFor: "Families, couples, groups",
    attractions: [
      { name: "Udaipur", desc: "City Palace and boat rides on Lake Pichola." },
      { name: "Jaisalmer Fort", desc: "A living sandstone fort with homes, shops and temples inside." },
      { name: "Sam Sand Dunes", desc: "Camel rides, folk music and nights in a desert camp." },
      { name: "Jaipur", desc: "Amber Fort, City Palace and Hawa Mahal." },
    ],
    image: photos.udaipur,
  },
  {
    slug: "delhi",
    name: "Delhi",
    plannerLabel: "Delhi Local",
    tagline: "Seven cities of history in a single day",
    intro:
      "Mughal tombs, wide ceremonial avenues and lanes that have been serving the same breakfast for a century. With a car and a driver who knows the traffic, you can see a lot of Delhi in one day.",
    distanceKm: 0,
    travelTime: "Pickup from anywhere in Delhi NCR",
    bestTime: "October to March",
    idealFor: "Day trips, first-time visitors",
    attractions: [
      { name: "Qutub Minar", desc: "A 73-metre victory tower and UNESCO World Heritage Site." },
      { name: "Humayun's Tomb", desc: "The garden tomb that inspired the Taj Mahal." },
      { name: "India Gate and Kartavya Path", desc: "Delhi's grandest avenue, best in the evening." },
      { name: "Chandni Chowk", desc: "Street food, spice markets and Jama Masjid close by." },
    ],
    image: photos.indiaGate,
  },
  {
    slug: "agra",
    name: "Agra",
    plannerLabel: "Agra",
    tagline: "The Taj Mahal, and back home for dinner",
    intro:
      "The Yamuna Expressway puts Agra within a comfortable day trip of Delhi. Leave early, see the Taj before the crowds build, then explore Agra Fort and the marble workshops before heading home.",
    distanceKm: 230,
    travelTime: "3 to 4 hours by road",
    bestTime: "October to March",
    idealFor: "Same-day trips, couples, families",
    attractions: [
      { name: "Taj Mahal", desc: "Closed on Fridays. Sunrise is the quietest time to visit." },
      { name: "Agra Fort", desc: "The red sandstone seat of the Mughal emperors." },
      { name: "Mehtab Bagh", desc: "A riverside garden with a sunset view of the Taj." },
      { name: "Fatehpur Sikri", desc: "Akbar's short-lived capital, about 40 km from Agra." },
    ],
    image: photos.tajGate,
  },
  {
    slug: "jaipur",
    name: "Jaipur",
    plannerLabel: "Jaipur",
    tagline: "Pink walls, hilltop forts and block-print bazaars",
    intro:
      "The easiest way into Rajasthan from Delhi. Spend the morning at Amber Fort, the afternoon in the old city, and the evening bargaining for block prints and juttis in Johari Bazaar.",
    distanceKm: 280,
    travelTime: "4.5 to 6 hours by road",
    bestTime: "October to March",
    idealFor: "Weekend trips, families, couples",
    attractions: [
      { name: "Amber Fort", desc: "Courtyards, mirror work and views over Maota Lake." },
      { name: "Hawa Mahal", desc: "The honeycomb facade with 953 small windows." },
      { name: "City Palace and Jantar Mantar", desc: "Royal collections beside an 18th-century observatory." },
      { name: "Nahargarh Fort", desc: "The best place to watch the sun set over the city." },
    ],
    image: photos.hawaMahal,
  },
  {
    slug: "mathura-vrindavan",
    name: "Mathura-Vrindavan",
    plannerLabel: "Mathura-Vrindavan",
    tagline: "Temple bells and evening aarti in Krishna's land",
    intro:
      "Krishna's birthplace and the town of his childhood sit side by side, under four hours from Delhi. Plan around temple timings: most close for a few hours in the afternoon.",
    distanceKm: 180,
    travelTime: "3 to 3.5 hours by road",
    bestTime: "October to March. Holi is special, and very busy",
    idealFor: "Families, senior travellers, pilgrims",
    attractions: [
      { name: "Shri Krishna Janmabhoomi", desc: "The temple complex at Krishna's birthplace in Mathura." },
      { name: "Banke Bihari Temple", desc: "Vrindavan's best loved temple. Closed in the afternoon." },
      { name: "Prem Mandir", desc: "White marble temple, beautifully lit after dark." },
      { name: "Vishram Ghat", desc: "Evening aarti on the Yamuna in Mathura." },
    ],
    image: photos.aarti,
  },
];

export function getDestination(slug: string) {
  return destinations.find((item) => item.slug === slug);
}
