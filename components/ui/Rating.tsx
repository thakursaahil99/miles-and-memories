import { Star } from "lucide-react";

export function Rating({ value }: { value: number }) {
  return (
    <span role="img" className="inline-flex items-center gap-1 text-sm font-semibold" aria-label={`Rated ${value} out of 5`}>
      <Star className="size-4 fill-amber text-amber" aria-hidden />
      <span aria-hidden>{value.toFixed(1)}</span>
    </span>
  );
}
