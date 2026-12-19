/**
 * Light obfuscation for the public email address: enough to keep it out of the HTML and the
 * React payload that simple scrapers read, while staying trivial to decode in the browser.
 * Not a security measure (the address is public on purpose).
 */

/** "a@b.c" → base64 of the reversed string. Runs on the server. */
export function encodeEmail(email: string): string {
  return btoa([...email].reverse().join(""));
}

/** Inverse of `encodeEmail`. Runs in the browser. */
export function decodeEmail(encoded: string): string {
  return [...atob(encoded)].reverse().join("");
}
