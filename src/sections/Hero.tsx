import Image from "next/image";
import { getTranslations } from "next-intl/server";

import { Button, Container } from "@/components/ui";
import { getContent } from "@/content";
import type { Locale } from "@/i18n/routing";

/** First screen: who, what, proof, and two calls to action. Holds the page's only <h1>. */
export async function Hero({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "Hero" });
  const { profile } = getContent(locale);

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[calc(100dvh-4rem)] flex-col justify-center overflow-hidden py-16 sm:py-20"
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
          <p className="font-mono text-sm text-accent sm:text-base">{`// ${t("greeting")}`}</p>

          <h1 id="hero-title" className="mt-4 text-display font-semibold">
            {profile.name}
          </h1>

          <p className="mt-6 font-display text-h3 text-fg">
            {profile.role}
            <span className="mt-1 block font-mono text-base text-muted-fg sm:text-lg">
              {profile.stackLine}
            </span>
          </p>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-fg">{profile.tagline}</p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button href="#work" size="lg">
              {t("ctaWork")}
            </Button>
            <Button href="#contact" variant="outline" size="lg">
              {t("ctaContact")}
            </Button>
          </div>
        </div>

        {/* Brand mark, desktop only */}
        <div aria-hidden className="hidden justify-center lg:col-span-4 lg:flex">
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
        <dl className="grid gap-6 border-t border-border pt-8 sm:grid-cols-3">
          {profile.stats.map((stat) => (
            <div key={stat.value} className="flex flex-col-reverse gap-1">
              <dt className="text-sm text-muted-fg">{stat.label}</dt>
              <dd className="font-display text-3xl font-semibold text-accent sm:text-4xl">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-sm">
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
