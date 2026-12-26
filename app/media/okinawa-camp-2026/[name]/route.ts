import { practiceChunks } from "@/lib/okinawa-camp-media/practice.jpg";
import { shootingChunks } from "@/lib/okinawa-camp-media/shooting.jpg";

/**
 * Serves the Okinawa Camp 2026 article photos under
 * /media/okinawa-camp-2026/<name>.
 *
 * The JPEG bytes are stored as base64 text modules under
 * lib/okinawa-camp-media/ because the GitHub snapshot push that feeds
 * this site's preview line transports UTF-8 files only (same mechanism
 * as /files/<name>). The decoded bytes are identical to the original
 * photos (SHA-256 verified when the modules were generated); responses
 * are statically generated and immutable.
 */
const FILES: Record<string, string[]> = {
  "practice.jpg": practiceChunks,
  "shooting.jpg": shootingChunks,
};

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(FILES).map((name) => ({ name }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ name: string }> },
) {
  const { name } = await params;
  const chunks = FILES[name];
  if (!chunks) {
    return new Response("Not found", { status: 404 });
  }
  const bytes = Buffer.from(chunks.join(""), "base64");
  return new Response(bytes, {
    headers: {
      "content-type": "image/jpeg",
      "content-length": String(bytes.length),
      "cache-control": "public, max-age=31536000, immutable",
    },
  });
}
