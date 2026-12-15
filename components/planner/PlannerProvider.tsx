"use client";

import dynamic from "next/dynamic";
import {
  createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode,
} from "react";
import type { TravelStyle } from "@/data/types";

export type PlannerPrefill = {
  travelStyle?: TravelStyle;
  destination?: string;
  need?: string;
  packageName?: string;
  vehicle?: string;
};

const PlannerContext = createContext<((prefill?: PlannerPrefill) => void) | null>(null);

// The modal is only downloaded when it is first needed.
const TripPlannerModal = dynamic(() => import("./TripPlannerModal"), { ssr: false });

const AUTO_OPEN_DELAY = 6000;
const SEEN_KEY = "mm-planner-seen";

function alreadySeen() {
  try {
    return sessionStorage.getItem(SEEN_KEY) === "1";
  } catch {
    return true; // Storage is blocked: never auto-open, rather than on every page.
  }
}

function markSeen() {
  try {
    sessionStorage.setItem(SEEN_KEY, "1");
  } catch {
    // Storage is blocked, nothing to remember.
  }
}

export function PlannerProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<{ open: boolean; id: number; prefill: PlannerPrefill }>({
    open: false,
    id: 0,
    prefill: {},
  });
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const openPlanner = useCallback((prefill: PlannerPrefill = {}) => {
    clearTimeout(timer.current);
    markSeen();
    setState((prev) => ({ open: true, id: prev.id + 1, prefill }));
  }, []);

  const close = useCallback(() => setState((prev) => ({ ...prev, open: false })), []);

  useEffect(() => {
    if (alreadySeen()) return;
    const tryOpen = () => {
      // Wait if the visitor is typing or already has a drawer open.
      const busy =
        document.documentElement.dataset.locked === "true" ||
        document.activeElement?.matches("input, select, textarea");
      if (busy) timer.current = setTimeout(tryOpen, AUTO_OPEN_DELAY);
      else openPlanner();
    };
    timer.current = setTimeout(tryOpen, AUTO_OPEN_DELAY);
    return () => clearTimeout(timer.current);
  }, [openPlanner]);

  return (
    <PlannerContext.Provider value={openPlanner}>
      {children}
      {state.id > 0 && (
        <TripPlannerModal key={state.id} open={state.open} openId={state.id} prefill={state.prefill} onClose={close} />
      )}
    </PlannerContext.Provider>
  );
}

export function usePlanner() {
  const openPlanner = useContext(PlannerContext);
  if (!openPlanner) throw new Error("usePlanner must be used inside PlannerProvider");
  return openPlanner;
}
