import type { ReactNode } from "react";

import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/cn";

type SectionTitleProps = {
  /** Mono label shown above the title, rendered as `// eyebrow`. */
  eyebrow?: string;
  /** Main title. */
  title: ReactNode;
  /** Optional second word/line, shown in the accent colour. */
  highlight?: ReactNode;
  /** Optional intro paragraph. */
  intro?: ReactNode;
  id?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionTitle({
  eyebrow,
  title,
  highlight,
  intro,
  id,
  align = "left",
  className,
}: SectionTitleProps) {
  return (
    <Reveal
      as="header"
      className={cn("mb-12 max-w-3xl", align === "center" && "mx-auto text-center", className)}
    >
      {eyebrow && <p className="mb-4 font-mono text-sm text-accent">{`// ${eyebrow}`}</p>}
      <h2 id={id} className="text-h2 font-semibold">
        {title}
        {highlight && (
          <>
            {" "}
            <span className="text-accent">{highlight}</span>
          </>
        )}
      </h2>
      {intro && <p className="mt-6 text-lg leading-relaxed text-muted-fg">{intro}</p>}
    </Reveal>
  );
}
