import { journalSlugs, renderArticle } from "../render";
export const dynamic = "force-static";
export const dynamicParams = false;
export function generateStaticParams() { return journalSlugs.map(slug => ({ slug })); }
export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const html = renderArticle(slug);
  return html ? new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8" } }) : new Response("Not Found", { status: 404 });
}
