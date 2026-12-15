import type { VehicleOption } from "./types";

export type CarName =
  | "Hatchback" | "Sedan" | "SUV" | "Premium SUV" | "Luxury SUV" | "Tempo Traveller";

export type CarOption = {
  name: CarName;
  examples: string;
  seats: string;
  luggage: string;
  bestFor: string;
};

/** The car range. Rates for each tour are set in packages.ts with carRates(). */
export const cars: CarOption[] = [
  { name: "Hatchback", examples: "WagonR", seats: "4", luggage: "1-2 small bags", bestFor: "Solo travellers and couples on a budget" },
  { name: "Sedan", examples: "Dzire / Etios", seats: "4", luggage: "2 medium bags", bestFor: "Couples and small families" },
  { name: "SUV", examples: "Ertiga", seats: "6", luggage: "3 medium bags", bestFor: "Families with children" },
  { name: "Premium SUV", examples: "Innova", seats: "7", luggage: "4 medium bags", bestFor: "Bigger families and long drives" },
  { name: "Luxury SUV", examples: "Innova Crysta", seats: "6-7", luggage: "4 medium bags", bestFor: "Extra comfort for every passenger" },
  { name: "Tempo Traveller", examples: "12, 16 or 20 seater", seats: "12-20", luggage: "10+ bags", bestFor: "Groups and joint families" },
];

export const luxuryNote =
  "Other luxury vehicles are available on request. Prices depend on vehicle selection and availability.";

/** Delhi local full day, 8 hours. Edit these to change the rates everywhere they appear. */
export const delhiFullDayRates: Partial<Record<CarName, number>> = {
  Hatchback: 1799,
  Sedan: 2199,
  SUV: 2499,
  "Premium SUV": 3199,
  "Luxury SUV": 3399,
};

/**
 * Builds the car choices shown on a day tour page.
 * Any car without a rate shows "On request". Example: carRates({ Sedan: 4999 })
 */
export function carRates(rates: Partial<Record<CarName, number>>): VehicleOption[] {
  return cars.map(({ name, examples, seats }) => ({ name, examples, seats, price: rates[name] ?? null }));
}
