/*
 * SAMPLE reviews. These are placeholders, not real customers.
 * Replace every entry with genuine reviews (with the guest's permission) before launch.
 */
export type Testimonial = { quote: string; author: string; trip: string; rating: number };

export const testimonials: Testimonial[] = [
  {
    quote: "We left Delhi at 5:30 and reached the Taj before the crowds. The car was spotless and our driver knew exactly where to stop for breakfast.",
    author: "Couple from Noida",
    trip: "Same Day Agra Tour",
    rating: 5,
  },
  {
    quote: "Travelling with my parents and two kids usually means stress. The plan had breathing room, the hotels were close to everything, and someone always answered the phone.",
    author: "Family of six from Gurugram",
    trip: "Shimla-Manali Tour",
    rating: 5,
  },
  {
    quote: "My first solo trip, and I felt looked after without being managed. I had everyone's numbers before I left home.",
    author: "Solo traveller from Delhi",
    trip: "Rishikesh Rafting & Camping",
    rating: 5,
  },
  {
    quote: "The houseboat night was the highlight of our honeymoon. They changed our Gulmarg day around the weather without any fuss.",
    author: "Newlyweds from Ghaziabad",
    trip: "Kashmir Honeymoon",
    rating: 5,
  },
  {
    quote: "Fourteen of us in one tempo traveller, and not a single argument about logistics. That alone was worth it.",
    author: "College friends from Faridabad",
    trip: "Jaisalmer Desert Camp",
    rating: 4,
  },
];
