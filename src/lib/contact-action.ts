"use server";

import { headers } from "next/headers";
import { Resend } from "resend";

import { profile } from "@/content/profile";
import {
  CONTACT_LIMITS,
  type ContactField,
  type ContactState,
  validateContact,
} from "@/lib/contact";

/**
 * Contact form Server Action. It is a public POST endpoint (anyone can call it without the UI),
 * so everything is checked here: spam traps, rate limit, validation. Secrets come from env vars
 * that are never exposed to the browser (no NEXT_PUBLIC_ prefix).
 *
 * Env:
 * - RESEND_API_KEY      required to send (without it the form answers "unavailable")
 * - CONTACT_TO_EMAIL    optional, defaults to the address shown on the site
 * - CONTACT_FROM_EMAIL  optional, defaults to Resend's test sender (only delivers to the
 *                       Resend account's own address until a domain is verified)
 */

/** Best effort, per server instance: 3 messages per IP per 10 minutes. */
const RATE_LIMIT = { max: 3, windowMs: 10 * 60 * 1000 };
const recentByIp = new Map<string, number[]>();

function isRateLimited(ip: string, now: number): boolean {
  const recent = (recentByIp.get(ip) ?? []).filter((t) => now - t < RATE_LIMIT.windowMs);
  if (recent.length >= RATE_LIMIT.max) {
    recentByIp.set(ip, recent);
    return true;
  }
  recent.push(now);
  recentByIp.set(ip, recent);
  return false;
}

function field(formData: FormData, name: string): string {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function sendContactMessage(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const values: Record<ContactField, string> = {
    name: field(formData, "name"),
    email: field(formData, "email"),
    message: field(formData, "message"),
  };
  const now = Date.now();

  // Validate first: a person who submits an empty or invalid form must see the errors
  const errors = validateContact(values);
  if (Object.keys(errors).length > 0) return { status: "error", errors, values };

  // Spam traps, on complete submissions only: a hidden field people never fill, and a minimum
  // time to fill the form. Bots get a fake success so they learn nothing.
  const honeypot = field(formData, "company");
  const startedAt = Number(field(formData, "startedAt"));
  if (honeypot || !startedAt || now - startedAt < CONTACT_LIMITS.minFillTime) {
    return { status: "success" };
  }

  const requestHeaders = await headers();
  const ip = requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (isRateLimited(ip, now)) return { status: "error", code: "rateLimited", values };

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn("[contact] RESEND_API_KEY is not set: message not sent.");
    return { status: "error", code: "unavailable", values };
  }

  const to = process.env.CONTACT_TO_EMAIL || profile.email;
  const from = process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>";
  const locale = field(formData, "locale") || "fr";

  const { error } = await new Resend(apiKey).emails.send({
    from,
    to,
    replyTo: values.email,
    subject: `Portfolio · ${values.name}`,
    text: [
      `Nom : ${values.name}`,
      `E-mail : ${values.email}`,
      `Langue du site : ${locale}`,
      "",
      values.message,
    ].join("\n"),
    html: `<p><strong>Nom :</strong> ${escapeHtml(values.name)}<br><strong>E-mail :</strong> ${escapeHtml(values.email)}<br><strong>Langue du site :</strong> ${escapeHtml(locale)}</p><p style="white-space:pre-wrap">${escapeHtml(values.message)}</p>`,
  });

  if (error) {
    // Log the provider's reason on the server only; the visitor gets a generic message
    console.error("[contact] Resend error:", error.name, error.message);
    return { status: "error", code: "failed", values };
  }
  return { status: "success" };
}
