import { cn, formatPrice } from "@/lib/utils";

export function Price({
  price, unit, large,
}: { price: number | null; unit: string; large?: boolean }) {
  const valueClass = cn("block font-semibold text-crimson", large ? "text-2xl" : "text-lg leading-snug");
  if (price === null) {
    return (
      <p>
        <span className="block text-xs text-muted">Made to your plan</span>
        <span className={valueClass}>Get Custom Quote</span>
      </p>
    );
  }
  return (
    <p>
      <span className="block text-xs text-muted">Starting from</span>
      <span className={valueClass}>
        {formatPrice(price)} <span className="text-xs font-normal text-muted">{unit}</span>
      </span>
    </p>
  );
}
