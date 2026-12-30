import { renderJournal } from "./render";
export const dynamic = "force-static";
export function GET() {
  return new Response(renderJournal(), { headers: { "Content-Type": "text/html; charset=utf-8" } });
}
