import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";

import { Button, Container, SectionTitle, Tag } from "@/components/ui";
import { getContent } from "@/content";
import { type Locale, routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/styleguide">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  return buildMetadata({ locale, path: "/styleguide", title: "Style guide", noIndex: true });
}

const swatches = [
  { name: "bg · Volcanic Slag", className: "bg-bg", hex: "#3D3D3D", ratio: "—" },
  { name: "surface", className: "bg-surface", hex: "#333333", ratio: "—" },
  { name: "surface-2", className: "bg-surface-2", hex: "#474747", ratio: "—" },
  { name: "fg · Alpine Ice", className: "bg-fg", hex: "#EBECEE", ratio: "9.2:1" },
  { name: "accent · Lichen Green", className: "bg-accent", hex: "#C4E326", ratio: "7.4:1" },
  { name: "muted-fg", className: "bg-muted-fg", hex: "#B0B2B5", ratio: "5.1:1" },
  {
    name: "muted · Summit Stone",
    className: "bg-muted",
    hex: "#8A8C8F",
    ratio: "3.2:1 (large/UI only)",
  },
];

/** Dev-only visual check of the design system. Returns 404 in production. */
export default async function StyleGuide({ params }: PageProps<"/[locale]/styleguide">) {
  if (process.env.NODE_ENV === "production") notFound();
  const { locale } = await params;
  const c = getContent(locale as Locale);

  return (
    <Container as="div" className="space-y-20 py-20">
      <SectionTitle
        eyebrow="styleguide"
        title="Design"
        highlight="system"
        intro="Tokens, typography and base components. Contrast ratios are measured against the page background."
      />

      <section aria-labelledby="colors" className="space-y-6">
        <h3 id="colors" className="text-h3">
          Colours
        </h3>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {swatches.map((s) => (
            <li
              key={s.name}
              className="overflow-hidden rounded-card border border-border bg-surface"
            >
              <div className={`h-20 ${s.className}`} />
              <div className="space-y-1 p-4">
                <p className="text-sm font-semibold">{s.name}</p>
                <p className="font-mono text-xs text-muted-fg">
                  {s.hex} · {s.ratio}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="type" className="space-y-6">
        <h3 id="type" className="text-h3">
          Typography
        </h3>
        <p className="font-mono text-sm text-accent">{"// home"}</p>
        <p className="font-display text-display font-semibold">Achraf Sakout</p>
        <p className="text-h2 font-semibold">
          Section <span className="text-accent">title</span>
        </p>
        <p className="text-h3">Card heading: Space Grotesk</p>
        <p className="max-w-2xl text-lg leading-relaxed">
          Body text in Manrope. Développeur Full Stack Senior : Java, Spring Boot et Angular.
        </p>
        <p className="max-w-2xl text-muted-fg">Secondary text uses muted-fg for AA contrast.</p>
      </section>

      <section aria-labelledby="components" className="space-y-6">
        <h3 id="components" className="text-h3">
          Components
        </h3>
        <div className="flex flex-wrap items-center gap-4">
          <Button href="#">Primary</Button>
          <Button href="#" variant="outline">
            Outline
          </Button>
          <Button variant="ghost">Ghost</Button>
          <Button size="lg">Large</Button>
          <Button disabled>Disabled</Button>
        </div>
        <div className="flex flex-wrap gap-2">
          {["Java", "Spring Boot", "Angular", "TypeScript", "MCP", "Azure DevOps"].map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
        <div className="max-w-md rounded-card border border-border bg-surface p-6 transition-colors hover:bg-surface-2">
          <p className="text-h3">Card</p>
          <p className="mt-2 text-muted-fg">Surface with border. Hover raises to surface-2.</p>
        </div>
      </section>
      <section aria-labelledby="content" className="space-y-6">
        <h3 id="content" className="text-h3">
          Content ({locale})
        </h3>
        <ul className="grid gap-2 font-mono text-sm text-muted-fg sm:grid-cols-2">
          <li>expertise: {c.expertise.length}</li>
          <li>experience: {c.experience.length}</li>
          <li>skill groups: {c.skills.length}</li>
          <li>education: {c.education.length}</li>
          <li>
            projects: {c.projects.length} (
            {c.projectCategories.map((p) => `${p.label} ${p.count}`).join(" / ")})
          </li>
          <li>
            testimonials: {c.testimonials.length}
            {c.testimonials.some((t) => t.placeholder) ? " (placeholders)" : " (local file)"}
          </li>
        </ul>
        <div className="rounded-card border border-border bg-surface p-6">
          <p className="font-mono text-xs text-accent">{`// ${c.experience[0].period.start} – ${c.experience[0].period.end ?? "…"}`}</p>
          <p className="mt-2 text-h3">
            {c.experience[0].role} @ {c.experience[0].company}
          </p>
          <p className="mt-2 text-muted-fg">{c.profile.tagline}</p>
        </div>
        <ul className="grid gap-4 md:grid-cols-2">
          {c.projects.map((p) => (
            <li key={p.slug} className="rounded-card border border-border bg-surface p-6">
              <p className="font-mono text-xs text-accent">
                {p.sector} · {p.year}
              </p>
              <p className="mt-2 font-display text-lg font-semibold">{p.title}</p>
              {p.metric && (
                <p className="mt-1 text-sm">
                  <span className="text-accent">{p.metric.value}</span> {p.metric.label}
                </p>
              )}
            </li>
          ))}
        </ul>
        <ul className="grid gap-4 md:grid-cols-2">
          {c.testimonials.map((t) => (
            <li key={t.id} className="rounded-card border border-border bg-surface p-6">
              <p className="text-muted-fg">“{t.quote}”</p>
              <p className="mt-3 font-semibold">{t.name}</p>
            </li>
          ))}
        </ul>
      </section>
    </Container>
  );
}
