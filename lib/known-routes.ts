import { routing } from "@/i18n/routing";
import { getRoom, getStay } from "./stays";

const documents = new Set(["policies", "privacy", "terms"]);
const locales = new Set<string>(routing.locales);

/** Splits an optional locale prefix off a pathname. */
export function splitLocale(pathname: string): {
  locale: string | null;
  segments: string[];
} {
  const segments = pathname.split("/").filter(Boolean);
  if (segments[0] && locales.has(segments[0])) {
    return { locale: segments[0], segments: segments.slice(1) };
  }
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
