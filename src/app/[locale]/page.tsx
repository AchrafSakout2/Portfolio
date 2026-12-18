import Image from "next/image";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { use } from "react";

import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import type { Locale } from "@/i18n/routing";

export default function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = use(params);
  setRequestLocale(locale as Locale);
  const t = useTranslations();

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
      <div className="absolute top-6 right-6">
        <LanguageSwitcher />
      </div>
      <Image src="/brand/logo-mark.webp" alt="" width={96} height={80} priority />
      <p className="text-accent font-mono text-sm">{`// ${t("Nav.home")}`}</p>
      <h1 className="text-display font-semibold">Achraf Sakout</h1>
      <p className="text-muted-fg">{t("Home.role")}</p>
    </main>
  );
}
