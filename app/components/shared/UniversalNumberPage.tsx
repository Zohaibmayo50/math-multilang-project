// Server component: picks one number's text in one language and passes only that to
// the browser. Do not add 'use client' here: it would ship every language's content
// (2 MB) to every visitor. Rendering lives in UniversalNumberPageClient.tsx.
import type { Locale } from '../../../lib/i18n-config'
import type { PatternItem, MistakeItem, RealLifeItem, FunFactItem } from '../../../lib/number-content-types'
import UniversalNumberPageClient from './UniversalNumberPageClient'
import NumberMethods from './NumberMethods'

// Number-specific content modules (one per locale, see lib/number-content-*.ts)
import * as trContent from '../../../lib/number-content-tr'
import * as esContent from '../../../lib/number-content-es'
import * as deContent from '../../../lib/number-content-de'
import * as csContent from '../../../lib/number-content-cs'
import * as ukContent from '../../../lib/number-content-uk'
import * as fiContent from '../../../lib/number-content-fi'
import * as frContent from '../../../lib/number-content-fr'
import * as svContent from '../../../lib/number-content-sv'
import * as ptContent from '../../../lib/number-content-pt'
import * as enContent from '../../../lib/number-content-en'
import * as plContent from '../../../lib/number-content-pl'
import * as idContent from '../../../lib/number-content-id'

interface UniversalNumberPageProps {
  lang: Locale
  number: number
  rangeStart: number
  rangeEnd: number
}

interface NumberContentModule {
  getNumberMeaning: (n: number) => string | null
  getWhyImportant: (n: number) => string | null
  getPatterns: (n: number) => PatternItem[]
  getCommonMistakes: (n: number) => MistakeItem[]
  getPracticeStrategies: (n: number) => string[]
  getRealLifeExamples: (n: number) => RealLifeItem[] | null
  getFunFacts: (n: number) => FunFactItem[] | null
}

const contentByLocale: Record<Locale, NumberContentModule> = {
  tr: trContent,
  es: esContent,
  de: deContent,
  cs: csContent,
  uk: ukContent,
  fi: fiContent,
  fr: frContent,
  sv: svContent,
  pt: ptContent,
  en: enContent,
  pl: plContent,
  id: idContent,
}

export default function UniversalNumberPage({ lang, number, rangeStart, rangeEnd }: UniversalNumberPageProps) {
  const source = contentByLocale[lang]

  return (
    <UniversalNumberPageClient
      lang={lang}
      number={number}
      rangeStart={rangeStart}
      rangeEnd={rangeEnd}
      methods={<NumberMethods lang={lang} number={number} />}
      content={{
        meaning: source.getNumberMeaning(number),
        whyImportant: source.getWhyImportant(number),
        patterns: source.getPatterns(number),
        mistakes: source.getCommonMistakes(number),
        strategies: source.getPracticeStrategies(number),
        realLifeExamples: source.getRealLifeExamples(number),
        funFacts: source.getFunFacts(number),
      }}
    />
  )
}
