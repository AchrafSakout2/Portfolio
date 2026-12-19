/** Shared between the contact form (client) and its Server Action. No secrets here. */

export const CONTACT_LIMITS = {
  name: { min: 2, max: 100 },
  email: { max: 254 },
  message: { min: 10, max: 5000 },
  /** A human needs at least this long to fill the form (ms). Faster = bot. */
  minFillTime: 3000,
} as const;

export type ContactField = "name" | "email" | "message";
export type FieldError = "required" | "invalid" | "tooShort" | "tooLong";

export type ContactState =
  | { status: "idle" }
  | { status: "success" }
  | {
      status: "error";
      /** Per-field validation errors (translated on the client). */
      errors?: Partial<Record<ContactField, FieldError>>;
      /** Whole-form problem: email service not configured, too many messages, send failure. */
      code?: "unavailable" | "rateLimited" | "failed";
      /** What the visitor typed, so the form can be refilled after the round trip. */
      values: Record<ContactField, string>;
    };

export const initialContactState: ContactState = { status: "idle" };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Server-side validation (the client is never trusted). */
export function validateContact(values: Record<ContactField, string>) {
  const errors: Partial<Record<ContactField, FieldError>> = {};
  const { name, email, message } = values;

  if (!name) errors.name = "required";
  else if (name.length < CONTACT_LIMITS.name.min) errors.name = "tooShort";
  else if (name.length > CONTACT_LIMITS.name.max) errors.name = "tooLong";

  if (!email) errors.email = "required";
  else if (email.length > CONTACT_LIMITS.email.max || !EMAIL_RE.test(email))
    errors.email = "invalid";

  if (!message) errors.message = "required";
  else if (message.length < CONTACT_LIMITS.message.min) errors.message = "tooShort";
  else if (message.length > CONTACT_LIMITS.message.max) errors.message = "tooLong";

  return errors;
}
