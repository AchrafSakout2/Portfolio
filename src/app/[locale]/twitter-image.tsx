import OpenGraphImage, { generateStaticParams } from "./opengraph-image";

// Same card as Open Graph. Config is redeclared because Next reads it statically per file.
export const alt = "Achraf Sakout · Full Stack · Java · Spring Boot · Angular";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default OpenGraphImage;
export { generateStaticParams };
