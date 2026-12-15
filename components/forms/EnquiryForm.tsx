"use client";

import { CheckCircle2 } from "lucide-react";
import { useId, useState, type FormEvent } from "react";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { buttonClass } from "@/components/ui/Button";
import { submitEnquiry } from "@/lib/enquiry";
import { cn, formatDate, isEmail, normalisePhone, todayISO } from "@/lib/utils";

type Props = {
  source: string;
  packageName?: string;
  /** Car choices, shown as a select when given */
  vehicles?: string[];
  defaultVehicle?: string;
  showEmail?: boolean;
  submitLabel?: string;
  compact?: boolean;
};

type Errors = Partial<Record<"name" | "phone" | "email" | "date", string>>;

/** Short enquiry form used on package pages and the contact page. Sends to WhatsApp and /api/enquiry. */
export function EnquiryForm({
  source, packageName, vehicles, defaultVehicle, showEmail, submitLabel = "Send Enquiry", compact,
}: Props) {
  const id = useId();
  const [errors, setErrors] = useState<Errors>({});
  const [sentLink, setSentLink] = useState<string | null>(null);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const found: Errors = {};
    if (get("name").length < 2) found.name = "Enter your name.";
    if (!normalisePhone(get("phone"))) found.phone = "Enter a 10-digit mobile number.";
    if (get("email") && !isEmail(get("email"))) found.email = "Check the email address.";
    if (get("date") && get("date") < todayISO()) found.date = "Choose today or a later date.";
    setErrors(found);
    if (Object.keys(found).length) {
      event.currentTarget.querySelector<HTMLElement>(`[name="${Object.keys(found)[0]}"]`)?.focus();
      return;
    }
    setSentLink(
      submitEnquiry({
        source,
        packageName,
        vehicle: get("vehicle") || undefined,
        name: get("name"),
        phone: normalisePhone(get("phone")) ?? get("phone"),
        email: get("email") || undefined,
        travelDate: get("date") ? formatDate(get("date")) : undefined,
        travellers: get("travellers") || undefined,
        message: get("message") || undefined,
      }),
    );
  };

  if (sentLink) {
    return (
      <div role="status" className="py-6 text-center">
        <CheckCircle2 className="mx-auto size-12 text-whatsapp" aria-hidden />
        <p className="mt-3 font-heading text-xl font-semibold">Thank you!</p>
        <p className="mt-1 text-muted">Our travel expert will call you within 30 minutes.</p>
        <a href={sentLink} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-sm font-semibold text-whatsapp underline underline-offset-4">
          WhatsApp didn&apos;t open? Tap here
        </a>
      </div>
    );
  }

  const field = (name: keyof Errors | "travellers" | "message" | "vehicle") => `${id}-${name}`;
  const errorFor = (name: keyof Errors) =>
    errors[name] && (
      <p id={`${field(name)}-error`} role="alert" className="mt-1.5 text-sm font-medium text-brand">{errors[name]}</p>
    );
  const described = (name: keyof Errors) => (errors[name] ? `${field(name)}-error` : undefined);
  const label = "mb-1.5 block text-sm font-medium";

  return (
    <form noValidate onSubmit={onSubmit} className={cn("grid gap-4", !compact && "sm:grid-cols-2")}>
      <div>
        <label htmlFor={field("name")} className={label}>Your name</label>
        <input id={field("name")} name="name" autoComplete="name" className="field" aria-invalid={Boolean(errors.name)} aria-describedby={described("name")} />
        {errorFor("name")}
      </div>
      <div>
        <label htmlFor={field("phone")} className={label}>Phone / WhatsApp</label>
        <input id={field("phone")} name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="98765 43210" className="field" aria-invalid={Boolean(errors.phone)} aria-describedby={described("phone")} />
        {errorFor("phone")}
      </div>
      {showEmail && (
        <div className={cn(!compact && "sm:col-span-2")}>
          <label htmlFor={field("email")} className={label}>Email <span className="font-normal text-muted">(optional)</span></label>
          <input id={field("email")} name="email" type="email" autoComplete="email" className="field" aria-invalid={Boolean(errors.email)} aria-describedby={described("email")} />
          {errorFor("email")}
        </div>
      )}
      {vehicles && vehicles.length > 0 && (
        <div className={cn(!compact && "sm:col-span-2")}>
          <label htmlFor={field("vehicle")} className={label}>Car</label>
          <select id={field("vehicle")} name="vehicle" className="field" defaultValue={defaultVehicle ?? vehicles[0]}>
            {vehicles.map((item) => <option key={item}>{item}</option>)}
          </select>
        </div>
      )}
      <div className="grid grid-cols-[1.4fr_1fr] gap-3">
        <div>
          <label htmlFor={field("date")} className={label}>Travel date</label>
          <input id={field("date")} name="date" type="date" min={todayISO()} className="field px-3" aria-invalid={Boolean(errors.date)} aria-describedby={described("date")} />
          {errorFor("date")}
        </div>
        <div>
          <label htmlFor={field("travellers")} className={label}>People</label>
          <input id={field("travellers")} name="travellers" type="number" min={1} max={99} defaultValue={2} inputMode="numeric" className="field px-3" />
        </div>
      </div>
      <div className={cn(!compact && "sm:col-span-2")}>
        <label htmlFor={field("message")} className={label}>Message <span className="font-normal text-muted">(optional)</span></label>
        <textarea id={field("message")} name="message" rows={compact ? 2 : 4} className="field resize-y" placeholder="Pickup point, places to add, questions..." />
      </div>
      <button type="submit" className={buttonClass("whatsapp", "md", cn("w-full", !compact && "sm:col-span-2"))}>
        <WhatsAppIcon className="size-5" /> {submitLabel}
      </button>
    </form>
  );
}
