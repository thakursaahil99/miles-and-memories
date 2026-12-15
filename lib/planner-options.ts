import type { TravelStyle } from "@/data/types";

export const travelStyles: { value: TravelStyle; label: string; hint: string; emoji: string }[] = [
  { value: "solo", label: "Solo", hint: "Just me", emoji: "🎒" },
  { value: "couple", label: "Couple", hint: "The two of us", emoji: "💑" },
  { value: "family", label: "Family", hint: "Kids and parents", emoji: "👨‍👩‍👧" },
  { value: "friends", label: "With Friends", hint: "Our whole group", emoji: "🧑‍🤝‍🧑" },
];

export const plannerDestinations = [
  "Delhi Local", "Agra", "Mathura-Vrindavan", "Jaipur", "Himachal",
  "Uttarakhand", "Kashmir", "Rajasthan", "Other",
];

export const plannerNeeds = [
  "Tour Package", "Car/Taxi Only", "Hotel Booking", "Airport Transfer", "Adventure Activity",
];

export const plannerDays = ["Same Day", "2-3 Days", "4-6 Days", "7+ Days"];

export const hotelPreferences = ["Budget", "3-Star", "4-Star", "Luxury"];

export function styleLabel(style: TravelStyle | null | undefined) {
  return travelStyles.find((item) => item.value === style)?.label ?? "";
}
