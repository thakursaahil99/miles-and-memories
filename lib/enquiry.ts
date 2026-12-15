import { site } from "@/data/site";

export type Enquiry = {
  source: string;
  name: string;
  phone: string;
  email?: string;
  packageName?: string;
  vehicle?: string;
  travelStyle?: string;
  destinations?: string;
  needs?: string;
  travelDate?: string;
  days?: string;
  travellers?: string;
  hotel?: string;
  message?: string;
};

/** Field order and labels, shared by the WhatsApp message and the email */
export const enquiryFields: [keyof Enquiry, string][] = [
  ["packageName", "Package"],
  ["vehicle", "Car"],
  ["name", "Name"],
  ["phone", "Phone"],
  ["email", "Email"],
  ["travelStyle", "Travelling as"],
  ["destinations", "Destination"],
  ["needs", "Need"],
  ["travelDate", "Travel date"],
  ["days", "Duration"],
  ["travellers", "Travellers"],
  ["hotel", "Hotel preference"],
  ["message", "Special requests"],
];

export function whatsappUrl(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function enquiryMessage(enquiry: Enquiry) {
  const lines = enquiryFields
    .filter(([key]) => enquiry[key])
    .map(([key, label]) => `*${label}:* ${enquiry[key]}`);
  return [`Hi ${site.name}! I'd like help planning a trip.`, "", ...lines].join("\n");
}

/**
 * Call this directly inside a submit handler. WhatsApp has to open in the same tick as the
 * click, otherwise browsers treat it as a pop-up and block it.
 */
export function submitEnquiry(enquiry: Enquiry): string {
  const url = whatsappUrl(enquiryMessage(enquiry));
  window.open(url, "_blank", "noopener,noreferrer");
  fetch("/api/enquiry", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(enquiry),
    keepalive: true,
  }).catch(() => {
    // WhatsApp is the main channel, so a failed log must never block the visitor.
  });
  return url;
}

export const defaultWhatsappUrl = whatsappUrl(
  `Hi ${site.name}! I'd like to know more about your tours.`,
);
