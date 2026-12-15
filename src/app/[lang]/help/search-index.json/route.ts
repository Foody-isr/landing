import { getHelpArticles } from "@/lib/help/content";
import { searchIndex } from "@/lib/help/search.mjs";
import { SUPPORTED_LANGS, resolveLang } from "@/lib/seo";

export const dynamic = "force-static";
export const dynamicParams = false;
export function generateStaticParams() {
  return SUPPORTED_LANGS.map((lang) => ({ lang }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ lang: string }> },
) {
  const { lang } = await params;
  return Response.json(searchIndex(getHelpArticles(resolveLang(lang))), {
    headers: {
      "X-Robots-Tag": "noindex",
      "Cache-Control": "public, max-age=300",
    },
  });
}
