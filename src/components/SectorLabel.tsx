/**
 * Client sector for a case study. With a `code` (e.g. "UVE"), shows the code and reveals
 * the sector in a bubble on hover, keyboard focus or tap. Screen readers get both.
 */
export function SectorLabel({ sector, code }: { sector: string; code?: string }) {
  if (!code) return <>{sector}</>;

  return (
    <span className="group/sector relative z-10 inline-block">
      <abbr
        tabIndex={0}
        className="cursor-help underline decoration-dotted underline-offset-4 outline-offset-2"
      >
        {code}
      </abbr>
      <span className="sr-only">{` (${sector})`}</span>
      <span
        aria-hidden
        className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 -translate-x-1/2 translate-y-1 rounded-lg bg-fg px-3 py-1.5 font-sans text-xs font-semibold whitespace-nowrap text-bg opacity-0 shadow-lg transition-[opacity,transform] duration-200 group-focus-within/sector:translate-y-0 group-focus-within/sector:opacity-100 group-hover/sector:translate-y-0 group-hover/sector:opacity-100 after:absolute after:top-full after:left-1/2 after:-translate-x-1/2 after:border-4 after:border-transparent after:border-t-fg"
      >
        {sector}
      </span>
    </span>
  );
}
