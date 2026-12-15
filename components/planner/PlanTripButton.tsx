"use client";

import type { ComponentProps } from "react";
import { Button } from "@/components/ui/Button";
import { usePlanner, type PlannerPrefill } from "./PlannerProvider";

type Props = Pick<ComponentProps<typeof Button>, "variant" | "size" | "className" | "children"> & {
  prefill?: PlannerPrefill;
  "aria-label"?: string;
};

/** Any button that opens the trip planner, optionally with answers filled in. */
export function PlanTripButton({ prefill, children = "Plan My Trip", ...props }: Props) {
  const openPlanner = usePlanner();
  return (
    <Button {...props} href={undefined} aria-haspopup="dialog" onClick={() => openPlanner(prefill)}>
      {children}
    </Button>
  );
}
