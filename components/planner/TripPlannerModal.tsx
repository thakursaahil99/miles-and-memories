"use client";

import { AnimatePresence, m } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, Minus, Plus, X } from "lucide-react";
import { useId, useRef, useState, type ReactNode } from "react";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { buttonClass } from "@/components/ui/Button";
import { site } from "@/data/site";
import type { TravelStyle } from "@/data/types";
import { submitEnquiry } from "@/lib/enquiry";
import {
  hotelPreferences, plannerDays, plannerDestinations, plannerNeeds, styleLabel, travelStyles,
} from "@/lib/planner-options";
import { useDialog } from "@/lib/use-dialog";
import { cn, formatDate, isEmail, normalisePhone, todayISO } from "@/lib/utils";
import type { PlannerPrefill } from "./PlannerProvider";

type Props = { open: boolean; openId: number; prefill: PlannerPrefill; onClose: () => void };

type Answers = {
  travelStyle: TravelStyle | null;
  destinations: string[];
  needs: string[];
  date: string;
  days: string;
  travellers: number;
  hotel: string;
  name: string;
  phone: string;
  email: string;
  message: string;
};

type Errors = Partial<Record<keyof Answers, string>>;

const steps = [
  "How are you planning to travel?",
  "Where do you want to go?",
  "What do you need?",
  "When, and for how long?",
  "Where should we send your plan?",
];

const circleTints = [
  "from-[#ffe4d6] to-[#fecaca]",
  "from-[#fde2e4] to-[#fbcfe8]",
  "from-[#fef3c7] to-[#fed7aa]",
  "from-[#ffedd5] to-[#fecdd3]",
];

function initialAnswers(prefill: PlannerPrefill): Answers {
  const destination = plannerDestinations.find((item) => item === prefill.destination);
  return {
    travelStyle: prefill.travelStyle ?? null,
    destinations: destination ? [destination] : [],
    needs: prefill.need ? [prefill.need] : [],
    date: "",
    days: "",
    travellers: prefill.travelStyle === "solo" ? 1 : prefill.travelStyle === "couple" ? 2 : 2,
    hotel: "",
    name: "",
    phone: "",
    email: "",
    message: "",
  };
}

function validate(step: number, answers: Answers): Errors {
  const errors: Errors = {};
  if (step === 0 && !answers.travelStyle) errors.travelStyle = "Choose how you're travelling.";
  if (step === 1 && !answers.destinations.length) errors.destinations = "Choose at least one place.";
  if (step === 2 && !answers.needs.length) errors.needs = "Choose at least one option.";
  if (step === 3) {
    if (!answers.days) errors.days = "Choose how many days.";
    if (answers.date && answers.date < todayISO()) errors.date = "Choose today or a later date.";
  }
  if (step === 4) {
    if (answers.name.trim().length < 2) errors.name = "Enter your name.";
    if (!normalisePhone(answers.phone)) errors.phone = "Enter a 10-digit mobile number, for example 98765 43210.";
    if (answers.email.trim() && !isEmail(answers.email.trim())) errors.email = "Check the email address, or leave it empty.";
  }
  return errors;
}

/**
 * The multi-step trip planner. It is remounted for every opening (see PlannerProvider),
 * so each visit starts fresh with that button's pre-filled answers.
 */
export default function TripPlannerModal({ open, prefill, onClose }: Props) {
  const panelRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const titleId = useId();
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [answers, setAnswers] = useState(() => initialAnswers(prefill));
  const [errors, setErrors] = useState<Errors>({});
  const [whatsappLink, setWhatsappLink] = useState<string | null>(null);

  useDialog(panelRef, open, onClose);

  const set = <K extends keyof Answers>(key: K, value: Answers[K]) => {
    setAnswers((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const toggle = (key: "destinations" | "needs", value: string) =>
    set(key, answers[key].includes(value) ? answers[key].filter((item) => item !== value) : [...answers[key], value]);

  const goTo = (next: number) => {
    setDirection(next > step ? 1 : -1);
    setStep(next);
    setErrors({});
    // Move focus to the new question so keyboard and screen reader users follow along.
    requestAnimationFrame(() => setTimeout(() => headingRef.current?.focus({ preventScroll: true }), 260));
  };

  const next = () => {
    const found = validate(step, answers);
    if (Object.keys(found).length) {
      setErrors(found);
      const first = panelRef.current?.querySelector<HTMLElement>(`[name="${Object.keys(found)[0]}"]`);
      first?.focus();
      return;
    }
    if (step < steps.length - 1) {
      goTo(step + 1);
      return;
    }
    // Must run inside the submit event so the browser allows WhatsApp to open.
    const url = submitEnquiry({
      source: "Trip planner",
      packageName: prefill.packageName,
      vehicle: prefill.vehicle,
      name: answers.name.trim(),
      phone: normalisePhone(answers.phone) ?? answers.phone,
      email: answers.email.trim() || undefined,
      travelStyle: styleLabel(answers.travelStyle),
      destinations: answers.destinations.join(", "),
      needs: answers.needs.join(", "),
      travelDate: answers.date ? formatDate(answers.date) : "Flexible",
      days: answers.days,
      travellers: String(answers.travellers),
      hotel: answers.hotel || undefined,
      message: answers.message.trim() || undefined,
    });
    setWhatsappLink(url);
  };

  const progress = whatsappLink ? 100 : ((step + 1) / steps.length) * 100;

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex h-dvh items-end justify-center sm:items-center sm:p-6">
          <m.div
            className="absolute inset-0 bg-ink/60"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
          />
          <m.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            tabIndex={-1}
            className="relative flex max-h-[94dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl bg-white shadow-lift outline-none sm:max-h-[min(92dvh,46rem)] sm:rounded-3xl"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Header strip */}
            <div className="relative shrink-0 bg-primary px-5 pt-5 pb-4 text-white sm:px-7">
              <button
                type="button"
                aria-label="Close trip planner"
                onClick={onClose}
                className="absolute top-2.5 right-2.5 grid size-11 place-items-center rounded-full hover:bg-white/15"
              >
                <X className="size-5" aria-hidden />
              </button>
              <p id={titleId} className="pr-10 font-heading text-lg leading-snug font-semibold sm:text-xl">
                Dear Traveller, you&apos;re a few steps away from your customised trip plan!
              </p>
              {prefill.packageName && !whatsappLink && (
                <p className="mt-1.5 text-sm text-white">
                  Enquiring about: <strong>{prefill.packageName}</strong>
                  {prefill.vehicle && ` (${prefill.vehicle})`}
                </p>
              )}
              <div className="mt-4 flex items-center gap-3">
                <div
                  className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/25"
                  role="progressbar"
                  aria-label="Planner progress"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={Math.round(progress)}
                >
                  <div className="h-full rounded-full bg-amber transition-[width] duration-500 ease-out" style={{ width: `${progress}%` }} />
                </div>
                <span className="text-xs font-medium whitespace-nowrap">
                  {whatsappLink ? "Done" : `Step ${step + 1} of ${steps.length}`}
                </span>
              </div>
            </div>

            {whatsappLink ? (
              <Success link={whatsappLink} name={answers.name.trim().split(" ")[0]} onClose={onClose} />
            ) : (
              <form
                noValidate
                onSubmit={(event) => {
                  event.preventDefault();
                  next();
                }}
                className="flex min-h-0 flex-1 flex-col"
              >
                <div className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain px-5 py-6 sm:px-7">
                  <AnimatePresence mode="wait" initial={false} custom={direction}>
                    <m.div
                      key={step}
                      custom={direction}
                      variants={{
                        enter: (dir: number) => ({ opacity: 0, x: dir * 36 }),
                        center: { opacity: 1, x: 0 },
                        exit: (dir: number) => ({ opacity: 0, x: dir * -36 }),
                      }}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{ duration: 0.25, ease: "easeOut" }}
                    >
                      <h2 ref={headingRef} tabIndex={-1} className="mb-5 text-2xl font-bold outline-none">
                        {steps[step]}
                      </h2>
                      {step === 0 && (
                        <Choices legend={steps[0]} error={errors.travelStyle}>
                          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                            {travelStyles.map((item, index) => (
                              <OptionCard
                                key={item.value}
                                type="radio"
                                name="travelStyle"
                                checked={answers.travelStyle === item.value}
                                onChange={() => {
                                  set("travelStyle", item.value);
                                  if (item.value === "solo") set("travellers", 1);
                                  else if (answers.travellers < 2) set("travellers", 2);
                                }}
                                className="flex-col py-5 text-center"
                              >
                                <span
                                  aria-hidden
                                  className={cn(
                                    "grid size-16 place-items-center rounded-full bg-gradient-to-br text-3xl transition-transform duration-300 group-hover:scale-105",
                                    circleTints[index],
                                  )}
                                >
                                  {item.emoji}
                                </span>
                                <span className="mt-3 font-semibold">{item.label}</span>
                                <span className="text-xs text-muted">{item.hint}</span>
                              </OptionCard>
                            ))}
                          </div>
                        </Choices>
                      )}

                      {step === 1 && (
                        <Choices legend={`${steps[1]} Choose one or more.`} error={errors.destinations} hint="Choose one or more.">
                          <div className="flex flex-wrap gap-2.5">
                            {plannerDestinations.map((item) => (
                              <Chip
                                key={item}
                                name="destinations"
                                checked={answers.destinations.includes(item)}
                                onChange={() => toggle("destinations", item)}
                              >
                                {item}
                              </Chip>
                            ))}
                          </div>
                        </Choices>
                      )}

                      {step === 2 && (
                        <Choices legend={`${steps[2]} Choose all that apply.`} error={errors.needs} hint="Choose all that apply.">
                          <div className="grid gap-2.5 sm:grid-cols-2">
                            {plannerNeeds.map((item) => (
                              <OptionCard
                                key={item}
                                type="checkbox"
                                name="needs"
                                checked={answers.needs.includes(item)}
                                onChange={() => toggle("needs", item)}
                                className="min-h-14 justify-between px-4"
                              >
                                <span className="font-medium">{item}</span>
                                <CheckMark checked={answers.needs.includes(item)} />
                              </OptionCard>
                            ))}
                          </div>
                        </Choices>
                      )}

                      {step === 3 && (
                        <div className="space-y-6">
                          <div className="grid gap-5 sm:grid-cols-2">
                            <Field label="Travel date" hint="Leave empty if flexible" error={errors.date} htmlFor="planner-date">
                              <input
                                id="planner-date"
                                name="date"
                                type="date"
                                min={todayISO()}
                                value={answers.date}
                                onChange={(event) => set("date", event.target.value)}
                                aria-invalid={Boolean(errors.date)}
                                className="field"
                              />
                            </Field>
                            <div>
                              <span id="travellers-label" className="mb-1.5 block text-sm font-medium">Number of travellers</span>
                              <div className="flex h-12 items-center rounded-xl border border-[#dccabf] bg-white" role="group" aria-labelledby="travellers-label">
                                <button
                                  type="button"
                                  aria-label="One fewer traveller"
                                  disabled={answers.travellers <= 1}
                                  onClick={() => set("travellers", answers.travellers - 1)}
                                  className="grid h-full w-12 place-items-center text-crimson disabled:opacity-35"
                                >
                                  <Minus className="size-4" aria-hidden />
                                </button>
                                <output aria-live="polite" className="flex-1 text-center font-semibold">
                                  {answers.travellers} {answers.travellers === 1 ? "person" : "people"}
                                </output>
                                <button
                                  type="button"
                                  aria-label="One more traveller"
                                  disabled={answers.travellers >= 60}
                                  onClick={() => set("travellers", answers.travellers + 1)}
                                  className="grid h-full w-12 place-items-center text-crimson disabled:opacity-35"
                                >
                                  <Plus className="size-4" aria-hidden />
                                </button>
                              </div>
                            </div>
                          </div>
                          <Choices legend="Number of days" error={errors.days} visibleLegend>
                            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                              {plannerDays.map((item) => (
                                <Chip key={item} type="radio" name="days" checked={answers.days === item} onChange={() => set("days", item)} block>
                                  {item}
                                </Chip>
                              ))}
                            </div>
                          </Choices>
                          <Choices legend="Hotel preference (optional)" visibleLegend>
                            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                              {hotelPreferences.map((item) => (
                                <Chip
                                  key={item}
                                  type="radio"
                                  name="hotel"
                                  checked={answers.hotel === item}
                                  onChange={() => set("hotel", item)}
                                  onClick={() => answers.hotel === item && set("hotel", "")}
                                  block
                                >
                                  {item}
                                </Chip>
                              ))}
                            </div>
                          </Choices>
                        </div>
                      )}

                      {step === 4 && (
                        <div className="grid gap-5 sm:grid-cols-2">
                          <Field label="Your name" error={errors.name} htmlFor="planner-name">
                            <input
                              id="planner-name"
                              name="name"
                              autoComplete="name"
                              value={answers.name}
                              onChange={(event) => set("name", event.target.value)}
                              aria-invalid={Boolean(errors.name)}
                              className="field"
                            />
                          </Field>
                          <Field label="Phone / WhatsApp" error={errors.phone} htmlFor="planner-phone">
                            <input
                              id="planner-phone"
                              name="phone"
                              type="tel"
                              inputMode="tel"
                              autoComplete="tel"
                              placeholder="98765 43210"
                              value={answers.phone}
                              onChange={(event) => set("phone", event.target.value)}
                              aria-invalid={Boolean(errors.phone)}
                              className="field"
                            />
                          </Field>
                          <Field label="Email" hint="Optional" error={errors.email} htmlFor="planner-email" className="sm:col-span-2">
                            <input
                              id="planner-email"
                              name="email"
                              type="email"
                              autoComplete="email"
                              value={answers.email}
                              onChange={(event) => set("email", event.target.value)}
                              aria-invalid={Boolean(errors.email)}
                              className="field"
                            />
                          </Field>
                          <Field label="Special requests" hint="Optional" htmlFor="planner-message" className="sm:col-span-2">
                            <textarea
                              id="planner-message"
                              name="message"
                              rows={3}
                              placeholder="Places you'd love to see, a celebration, food preferences, mobility needs..."
                              value={answers.message}
                              onChange={(event) => set("message", event.target.value)}
                              className="field resize-y"
                            />
                          </Field>
                          <p className="text-xs text-muted sm:col-span-2">
                            Pressing the button opens WhatsApp with your answers. We only use your details to plan this trip.
                          </p>
                        </div>
                      )}
                    </m.div>
                  </AnimatePresence>
                </div>

                <div className="flex shrink-0 items-center justify-between gap-3 border-t border-line bg-white px-5 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-7">
                  {step > 0 ? (
                    <button type="button" onClick={() => goTo(step - 1)} className={buttonClass("secondary", "md", "px-5")}>
                      <ArrowLeft className="size-4" aria-hidden /> Back
                    </button>
                  ) : (
                    <span />
                  )}
                  <button type="submit" className={buttonClass(step === steps.length - 1 ? "whatsapp" : "primary", "md", "px-6")}>
                    {step === steps.length - 1 ? (
                      <>
                        <WhatsAppIcon className="size-5" /> Get My Trip Plan
                      </>
                    ) : (
                      <>
                        Next <ArrowRight className="size-4" aria-hidden />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </m.div>
        </div>
      )}
    </AnimatePresence>
  );
}

/* ------------------------------ Building blocks ------------------------------ */

function Choices({
  legend, error, hint, visibleLegend, children,
}: { legend: string; error?: string; hint?: string; visibleLegend?: boolean; children: ReactNode }) {
  const errorId = useId();
  return (
    <fieldset aria-describedby={error ? errorId : undefined}>
      <legend className={visibleLegend ? "mb-2 text-sm font-medium" : "sr-only"}>{legend}</legend>
      {hint && <p className="-mt-3 mb-4 text-sm text-muted">{hint}</p>}
      {children}
      {error && <ErrorText id={errorId}>{error}</ErrorText>}
    </fieldset>
  );
}

function Field({
  label, hint, error, htmlFor, className, children,
}: { label: string; hint?: string; error?: string; htmlFor: string; className?: string; children: ReactNode }) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="mb-1.5 flex items-baseline justify-between gap-2 text-sm font-medium">
        {label}
        {hint && <span className="text-xs font-normal text-muted">{hint}</span>}
      </label>
      {children}
      {error && <ErrorText id={`${htmlFor}-error`}>{error}</ErrorText>}
    </div>
  );
}

function ErrorText({ id, children }: { id: string; children: ReactNode }) {
  return (
    <p id={id} role="alert" className="mt-2 text-sm font-medium text-brand">
      {children}
    </p>
  );
}

type ToggleProps = {
  type?: "radio" | "checkbox";
  name: string;
  checked: boolean;
  onChange: () => void;
  onClick?: () => void;
  children: ReactNode;
};

/** A real radio or checkbox, styled as a card, so arrow keys, Space and screen readers all work. */
function OptionCard({ type = "radio", name, checked, onChange, className, children }: ToggleProps & { className?: string }) {
  return (
    <label
      className={cn(
        "group flex items-center rounded-2xl border-2 bg-white transition-colors duration-200 has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-amber",
        checked ? "border-brand bg-blush" : "border-line hover:border-sunset/60",
        className,
      )}
    >
      <input type={type} name={name} checked={checked} onChange={onChange} className="sr-only" />
      {children}
    </label>
  );
}

function Chip({ type = "checkbox", name, checked, onChange, onClick, block, children }: ToggleProps & { block?: boolean }) {
  return (
    <label
      onClick={onClick}
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full border-2 px-4 text-sm font-medium transition-colors duration-200 has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-amber",
        checked ? "border-brand bg-blush text-crimson" : "border-line bg-white hover:border-sunset/60",
        block && "w-full px-2",
      )}
    >
      <input type={type} name={name} checked={checked} onChange={onChange} className="sr-only" />
      {checked && type === "checkbox" && <Check className="size-4" aria-hidden />}
      {children}
    </label>
  );
}

function CheckMark({ checked }: { checked: boolean }) {
  return (
    <span
      aria-hidden
      className={cn(
        "grid size-6 place-items-center rounded-md border-2 transition-colors duration-200",
        checked ? "border-brand bg-brand text-white" : "border-[#dccabf]",
      )}
    >
      {checked && <Check className="size-4" strokeWidth={3} />}
    </span>
  );
}

const confettiColours = ["#9f1239", "#dc2626", "#f97316", "#f59e0b", "#fde68a"];

function Success({ link, name, onClose }: { link: string; name: string; onClose: () => void }) {
  return (
    <div className="flex flex-1 flex-col items-center overflow-y-auto px-6 py-10 text-center sm:py-12" role="status">
      <div className="relative">
        {Array.from({ length: 18 }, (_, index) => {
          const angle = (index / 18) * Math.PI * 2;
          const distance = 70 + (index % 3) * 22;
          return (
            <span
              key={index}
              aria-hidden
              className="anim-confetti absolute top-1/2 left-1/2 h-2.5 w-1.5 rounded-sm"
              style={
                {
                  background: confettiColours[index % confettiColours.length],
                  "--x": `${Math.cos(angle) * distance}px`,
                  "--y": `${Math.sin(angle) * distance}px`,
                  "--r": `${index * 47}deg`,
                  animationDelay: `${(index % 4) * 40}ms`,
                } as React.CSSProperties
              }
            />
          );
        })}
        <m.div
          initial={{ scale: 0.4, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 16 }}
          className="relative grid size-20 place-items-center rounded-full bg-primary text-white shadow-lift"
        >
          <svg viewBox="0 0 24 24" className="size-10" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <m.path d="M5 12.5l4.500 4.500L19 7.500" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.2, duration: 0.45 }} />
          </svg>
        </m.div>
      </div>
      <h2 className="mt-7 text-2xl font-bold sm:text-3xl">Thank you{name ? `, ${name}` : ""}!</h2>
      <p className="mt-3 max-w-sm text-lg text-muted">Our travel expert will call you within 30 minutes.</p>
      <p className="mt-6 text-sm text-muted">WhatsApp didn&apos;t open?</p>
      <div className="mt-3 flex flex-col gap-3 sm:flex-row">
        <a href={link} target="_blank" rel="noopener noreferrer" className={buttonClass("whatsapp")}>
          <WhatsAppIcon className="size-5" /> Send on WhatsApp
        </a>
        <a href={`tel:${site.phoneHref}`} className={buttonClass("secondary")}>
          Call {site.phone}
        </a>
      </div>
      <button type="button" onClick={onClose} className="mt-6 min-h-11 text-sm font-semibold text-crimson underline underline-offset-4">
        Close
      </button>
    </div>
  );
}
