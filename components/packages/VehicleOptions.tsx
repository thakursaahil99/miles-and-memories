"use client";

import { CarFront, Users } from "lucide-react";
import { usePlanner } from "@/components/planner/PlannerProvider";
import { luxuryNote } from "@/data/cars";
import type { VehicleOption } from "@/data/types";
import { formatPrice } from "@/lib/utils";

/** Car choices on day tour pages. Each one opens the planner with that car pre-filled. */
export function VehicleOptions({ options, packageName, plannerDestination }: { options: VehicleOption[]; packageName: string; plannerDestination?: string }) {
  const openPlanner = usePlanner();
  return (
    <div>
      <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {options.map((car) => (
          <li key={car.name} className="card card-hover flex flex-col p-4">
            <div className="flex items-start gap-3">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-faded text-crimson">
                <CarFront className="size-5" aria-hidden />
              </span>
              <div className="min-w-0">
                <h3 className="font-sans font-semibold">{car.name}</h3>
                <p className="text-sm text-muted">{car.examples}</p>
              </div>
            </div>
            <div className="mt-4 flex items-end justify-between gap-2">
              <div>
                <p className="flex items-center gap-1 text-xs text-muted">
                  <Users className="size-3.5" aria-hidden /> {car.seats} seats
                </p>
                <p className="text-lg font-semibold text-crimson">
                  {car.price === null ? "On request" : formatPrice(car.price)}
                </p>
              </div>
              <button
                type="button"
                aria-haspopup="dialog"
                aria-label={`Book ${car.name} for ${packageName}`}
                onClick={() =>
                  openPlanner({ packageName, vehicle: `${car.name} (${car.examples})`, need: "Car/Taxi Only", destination: plannerDestination })
                }
                className="min-h-11 rounded-full border border-brand px-4 text-sm font-semibold text-crimson transition-colors duration-200 hover:bg-blush"
              >
                Book
              </button>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-muted">{luxuryNote}</p>
    </div>
  );
}
