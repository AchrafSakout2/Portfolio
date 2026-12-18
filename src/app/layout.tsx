import type { Metadata, Viewport } from "next";

import { fontVariables } from "@/lib/fonts";

import "./globals.css";

export const metadata: Metadata = {
  title: "Achraf Sakout · Développeur Full Stack Senior",
  description:
    "Portfolio of Achraf Sakout, Senior Full Stack Developer (Java, Spring Boot, Angular) based in Casablanca.",
};

export const viewport: Viewport = {
  themeColor: "#3d3d3d",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${fontVariables} h-full`}>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
