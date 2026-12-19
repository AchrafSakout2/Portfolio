import Image from "next/image";
import { getTranslations } from "next-intl/server";

import { Button, Container } from "@/components/ui";
import { getContent } from "@/content";
import type { Locale } from "@/i18n/routing";

/**
 * First screen: who, what, proof, and two calls to action. Holds the page's only <h1>.
 * The intro is pure CSS (staggered fade-up): it starts at first paint instead of waiting for
 * hydration, so the hero (and the LCP) never sits hidden while JavaScript loads.
 */
export async function Hero({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "Hero" });
  const { profile } = getContent(locale);

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[calc(100dvh-4rem)] flex-col justify-center overflow-clip py-16 sm:py-20"
    >
      {/* Decorative background */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-grid" />
      <div aria-hidden className="absolute -top-32 -left-32 -z-10 size-[28rem] glow-accent" />
      <div
        aria-hidden
        className="absolute right-[-10%] bottom-[-20%] -z-10 hidden size-[36rem] glow-accent lg:block"
      />

      <Container className="grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <p className="animate-fade-up font-mono text-sm text-accent sm:text-base">{`// ${t("greeting")}`}</p>

          <h1
            id="hero-title"
            className="mt-4 animate-fade-up text-display font-semibold [animation-delay:80ms]"
          >
            {profile.name}
          </h1>

          <p className="mt-6 animate-fade-up font-display text-h3 text-fg [animation-delay:160ms]">
            {profile.role}
            <span className="mt-1 block font-mono text-base text-muted-fg sm:text-lg">
              {profile.stackLine}
            </span>
          </p>

          <p className="mt-6 max-w-2xl animate-fade-up text-lg leading-relaxed text-muted-fg [animation-delay:240ms]">
            {profile.tagline}
          </p>

          <div className="mt-10 flex animate-fade-up flex-col gap-3 [animation-delay:320ms] sm:flex-row">
            <Button href="#work" size="lg">
              {t("ctaWork")}
            </Button>
            <Button href="#contact" variant="outline" size="lg">
              {t("ctaContact")}
            </Button>
          </div>
        </div>

        {/* Brand mark, desktop only */}
        <div
          aria-hidden
          className="hidden animate-fade-up justify-center [animation-delay:200ms] lg:col-span-4 lg:flex"
        >
          <Image
            src="/brand/logo-mark.webp"
            alt=""
            width={320}
            height={267}
            priority
            className="opacity-90 drop-shadow-[0_0_60px_rgb(196_227_38/0.25)]"
          />
        </div>
      </Container>

      <Container className="mt-16 sm:mt-20">
        <dl className="grid animate-fade-up gap-6 border-t border-border pt-8 [animation-delay:400ms] sm:grid-cols-3">
          {profile.stats.map((stat) => (
            <div key={stat.value} className="flex flex-col-reverse gap-1">
              <dt className="text-sm text-muted-fg">{stat.label}</dt>
              <dd className="font-display text-3xl font-semibold text-accent sm:text-4xl">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-8 flex animate-fade-up flex-wrap items-center gap-x-6 gap-y-2 font-mono text-sm [animation-delay:480ms]">
          <span className="text-muted-fg">{`// ${t("clients")}`}</span>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {profile.clients.map((client) => (
              <li key={client} className="font-semibold tracking-wide text-fg">
                {client}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
