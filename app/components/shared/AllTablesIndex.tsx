import Link from 'next/link'
import type { Locale } from '../../../lib/i18n-config'
import { numberPageTranslations } from '../../../lib/number-page-translations'
import { getAllRanges, getLocalizedPath } from '../../../lib/url-helpers'

interface AllTablesIndexProps {
  lang: Locale
  heading: string
}

/** Links every table from 1 to 100, grouped by range, so none is deeper than one click from the topic page. */
export default function AllTablesIndex({ lang, heading }: AllTablesIndexProps) {
  // Phones show only the number; the words stay in the link for screen readers and search engines.
  const [before, after] = numberPageTranslations[lang].pageTitle.split('{number}')
  const words = 'sr-only sm:not-sr-only sm:whitespace-pre-wrap'

  return (
    <section id="all-tables" className="section-container bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-slate-900 mb-10 text-center">{heading}</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {getAllRanges().map(range => {
            const [start, end] = range.split('-').map(Number)
            return (
              <div key={range} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  <Link href={getLocalizedPath(lang, range)} className="hover:text-blue-700">
                    {range}
                  </Link>
                </h3>
                <ul className="grid grid-cols-5 gap-2 sm:grid-cols-2 sm:gap-x-3 sm:gap-y-0 lg:grid-cols-1">
                  {Array.from({ length: end - start + 1 }, (_, i) => start + i).map(n => (
                    <li key={n}>
                      <Link
                        href={getLocalizedPath(lang, String(n))}
                        prefetch={false}
                        className="block rounded-lg bg-white py-2 text-center text-base font-semibold text-slate-700 hover:text-blue-700 hover:underline sm:bg-transparent sm:py-1 sm:text-left sm:text-sm sm:font-normal"
                      >
                        {before && <span className={words}>{before}</span>}
                        {n}
                        {after && <span className={words}>{after}</span>}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
