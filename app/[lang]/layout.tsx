import { i18n, type Locale } from '@/lib/i18n-config'
import { rootMetadata } from '@/lib/root-metadata'
import AdSenseScript from '@/app/components/shared/AdSenseScript'
import '../globals.css'

export const metadata = rootMetadata

// Root layout for every localized page, so <html lang> matches the page's language.
export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ lang: string }>
}) {
  const { lang } = await params
  const locale = i18n.locales.includes(lang as Locale) ? lang : 'en'

  return (
    // pt content is Brazilian Portuguese (matches Content-Language in next.config.js)
    <html lang={locale === 'pt' ? 'pt-BR' : locale}>
      <head>
        <AdSenseScript />
      </head>
      <body className="antialiased bg-gray-50">
        {children}
      </body>
    </html>
  )
}
