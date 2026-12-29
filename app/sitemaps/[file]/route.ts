import { renderSitemap, sitemapFiles } from '@/lib/sitemap'

export const dynamic = 'force-static'
export const dynamicParams = false

export function generateStaticParams() {
  return sitemapFiles.map(file => ({ file }))
}

export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const xml = renderSitemap((await params).file)
  if (!xml) return new Response('Not found', { status: 404 })
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } })
}
