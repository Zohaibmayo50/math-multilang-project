// Server component: worked methods, the 11-20 extension and facts for one number.
// All figures are calculated in lib/number-methods.ts.
import type { Locale } from '../../../lib/i18n-config'
import { getNumberMethods } from '../../../lib/number-methods'
import { numberMethodsTranslations } from '../../../lib/number-methods-translations'

export default function NumberMethods({ lang, number }: { lang: Locale; number: number }) {
  const t = numberMethodsTranslations[lang]
  if (!t || number < 2) return null // 1 × n needs no method

  const n = number
  const m = getNumberMethods(n)
  const fill = (text: string, vars: Record<string, string | number> = {}) =>
    Object.entries({ number: n, n10: n * 10, n4: n * 4, n14: n * 14, ...vars }).reduce(
      (result, [key, value]) => result.split(`{${key}}`).join(String(value)),
      text
    )

  const { split, round, factors, digitSum } = m
  const methods = [
    split && {
      title: `${n} = ${split.a} + ${split.b}`,
      text: t.splitText,
      examples: [4, 7].map(x => `${n} × ${x} = ${split.a * x} + ${split.b * x} = ${n * x}`),
    },
    round && {
      title: `${n} = ${round.r} − ${round.d}`,
      text: fill(t.roundText, round),
      examples: [6, 8].map(x => `${n} × ${x} = ${round.r * x} − ${round.d * x} = ${n * x}`),
    },
    factors && {
      title: `${n} = ${factors.a} × ${factors.b}`,
      text: fill(t.factorsText, factors),
      examples: [3, 7].map(x => `${n} × ${x} = ${factors.a * x} × ${factors.b} = ${n * x}`),
    },
    {
      title: fill(t.tenTitle),
      text: fill(t.tenText),
      examples: [`${n} × 5 = ${n * 10} ÷ 2 = ${n * 5}`, `${n} × 9 = ${n * 10} − ${n} = ${n * 9}`],
    },
  ].filter(method => method !== null)

  const facts = [
    m.isPrime ? fill(t.prime) : fill(t.divisors, { list: m.divisors.join(', ') }),
    m.squareRoot && fill(t.square, { root: m.squareRoot }),
    fill(m.isEven ? t.even : t.odd),
    m.endings.length === 1 ? t.endsInZero : fill(t.endings, { list: m.endings.join(', ') }),
    digitSum && fill(t.digitSum, digitSum),
  ].filter(Boolean)

  return (
    <section id="methods" className="section-container bg-white py-8 sm:py-12">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3 sm:mb-4">{fill(t.heading)}</h2>
        <p className="text-sm sm:text-base text-slate-700 mb-4 sm:mb-6 leading-relaxed">{fill(t.intro)}</p>

        <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
          {methods.map(method => (
            <div key={method.title} className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-4 border-2 border-emerald-100">
              <h3 className="text-base sm:text-lg font-semibold text-slate-900 mb-1.5">{method.title}</h3>
              <p className="text-sm text-slate-700 leading-relaxed mb-2">{method.text}</p>
              {method.examples.map(example => (
                <p key={example} className="text-sm sm:text-base font-semibold text-emerald-900 tabular-nums">{example}</p>
              ))}
            </div>
          ))}
        </div>

        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-8 mb-3">{fill(t.extendedHeading)}</h2>
        <p className="text-sm sm:text-base text-slate-700 mb-4 leading-relaxed">{fill(t.extendedText)}</p>
        <ul className="grid grid-cols-2 sm:grid-cols-5 gap-2 sm:gap-3">
          {Array.from({ length: 10 }, (_, i) => i + 11).map(x => (
            <li key={x} className="rounded-lg border-2 border-slate-200 px-2 py-2 text-center text-sm sm:text-base text-slate-700 tabular-nums">
              {`${n} × ${x} = `}<strong className="text-slate-900">{n * x}</strong>
            </li>
          ))}
        </ul>

        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-8 mb-3">{fill(t.factsHeading)}</h2>
        <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base text-slate-700 leading-relaxed">
          {facts.map(fact => <li key={String(fact)}>{fact}</li>)}
        </ul>
      </div>
    </section>
  )
}
