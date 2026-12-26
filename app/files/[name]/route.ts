import { zhCnChunks } from "@/lib/manual-pdf-data/rba-hosting-manual-zh-cn.pdf";
import { enChunks } from "@/lib/manual-pdf-data/rba-hosting-manual-en.pdf";
import { clinicZhCnChunks } from "@/lib/manual-pdf-data/rba-clinic-programme-zh-cn.pdf";

/**
 * Serves the designed PDF assets under /files/<name>.
 *
 * The PDFs' bytes are stored as base64 text modules under
 * lib/manual-pdf-data/ because the GitHub snapshot push that feeds this
 * site's preview line transports UTF-8 files only. The decoded bytes are
 * identical to the designed PDFs (SHA-256 verified at build time of the
 * wiring change); responses are statically generated and immutable.
 */
const FILES: Record<string, string[]> = {
  "rba-hosting-manual-zh-cn.pdf": zhCnChunks,
  "rba-hosting-manual-en.pdf": enChunks,
  "rba-clinic-programme-zh-cn.pdf": clinicZhCnChunks,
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
      "content-type": "application/pdf",
      "content-length": String(bytes.length),
      "cache-control": "public, max-age=31536000, immutable",
      "content-disposition": `inline; filename="${name}"`,
    },
  });
}
