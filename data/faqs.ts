import type { Faq } from "./types";

export const faqs: Faq[] = [
  {
    question: "How do I book a trip?",
    answer:
      "Tell us your plan through the trip planner, WhatsApp or a call. We send an itinerary and price, adjust it until you're happy, and confirm the booking once the advance is received.",
  },
  {
    question: "How does payment work?",
    answer:
      "You pay an advance to confirm, and the balance before or during the trip as agreed in your quote. The amount and due dates are always written in your booking confirmation. UPI and bank transfer are both accepted.",
  },
  {
    question: "What if I need to cancel or change my dates?",
    answer:
      "Message us as early as you can. Date changes depend on hotel and transport availability, and refunds depend on how close you are to the travel date. The full terms are on our Cancellation Policy page.",
  },
  {
    question: "Which cars do you offer?",
    answer:
      "Sedans for up to 4 people, SUVs for up to 6, Innova Crysta for 6 to 7, and tempo travellers for groups of 12 to 20. All are air-conditioned and come with a driver.",
  },
  {
    question: "Can we really do Agra or Mathura in one day?",
    answer:
      "Yes. Agra is about 3 to 4 hours each way and Mathura-Vrindavan about 3. Start by 6 am and you'll be home by night. The Taj Mahal is closed on Fridays, so choose another day for Agra.",
  },
  {
    question: "Are tolls, parking and driver charges included?",
    answer:
      "It depends on the package. Every quote lists exactly what is included and what is not, so there are no surprises at the end of the trip.",
  },
  {
    question: "Do you plan trips for solo travellers?",
    answer:
      "Yes. You can take a private solo package or join other solo travellers on a shared trip. We send driver and stay details in advance and remain reachable throughout.",
  },
];

/** Added to every package automatically, after the package's own questions */
export const commonPackageFaqs: Faq[] = [
  {
    question: "Can this package be customised?",
    answer:
      "Yes. Dates, hotels, car type, pace and stops can all be changed. Tell us what you'd like and we'll send a revised plan and price.",
  },
  {
    question: "Where does the trip start?",
    answer: "We can pick you up from your home, hotel, railway station or airport in Delhi NCR, unless the package says otherwise.",
  },
];
