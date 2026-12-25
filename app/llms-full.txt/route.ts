// Everything the page says, as plain Markdown for AI assistants.
import { LLMS_FULL } from "@/lib/llms";

export const dynamic = "force-static";

export function GET(): Response {
  return new Response(LLMS_FULL, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
