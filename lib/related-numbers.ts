/**
 * Other tables worth linking from one number's page: its factors, its multiples
 * and the numbers ten away. Leaves out number - 1 and number + 1, which the page
 * already links as previous and next.
 */
export function getRelatedNumbers(number: number, limit = 6): number[] {
  const factors: number[] = []
  for (let n = Math.floor(number / 2); n > 1; n--) {
    if (number % n === 0) factors.push(n)
  }

  const multiples: number[] = []
  for (let n = number * 2; n <= 100 && multiples.length < 3; n += number) {
    multiples.push(n)
  }

  const candidates = [...factors.slice(0, 3), ...multiples, number - 10, number + 10, number - 20, number + 20]
  const related = new Set(
    candidates.filter(n => n >= 1 && n <= 100 && Math.abs(n - number) > 1)
  )

  return [...related].slice(0, limit).sort((a, b) => a - b)
}
