import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Achraf Sakout · Portfolio",
    short_name: "Achraf Sakout",
    description: "Senior Full Stack Developer · Java · Spring · Angular",
    start_url: "/",
    display: "standalone",
    background_color: "#3d3d3d",
    theme_color: "#3d3d3d",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
