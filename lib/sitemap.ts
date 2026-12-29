import { guides, i18n, siteConfig, type Locale } from './i18n-config'
import { infoPages } from './site-owner'
import { getAbsoluteUrl, getAllNumbers, getAllRanges } from './url-helpers'

// One sitemap per language, so Search Console reports indexing for each language.
// Served by app/sitemap.xml/route.ts (the index) and app/sitemaps/[file]/route.ts.
// hreflang lives in each page's <head> only; do not repeat it here.

interface SitemapEntry {
  url: string
  lastModified: string
}

const BASE_URL = siteConfig.en.domain
const HOME = 'home'

// Date each group of pages last had a meaningful content change. Update an entry
// only when that content really changes: this tells Google a recrawl is worthwhile.
const LAST_UPDATED = {
  home: '2026-07-30',
  infoPages: '2026-12-29',
  languageHubs: '2026-12-29',
  topicPages: '2026-12-29',
  rangePages: '2026-07-30',
  guidePages: '2026-07-30',
  numberPages: '2026-07-30',
}

// Languages whose number pages changed later than LAST_UPDATED.numberPages,
// starting from the given number.
const NUMBER_PAGE_UPDATES: Partial<Record<Locale, { from: number; date: string }>> = {
  en: { from: 3, date: '2026-12-29' },
  uk: { from: 2, date: '2026-12-29' },
  id: { from: 1, date: '2026-12-29' },
  cs: { from: 2, date: '2026-12-29' },
  fi: { from: 2, date: '2026-12-29' },
  pl: { from: 2, date: '2026-12-29' },
  pt: { from: 2, date: '2026-12-29' },
  sv: { from: 2, date: '2026-12-29' },
}

function getLanguageEntries(locale: Locale): SitemapEntry[] {
  const update = NUMBER_PAGE_UPDATES[locale]

  return [
    { url: `${BASE_URL}/${locale}`, lastModified: LAST_UPDATED.languageHubs },
    { url: getAbsoluteUrl(locale), lastModified: LAST_UPDATED.topicPages },
    ...getAllRanges().map(range => ({
      url: getAbsoluteUrl(locale, range),
      lastModified: LAST_UPDATED.rangePages,
    })),
    ...getAllNumbers().map(number => ({
      url: getAbsoluteUrl(locale, number),
      lastModified: update && Number(number) >= update.from ? update.date : LAST_UPDATED.numberPages,
    })),
    ...Object.values(guides[locale]).map(slug => ({
      url: getAbsoluteUrl(locale, slug),
      lastModified: LAST_UPDATED.guidePages,
    })),
  ]
}

function getEntries(id: string): SitemapEntry[] {
  return id === HOME
    ? [
        { url: BASE_URL, lastModified: LAST_UPDATED.home },
        ...infoPages.map(page => ({ url: `${BASE_URL}/${page}`, lastModified: LAST_UPDATED.infoPages })),
      ]
    : getLanguageEntries(id as Locale)
}

const sitemapIds: string[] = [HOME, ...i18n.locales]

/** File names under /sitemaps/, e.g. 'sitemap-en.xml'. */
export const sitemapFiles = sitemapIds.map(id => `sitemap-${id}.xml`)

export function renderSitemapIndex(): string {
  const items = sitemapIds.map(id => {
    const lastModified = getEntries(id).map(entry => entry.lastModified).sort().at(-1)
    return `<sitemap><loc>${BASE_URL}/sitemaps/sitemap-${id}.xml</loc><lastmod>${lastModified}</lastmod></sitemap>`
  })
  return `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${items.join('\n')}
</sitemapindex>
`
}

/** Returns null when the file name is not one of sitemapFiles. */
export function renderSitemap(file: string): string | null {
  const id = sitemapIds[sitemapFiles.indexOf(file)]
  if (!id) return null

  const items = getEntries(id).map(
    ({ url, lastModified }) => `<url><loc>${url}</loc><lastmod>${lastModified}</lastmod></url>`
  )
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${items.join('\n')}
</urlset>
`
}
