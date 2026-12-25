// A short overview for AI assistants (llmstxt.org), written from the same facts as the page.
import { LLMS_OVERVIEW } from "@/lib/llms";

export const dynamic = "force-static";

export function GET(): Response {
  return new Response(LLMS_OVERVIEW, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
