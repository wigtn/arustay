import { routing } from "@/i18n/routing";
import { getRoom, getStay } from "./stays";

const documents = new Set(["policies", "privacy", "terms"]);
const locales = new Map<string, string>(
  routing.locales.map((locale) => [locale.toLowerCase(), locale]),
);

/** Splits an optional locale prefix off a pathname. */
export function splitLocale(pathname: string): {
  locale: string | null;
  segments: string[];
} {
  const segments = pathname.split("/").filter(Boolean);
  // Case-insensitive, so /zh-hant reaches next-intl, which fixes the case.
  const locale = segments[0] && locales.get(segments[0].toLowerCase());
  if (locale) return { locale, segments: segments.slice(1) };
  return { locale: null, segments };
}

/** True when the path (after any locale prefix) is a page this site serves. */
export function isKnownPath(segments: string[]): boolean {
  const [first, second, third, fourth, ...rest] = segments;
  if (rest.length) return false;
  if (!first) return true; // home
  if (!second) return documents.has(first);
  if (first !== "locations") return false;
  const stay = getStay(second);
  if (!stay) return false;
  if (!third) return true;
  return third === "rooms" && !!fourth && !!getRoom(stay, fourth);
}
