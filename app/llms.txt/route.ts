import { routing } from "@/i18n/routing";
import { llmsResponse } from "@/lib/llms";

// English summary for AI assistants. Other languages: /ko/llms.txt, /ja/llms.txt, /zh/llms.txt, /zh-Hant/llms.txt
export const dynamic = "force-static";

export function GET() {
  return llmsResponse(routing.defaultLocale);
}
