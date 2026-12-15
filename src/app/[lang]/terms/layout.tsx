import { getContentMetadata, resolveLang, SUPPORTED_LANGS } from '@/lib/seo';

import { termsCopy } from '@/lib/marketing/legal';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const lang = resolveLang((await params).lang);
  const { title, description } = termsCopy[lang];
  return getContentMetadata(lang, '/terms', title, description, SUPPORTED_LANGS);
}

export default function Layout({ children }: { children: React.ReactNode }) { return children; }
