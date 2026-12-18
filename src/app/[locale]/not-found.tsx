import { useTranslations } from "next-intl";

import { Button } from "@/components/ui";

export default function NotFound() {
  const t = useTranslations("NotFound");

  return (
    <section className="flex flex-1 flex-col items-center justify-center gap-6 px-5 py-16 text-center">
      <p className="font-mono text-sm text-accent">{"// 404"}</p>
      <h1 className="text-h2 font-semibold">{t("title")}</h1>
      <p className="max-w-md text-muted-fg">{t("description")}</p>
      <Button href="/">{t("back")}</Button>
    </section>
  );
}
