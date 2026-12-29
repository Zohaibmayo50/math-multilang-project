/**
 * Worked examples and facts calculated for one number. A field is null when it does
 * not apply to that number, so each page shows only what is true for it.
 */
export interface NumberMethods {
  /** 47 = 40 + 7 */
  split: { a: number; b: number } | null
  /** 48 = 50 - 2 */
  round: { r: number; d: number } | null
  /** 48 = 6 x 8 */
  factors: { a: number; b: number } | null
  isPrime: boolean
  divisors: number[]
  squareRoot: number | null
  isEven: boolean
  /** Last digits of the answers, up to the point where they start again. */
  endings: number[]
  /** Digit sum, when it is divisible by 3 or 9. */
  digitSum: { sum: number; k: 3 | 9 } | null
}

export function getNumberMethods(n: number): NumberMethods {
  const ones = n % 10
  const divisors = Array.from({ length: n }, (_, i) => i + 1).filter(d => n % d === 0)

  // The easiest pair to multiply by: tens for round numbers, otherwise both parts up to 11.
  let factors: NumberMethods['factors'] = null
  if (n > 10 && ones === 0) {
    factors = { a: n / 10, b: 10 }
  } else {
    const a = divisors.filter(d => d > 1 && d <= n / d && n / d <= 11).at(-1)
    if (a) factors = { a, b: n / a }
  }

  const endings: number[] = []
  for (let i = 1; i <= 10; i++) {
    const last = (n * i) % 10
    if (endings.includes(last)) break
    endings.push(last)
  }

  const sum = [...String(n)].reduce((total, digit) => total + Number(digit), 0)
  const root = Math.round(Math.sqrt(n))

  return {
    split: n > 10 && ones > 0 ? { a: n - ones, b: ones } : null,
    round: n > 10 && ones >= 7 ? { r: n - ones + 10, d: 10 - ones } : null,
    factors,
    isPrime: divisors.length === 2,
    divisors,
    squareRoot: root > 1 && root * root === n ? root : null,
    isEven: n % 2 === 0,
    endings,
    digitSum: n > 10 && sum % 3 === 0 ? { sum, k: sum % 9 === 0 ? 9 : 3 } : null,
  }
}
