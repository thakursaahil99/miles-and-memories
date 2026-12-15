import { Search } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { destinations } from "@/data/destinations";
import { durationFilters } from "@/lib/package-filters";
import { travelStyles } from "@/lib/planner-options";

const labelClass = "mb-1.5 block text-sm font-medium";

/** A plain GET form, so it works before JavaScript loads. */
export function SearchCard() {
  return (
    <form
      action="/packages"
      className="card grid gap-4 p-5 shadow-lift sm:grid-cols-2 sm:items-end md:p-6 lg:grid-cols-[1.2fr_1fr_1fr_auto]"
      aria-label="Find packages"
    >
      <div className="sm:col-span-2 lg:col-span-1">
        <label htmlFor="search-destination" className={labelClass}>Destination</label>
        <select id="search-destination" name="destination" className="field" defaultValue="">
          <option value="">Anywhere</option>
          {destinations.map((item) => <option key={item.slug} value={item.slug}>{item.name}</option>)}
        </select>
      </div>
      <div className="grid grid-cols-2 gap-4 sm:col-span-2 lg:contents">
        <div>
          <label htmlFor="search-duration" className={labelClass}>Duration</label>
          <select id="search-duration" name="duration" className="field" defaultValue="">
            <option value="">Any length</option>
            {durationFilters.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="search-type" className={labelClass}>Travelling as</label>
          <select id="search-type" name="type" className="field" defaultValue="">
            <option value="">Anyone</option>
            {travelStyles.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
          </select>
        </div>
      </div>
      <Button type="submit" className="sm:col-span-2 lg:col-span-1">
        <Search className="size-4" aria-hidden /> Find Packages
      </Button>
    </form>
  );
}
