"use client";

import { useTranslations } from "next-intl";
import { useRef, useState, useSyncExternalStore } from "react";

import { CheckIcon, CopyIcon, MailIcon } from "@/components/icons";
import { decodeEmail } from "@/lib/obfuscate";
import { cn } from "@/lib/cn";

const noop = () => () => {};

/**
 * Email address + copy button. The server only sends the encoded address (see lib/obfuscate),
 * so it never appears in the HTML or the React payload; the browser decodes it after hydration.
 */
export function EmailCopy({ encoded }: { encoded: string }) {
  const t = useTranslations("Sections.contact");
  // null on the server and during hydration, the decoded address in the browser
  const email = useSyncExternalStore(
    noop,
    () => decodeEmail(encoded),
    () => null,
  );
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  async function copy() {
    if (!email) return;
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus("idle"), 2500);
  }

  return (
    <div className="flex items-center gap-2 rounded-2xl border border-border bg-bg p-2 pl-4">
      <MailIcon size={20} className="shrink-0 text-accent" />

      <div className="min-w-0 flex-1">
        <p className="font-mono text-xs text-muted-fg">{t("email")}</p>
        {email ? (
          <a
            href={`mailto:${email}`}
            className="-my-2 block py-2 font-semibold [overflow-wrap:anywhere] text-fg underline-offset-4 transition-colors hover:text-accent hover:underline sm:text-lg"
          >
            {/* Allow a line break only after the @ on narrow screens */}
            {email.split("@")[0]}@<wbr />
            {email.split("@")[1]}
          </a>
        ) : (
          <>
            <span
              aria-hidden
              className="mt-1 block h-5 w-48 max-w-full animate-pulse rounded bg-surface-2"
            />
            <span className="sr-only">{t("emailLoading")}</span>
            <noscript>
              <span className="block font-semibold">{t("noscript")}</span>
            </noscript>
          </>
        )}
      </div>

      <button
        type="button"
        onClick={copy}
        disabled={!email}
        aria-label={t("copy")}
        className={cn(
          "inline-flex touch-target shrink-0 items-center justify-center rounded-xl border transition-colors",
          status === "copied"
            ? "border-accent bg-accent text-on-accent"
            : "border-border text-fg hover:border-accent hover:text-accent",
        )}
      >
        {status === "copied" ? <CheckIcon size={18} /> : <CopyIcon size={18} />}
      </button>

      {/* Announces the result of the copy to screen readers */}
      <p aria-live="polite" className="sr-only">
        {status === "copied" ? t("copied") : status === "failed" ? t("copyFailed") : ""}
      </p>
    </div>
  );
}
