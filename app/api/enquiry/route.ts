import { NextResponse } from "next/server";
import { site } from "@/data/site";
import { enquiryFields, type Enquiry } from "@/lib/enquiry";
import { isEmail, normalisePhone } from "@/lib/utils";

const MAX_LENGTH = 1000;

function clean(value: unknown) {
  return typeof value === "string" ? value.trim().slice(0, MAX_LENGTH) : undefined;
}

/**
 * Receives every enquiry. WhatsApp is the main channel, so this only records a copy.
 * Today it writes to the server log (Vercel > Project > Logs).
 * To get emails too: create a free Resend account, verify your domain, and set
 * RESEND_API_KEY, ENQUIRY_TO_EMAIL and ENQUIRY_FROM_EMAIL in Vercel. No code change needed.
 */
export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const enquiry = Object.fromEntries(
    [["source", "Source"], ...enquiryFields].map(([key]) => [key, clean(body[key])]),
  ) as Enquiry;

  const phone = normalisePhone(enquiry.phone ?? "");
  if (!enquiry.name || !phone) {
    return NextResponse.json({ ok: false, error: "Name and a valid phone number are required" }, { status: 422 });
  }
  enquiry.phone = phone;
  if (enquiry.email && !isEmail(enquiry.email)) enquiry.email = undefined;

  console.log("[enquiry]", JSON.stringify({ receivedAt: new Date().toISOString(), ...enquiry }));

  await sendEmail(enquiry).catch((error) => console.error("[enquiry] email failed", error));

  return NextResponse.json({ ok: true });
}

async function sendEmail(enquiry: Enquiry) {
  const { RESEND_API_KEY, ENQUIRY_TO_EMAIL, ENQUIRY_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !ENQUIRY_TO_EMAIL || !ENQUIRY_FROM_EMAIL) return;

  const escape = (text: string) =>
    text.replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`);
  const rows = enquiryFields
    .filter(([key]) => enquiry[key])
    .map(([key, label]) => `<tr><td style="padding:4px 12px 4px 0"><b>${label}</b></td><td>${escape(String(enquiry[key]))}</td></tr>`)
    .join("");

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: ENQUIRY_FROM_EMAIL,
      to: ENQUIRY_TO_EMAIL,
      reply_to: enquiry.email || undefined,
      subject: `New enquiry from ${enquiry.name} (${enquiry.source ?? "website"})`,
      html: `<h2>New ${escape(site.name)} enquiry</h2><table>${rows}</table>`,
    }),
  });
  if (!response.ok) throw new Error(`Resend responded ${response.status}: ${await response.text()}`);
}
