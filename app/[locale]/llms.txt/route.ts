import { routing } from "@/i18n/routing";
import { llmsResponse } from "@/lib/llms";

// Per-language summary for AI assistants; English lives at /llms.txt.
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales
    .filter((locale) => locale !== routing.defaultLocale)
    .map((locale) => ({ locale }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ locale: string }> },
) {
  return llmsResponse((await params).locale);
}
