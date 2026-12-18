import Image from "next/image";
import { getTranslations } from "next-intl/server";

import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { Container } from "@/components/ui";
import { profile } from "@/content/profile";
import type { Locale } from "@/i18n/routing";

import { BackToTop } from "./BackToTop";

const socials = [
  { href: profile.social.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
  { href: profile.social.github, label: "GitHub", Icon: GitHubIcon },
];

export async function SiteFooter({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "Footer" });

  return (
    <footer className="border-t border-border safe-x pb-safe">
      <Container className="flex flex-col gap-8 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <Image src="/brand/logo-mark.webp" alt="" width={29} height={24} />
          <div className="text-sm">
            <p className="font-semibold">{profile.name}</p>
            <p className="text-muted-fg">{profile.location[locale]}</p>
          </div>
        </div>

        <ul className="flex items-center gap-2" aria-label={t("social")}>
          {socials.map(({ href, label, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${label} (${t("newTab")})`}
                className="inline-flex touch-target items-center justify-center rounded-full border border-border text-muted-fg transition-colors hover:border-accent hover:text-accent"
              >
                <Icon size={18} />
              </a>
            </li>
          ))}
        </ul>
      </Container>

      {/* Extra bottom space on mobile so the floating back-to-top button never covers the text */}
      <Container className="border-t border-border pt-6 pb-24 sm:pb-6">
        <p className="font-mono text-xs text-muted-fg">
          © {profile.name} · {t("builtWith")}
        </p>
      </Container>

      <BackToTop />
    </footer>
  );
}
