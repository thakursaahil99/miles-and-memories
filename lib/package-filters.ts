import type { PackageSummary, Theme, TravelStyle } from "@/data/types";

export const durationFilters = [
  { value: "same-day", label: "Same Day", test: (days: number) => days === 1 },
  { value: "1-3", label: "1-3 Days", test: (days: number) => days <= 3 },
  { value: "4-6", label: "4-6 Days", test: (days: number) => days >= 4 && days <= 6 },
  { value: "7-plus", label: "7+ Days", test: (days: number) => days >= 7 },
] as const;

export const priceFilters = [
  { value: "under-5000", label: "Under ₹5,000", test: (price: number | null) => price !== null && price < 5000 },
  { value: "5000-10000", label: "₹5,000 to ₹10,000", test: (price: number | null) => price !== null && price >= 5000 && price <= 10000 },
  { value: "10000-20000", label: "₹10,000 to ₹20,000", test: (price: number | null) => price !== null && price > 10000 && price <= 20000 },
  { value: "over-20000", label: "Over ₹20,000", test: (price: number | null) => price !== null && price > 20000 },
  { value: "custom", label: "Custom quote", test: (price: number | null) => price === null },
] as const;

export const themeFilters: Theme[] = [
  "Delhi Local", "Honeymoon", "Adventure", "Family", "Group", "Heritage", "Pilgrimage", "Nature",
];

export const sortOptions = [
  { value: "popular", label: "Most popular" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "duration", label: "Shortest first" },
  { value: "rating", label: "Highest rated" },
] as const;

/** Keys double as URL parameters, so any filtered view can be shared as a link. */
export type PackageFilters = {
  destination: string;
  duration: string;
  theme: string;
  type: string;
  price: string;
  sort: string;
};

export const filterKeys = ["destination", "duration", "theme", "type", "price", "sort"] as const;

export function readFilters(params: { get(key: string): string | null }): PackageFilters {
  return Object.fromEntries(filterKeys.map((key) => [key, params.get(key) ?? ""])) as PackageFilters;
}

export function filterPackages(items: PackageSummary[], filters: PackageFilters) {
  const duration = durationFilters.find((item) => item.value === filters.duration);
  const price = priceFilters.find((item) => item.value === filters.price);

  const result = items.filter(
    (item) =>
      (!filters.destination || item.destinationSlugs.includes(filters.destination)) &&
      (!duration || duration.test(item.durationDays)) &&
      (!filters.theme || item.theme.includes(filters.theme as Theme)) &&
      (!filters.type || item.travelType.includes(filters.type as TravelStyle)) &&
      (!price || price.test(item.price)),
  );

  // Packages without a price always go last when sorting by price.
  switch (filters.sort) {
    case "price-asc":
      return result.sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity));
    case "price-desc":
      return result.sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
    case "duration":
      return result.sort((a, b) => a.durationDays - b.durationDays);
    case "rating":
      return result.sort((a, b) => b.rating - a.rating);
    default:
      return result.sort((a, b) => Number(Boolean(b.badge)) - Number(Boolean(a.badge)));
  }
}
