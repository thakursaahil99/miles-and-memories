import { Compass } from "lucide-react";
import { PlanTripButton } from "@/components/planner/PlanTripButton";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="container-page flex flex-col items-center py-24 text-center md:py-32">
      <Compass className="size-14 text-brand" strokeWidth={1.5} aria-hidden />
      <h1 className="mt-6 text-4xl font-bold md:text-5xl">This road doesn&apos;t go anywhere</h1>
      <p className="mt-4 max-w-md text-lg text-muted">The page you were looking for has moved or never existed. Let&apos;s get you back on track.</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button href="/">Back to Home</Button>
        <PlanTripButton variant="secondary" />
      </div>
    </section>
  );
}
