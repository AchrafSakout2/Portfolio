/**
 * Renders structured data as a JSON-LD script tag.
 * `<` is escaped so content can never close the script tag early (XSS-safe).
 */
export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
