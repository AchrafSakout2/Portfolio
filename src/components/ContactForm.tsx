"use client";

import { useLocale, useTranslations } from "next-intl";
import { useActionState, useEffect, useRef, useState } from "react";

import { CheckIcon } from "@/components/icons";
import { buttonClasses } from "@/components/ui";
import { CONTACT_LIMITS, type ContactField, initialContactState } from "@/lib/contact";
import { sendContactMessage } from "@/lib/contact-action";
import { cn } from "@/lib/cn";

const fields: ContactField[] = ["name", "email", "message"];

/** Contact form → Server Action (Resend). Remounted with a new key to send another message. */
export function ContactForm() {
  const [round, setRound] = useState(0);
  return <ContactFormInner key={round} onReset={() => setRound((r) => r + 1)} />;
}

function ContactFormInner({ onReset }: { onReset: () => void }) {
  const t = useTranslations("Sections.contact.form");
  const locale = useLocale();
  const [state, formAction, pending] = useActionState(sendContactMessage, initialContactState);
  const formRef = useRef<HTMLFormElement>(null);
  /** Time trap: when the visitor started filling the form. A ref survives React's form reset. */
  const startedAt = useRef(0);
  const successRef = useRef<HTMLDivElement>(null);

  const errors = state.status === "error" ? (state.errors ?? {}) : {};
  const values = state.status === "error" ? state.values : undefined;

  // After a round trip: move focus to the first invalid field, or to the success message
  useEffect(() => {
    if (state.status === "success") successRef.current?.focus();
    if (state.status === "error" && state.errors) {
      const first = fields.find((f) => state.errors?.[f]);
      if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
    }
  }, [state]);

  function markStart() {
    if (!startedAt.current) startedAt.current = Date.now();
  }

  // Add the start time when submitting (not a hidden input: React clears inputs after each action)
  function submit(formData: FormData) {
    formData.set("startedAt", String(startedAt.current));
    formAction(formData);
  }

  if (state.status === "success") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="rounded-2xl border border-accent/50 bg-accent/10 p-6 outline-none"
      >
        <p className="flex items-center gap-3 font-semibold text-fg">
          <span className="inline-flex size-8 items-center justify-center rounded-full bg-accent text-on-accent">
            <CheckIcon size={18} />
          </span>
          {t("successTitle")}
        </p>
        <p className="mt-2 text-muted-fg">{t("successText")}</p>
        <button
          type="button"
          onClick={onReset}
          className={buttonClasses({ variant: "outline", className: "mt-5" })}
        >
          {t("again")}
        </button>
      </div>
    );
  }

  const inputClasses = (invalid: boolean) =>
    cn(
      "w-full rounded-xl border bg-bg px-4 py-3 text-fg transition-colors placeholder:text-muted-fg focus:border-accent focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
      invalid ? "border-red-400" : "border-border hover:border-muted",
    );

  const errorText = (f: ContactField) => {
    const e = errors[f];
    return e ? t(`errors.${f}.${e}` as "errors.name.required") : null;
  };

  return (
    <form
      ref={formRef}
      action={submit}
      onFocusCapture={markStart}
      noValidate
      aria-describedby={state.status === "error" ? "contact-form-status" : undefined}
      className="grid gap-5"
    >
      <h3 className="font-display text-xl font-semibold">{t("title")}</h3>

      {/* Whole-form status: validation summary or sending problem */}
      <p id="contact-form-status" role="alert" className="empty:hidden">
        {state.status === "error" &&
          (state.code ? (
            <span className="block rounded-xl border border-red-400/60 bg-red-400/10 p-4 text-fg">
              {t(state.code)}
            </span>
          ) : (
            <span className="block text-sm text-red-300">{t("summary")}</span>
          ))}
      </p>

      <div className="grid gap-5 sm:grid-cols-2">
        {(["name", "email"] as const).map((f) => (
          <div key={f} className="grid gap-2">
            <label htmlFor={`contact-${f}`} className="text-sm font-semibold">
              {t(f)} <span className="font-normal text-muted-fg">{t("required")}</span>
            </label>
            <input
              id={`contact-${f}`}
              name={f}
              type={f === "email" ? "email" : "text"}
              autoComplete={f}
              inputMode={f === "email" ? "email" : undefined}
              required
              maxLength={f === "name" ? CONTACT_LIMITS.name.max : CONTACT_LIMITS.email.max}
              defaultValue={values?.[f]}
              aria-invalid={errors[f] ? true : undefined}
              aria-describedby={errors[f] ? `contact-${f}-error` : undefined}
              className={inputClasses(Boolean(errors[f]))}
            />
            {errors[f] && (
              <p id={`contact-${f}-error`} className="text-sm text-red-300">
                {errorText(f)}
              </p>
            )}
          </div>
        ))}
      </div>

      <div className="grid gap-2">
        <label htmlFor="contact-message" className="text-sm font-semibold">
          {t("message")} <span className="font-normal text-muted-fg">{t("required")}</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={6}
          maxLength={CONTACT_LIMITS.message.max}
          defaultValue={values?.message}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={
            errors.message ? "contact-message-error contact-message-hint" : "contact-message-hint"
          }
          className={cn(inputClasses(Boolean(errors.message)), "resize-y")}
        />
        <p id="contact-message-hint" className="text-sm text-muted-fg">
          {t("messageHint")}
        </p>
        {errors.message && (
          <p id="contact-message-error" className="text-sm text-red-300">
            {errorText("message")}
          </p>
        )}
      </div>

      {/* Spam traps: hidden from people and assistive tech, bots tend to fill them */}
      <div aria-hidden className="absolute -left-[9999px] size-px overflow-hidden">
        <label htmlFor="contact-company">{t("companyLabel")}</label>
        <input id="contact-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <input type="hidden" name="locale" value={locale} />

      <div>
        <button
          type="submit"
          disabled={pending}
          aria-disabled={pending}
          className={buttonClasses({ size: "lg", className: "w-full sm:w-auto" })}
        >
          {pending ? t("sending") : t("submit")}
        </button>
      </div>
    </form>
  );
}
