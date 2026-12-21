import { routing } from "@/i18n/routing";

const locales = new Map<string, string>(
  routing.locales.map((locale) => [locale.toLowerCase(), locale]),
);

/** Page files the previous site served, e.g. /index.html or /room.php. */
const legacyDocument = /\.(?:html?|php|aspx?|jsp)$/i;

/**
 * Where a retired old-site URL should go: the home page in the same language.
 * Returns null for every other path, which the router then serves or 404s.
 */
export function legacyRedirect(pathname: string): string | null {
  if (!legacyDocument.test(pathname)) return null;
  // Case-insensitive, matching how next-intl reads the language prefix.
  const first = pathname.split("/").filter(Boolean)[0] ?? "";
  const locale = locales.get(first.toLowerCase());
  return locale && locale !== routing.defaultLocale ? `/${locale}` : "/";
}
