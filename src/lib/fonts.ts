import { JetBrains_Mono, Manrope, Space_Grotesk } from "next/font/google";

/** Body text */
export const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

/** Headings and display text */
export const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

/** `// nav` labels, tags, code-flavoured details */
export const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const fontVariables = [manrope.variable, spaceGrotesk.variable, jetbrainsMono.variable].join(
  " ",
);
