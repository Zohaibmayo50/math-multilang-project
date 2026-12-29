import type { Locale } from './i18n-config'

/**
 * Text for NumberMethods.tsx. Numbers are filled in from lib/number-methods.ts.
 *
 * Only the languages whose number pages had little text of their own are listed; the
 * others do not show the section. Compare indexing of the two groups in Search Console
 * before adding more languages.
 */
export interface NumberMethodsTranslations {
  heading: string
  intro: string
  splitText: string
  roundText: string
  factorsText: string
  tenTitle: string
  tenText: string
  extendedHeading: string
  extendedText: string
  factsHeading: string
  prime: string
  divisors: string
  square: string
  even: string
  odd: string
  endings: string
  endsInZero: string
  digitSum: string
}

export const numberMethodsTranslations: Partial<Record<Locale, NumberMethodsTranslations>> = {
  cs: {
    heading: 'Jak vypočítat násobilku {number}',
    intro: 'Násobilku {number} vypočítáte ze známých příkladů. Postupy pro číslo {number} jsou uvedeny níže.',
    splitText: 'Vynásobte každou část zvlášť a výsledky sečtěte.',
    roundText: 'Nejprve násobte číslem {r}. Potom odečtěte stejné číslo vynásobené číslem {d}.',
    factorsText: 'Nejprve násobte číslem {a}. Výsledek pak vynásobte číslem {b}.',
    tenTitle: 'Začněte od {number} × 10',
    tenText: 'Polovina výsledku je {number} × 5. Když od výsledku odečtete {number}, dostanete {number} × 9.',
    extendedHeading: 'Příklady {number} × 11 až {number} × 20',
    extendedText: 'Vypočítejte {number} × 10 a přičtěte zbytek. Například {number} × 14 = {n10} + {n4} = {n14}.',
    factsHeading: 'Vlastnosti čísla {number}',
    prime: 'Číslo {number} je prvočíslo. Dělí ho beze zbytku pouze 1 a {number}.',
    divisors: 'Dělitelé čísla {number} jsou {list}.',
    square: 'Číslo {number} je druhá mocnina čísla {root}: {root} × {root} = {number}.',
    even: 'Číslo {number} je sudé. Všechny výsledky v této násobilce jsou sudé.',
    odd: 'Číslo {number} je liché. Liché a sudé výsledky se střídají.',
    endings: 'Poslední číslice výsledků se opakují v pořadí {list}.',
    endsInZero: 'Všechny výsledky končí číslicí 0.',
    digitSum: 'Ciferný součet čísla {number} je {sum}. Součet {sum} je dělitelný číslem {k}, a proto jsou číslem {k} dělitelné všechny výsledky.',
  },
  fi: {
    heading: 'Näin lasket kertotaulun {number}',
    intro: 'Kertotaulun {number} voi laskea tutuista laskuista. Luvulle {number} sopivat tavat ovat alla.',
    splitText: 'Kerro kumpikin osa erikseen ja laske tulokset yhteen.',
    roundText: 'Kerro ensin luvulla {r}. Vähennä sitten sama luku kerrottuna luvulla {d}.',
    factorsText: 'Kerro ensin luvulla {a}. Kerro sitten tulos luvulla {b}.',
    tenTitle: 'Aloita laskusta {number} × 10',
    tenText: 'Puolita tulos, niin saat laskun {number} × 5. Vähennä tuloksesta {number}, niin saat laskun {number} × 9.',
    extendedHeading: 'Laskut {number} × 11 – {number} × 20',
    extendedText: 'Laske {number} × 10 ja lisää loput. Esimerkiksi {number} × 14 = {n10} + {n4} = {n14}.',
    factsHeading: 'Luvun {number} ominaisuudet',
    prime: 'Luku {number} on alkuluku. Se on jaollinen vain luvuilla 1 ja {number}.',
    divisors: 'Luvun {number} tekijät ovat {list}.',
    square: 'Luku {number} on neliöluku: {root} × {root} = {number}.',
    even: 'Luku {number} on parillinen. Kaikki tämän kertotaulun tulokset ovat parillisia.',
    odd: 'Luku {number} on pariton. Parittomat ja parilliset tulokset vuorottelevat.',
    endings: 'Tulosten viimeiset numerot toistuvat järjestyksessä {list}.',
    endsInZero: 'Jokaisen tuloksen viimeinen numero on 0.',
    digitSum: 'Luvun {number} numeroiden summa on {sum}. Summa {sum} on jaollinen luvulla {k}, joten kaikki tulokset ovat jaollisia luvulla {k}.',
  },
  pl: {
    heading: 'Jak obliczyć tabliczkę mnożenia przez {number}',
    intro: 'Tabliczkę mnożenia przez {number} obliczysz ze znanych działań. Sposoby dla liczby {number} są podane poniżej.',
    splitText: 'Pomnóż każdą część osobno i dodaj wyniki.',
    roundText: 'Najpierw pomnóż przez {r}. Potem odejmij tę samą liczbę pomnożoną przez {d}.',
    factorsText: 'Najpierw pomnóż przez {a}. Potem pomnóż wynik przez {b}.',
    tenTitle: 'Zacznij od {number} × 10',
    tenText: 'Połowa tego wyniku to {number} × 5. Odejmij od tego wyniku {number}, a otrzymasz {number} × 9.',
    extendedHeading: 'Od {number} × 11 do {number} × 20',
    extendedText: 'Oblicz {number} × 10 i dodaj resztę. Na przykład {number} × 14 = {n10} + {n4} = {n14}.',
    factsHeading: 'Właściwości liczby {number}',
    prime: 'Liczba {number} jest liczbą pierwszą. Dzieli się bez reszty tylko przez 1 i {number}.',
    divisors: 'Dzielniki liczby {number} to {list}.',
    square: 'Liczba {number} jest kwadratem liczby {root}: {root} × {root} = {number}.',
    even: 'Liczba {number} jest parzysta. Wszystkie wyniki w tej tabliczce są parzyste.',
    odd: 'Liczba {number} jest nieparzysta. Wyniki są na przemian nieparzyste i parzyste.',
    endings: 'Ostatnie cyfry wyników powtarzają się w kolejności {list}.',
    endsInZero: 'Każdy wynik kończy się cyfrą 0.',
    digitSum: 'Suma cyfr liczby {number} wynosi {sum}. Suma {sum} dzieli się przez {k}, więc każdy wynik dzieli się przez {k}.',
  },
  pt: {
    heading: 'Como calcular a tabuada do {number}',
    intro: 'A tabuada do {number} pode ser calculada a partir de contas que você já conhece. As formas que funcionam para o {number} estão abaixo.',
    splitText: 'Multiplique cada parte separadamente e some os resultados.',
    roundText: 'Multiplique primeiro por {r}. Depois subtraia o mesmo número multiplicado por {d}.',
    factorsText: 'Multiplique primeiro por {a}. Depois multiplique o resultado por {b}.',
    tenTitle: 'Comece por {number} × 10',
    tenText: 'A metade desse resultado é {number} × 5. Subtraia {number} desse resultado para obter {number} × 9.',
    extendedHeading: 'De {number} × 11 a {number} × 20',
    extendedText: 'Calcule {number} × 10 e some o que falta. Por exemplo, {number} × 14 = {n10} + {n4} = {n14}.',
    factsHeading: 'Propriedades do número {number}',
    prime: 'O número {number} é primo. Seus únicos divisores são 1 e {number}.',
    divisors: 'Os divisores de {number} são {list}.',
    square: 'O número {number} é um quadrado perfeito: {root} × {root} = {number}.',
    even: 'O número {number} é par. Todos os resultados desta tabuada são pares.',
    odd: 'O número {number} é ímpar. Os resultados alternam entre ímpares e pares.',
    endings: 'Os últimos algarismos dos resultados se repetem na ordem {list}.',
    endsInZero: 'Todos os resultados terminam em 0.',
    digitSum: 'A soma dos algarismos de {number} é {sum}. A soma {sum} é divisível por {k}, então todos os resultados são divisíveis por {k}.',
  },
  sv: {
    heading: 'Så räknar du ut multiplikationstabellen {number}',
    intro: 'Multiplikationstabellen {number} går att räkna ut från tal du redan kan. Sätten som passar talet {number} finns nedan.',
    splitText: 'Multiplicera varje del för sig och addera resultaten.',
    roundText: 'Multiplicera först med {r}. Subtrahera sedan samma tal gånger {d}.',
    factorsText: 'Multiplicera först med {a}. Multiplicera sedan resultatet med {b}.',
    tenTitle: 'Börja med {number} × 10',
    tenText: 'Hälften av det svaret är {number} × 5. Subtrahera {number} från svaret så får du {number} × 9.',
    extendedHeading: 'Från {number} × 11 till {number} × 20',
    extendedText: 'Räkna ut {number} × 10 och lägg till resten. Till exempel är {number} × 14 = {n10} + {n4} = {n14}.',
    factsHeading: 'Egenskaper hos talet {number}',
    prime: 'Talet {number} är ett primtal. Det är bara delbart med 1 och {number}.',
    divisors: 'Delarna till {number} är {list}.',
    square: 'Talet {number} är ett kvadrattal: {root} × {root} = {number}.',
    even: 'Talet {number} är jämnt. Alla svar i tabellen är jämna.',
    odd: 'Talet {number} är udda. Svaren är växelvis udda och jämna.',
    endings: 'Svarens sista siffror upprepas i ordningen {list}.',
    endsInZero: 'Alla svar slutar på 0.',
    digitSum: 'Siffersumman av {number} är {sum}. Siffersumman {sum} är delbar med {k}, så alla svar är delbara med {k}.',
  },
  uk: {
    heading: 'Як обчислити таблицю множення на {number}',
    intro: 'Таблицю множення на {number} можна обчислити за допомогою вже знайомих прикладів. Способи для числа {number} наведено нижче.',
    splitText: 'Помножте кожну частину окремо й додайте результати.',
    roundText: 'Спочатку помножте на {r}. Потім відніміть те саме число, помножене на {d}.',
    factorsText: 'Спочатку помножте на {a}. Потім помножте результат на {b}.',
    tenTitle: 'Почніть із {number} × 10',
    tenText: 'Половина цього результату — це {number} × 5. Відніміть від цього результату {number} й отримаєте {number} × 9.',
    extendedHeading: 'Від {number} × 11 до {number} × 20',
    extendedText: 'Обчисліть {number} × 10 і додайте решту. Наприклад, {number} × 14 = {n10} + {n4} = {n14}.',
    factsHeading: 'Властивості числа {number}',
    prime: 'Число {number} просте. Воно ділиться без остачі лише на 1 і {number}.',
    divisors: 'Дільники числа {number}: {list}.',
    square: 'Число {number} є квадратом числа {root}: {root} × {root} = {number}.',
    even: 'Число {number} парне. Усі результати в цій таблиці парні.',
    odd: 'Число {number} непарне. Непарні та парні результати чергуються.',
    endings: 'Останні цифри результатів повторюються в порядку {list}.',
    endsInZero: 'Усі результати закінчуються на 0.',
    digitSum: 'Сума цифр числа {number} дорівнює {sum}. Сума {sum} ділиться на {k}, тому всі результати діляться на {k}.',
  },
  id: {
    heading: 'Cara Menghitung Tabel Perkalian {number}',
    intro: 'Tabel perkalian {number} bisa dihitung dari perkalian yang sudah Anda kuasai. Cara yang cocok untuk angka {number} ada di bawah ini.',
    splitText: 'Kalikan setiap bagian secara terpisah, lalu jumlahkan hasilnya.',
    roundText: 'Kalikan dulu dengan {r}. Lalu kurangi dengan bilangan yang sama dikali {d}.',
    factorsText: 'Kalikan dulu dengan {a}. Lalu kalikan hasilnya dengan {b}.',
    tenTitle: 'Mulai dari {number} × 10',
    tenText: 'Setengah dari hasil itu adalah {number} × 5. Kurangi hasil itu dengan {number} untuk mendapatkan {number} × 9.',
    extendedHeading: 'Dari {number} × 11 sampai {number} × 20',
    extendedText: 'Hitung {number} × 10, lalu tambahkan sisanya. Contohnya, {number} × 14 = {n10} + {n4} = {n14}.',
    factsHeading: 'Sifat Bilangan {number}',
    prime: 'Bilangan {number} adalah bilangan prima. Faktornya hanya 1 dan {number}.',
    divisors: 'Faktor dari {number} adalah {list}.',
    square: 'Bilangan {number} adalah bilangan kuadrat: {root} × {root} = {number}.',
    even: 'Bilangan {number} genap. Semua hasil dalam tabel ini genap.',
    odd: 'Bilangan {number} ganjil. Hasilnya bergantian antara ganjil dan genap.',
    endings: 'Angka terakhir hasilnya berulang dengan urutan {list}.',
    endsInZero: 'Semua hasil berakhir dengan angka 0.',
    digitSum: 'Jumlah angka-angka pada {number} adalah {sum}. Jumlah {sum} habis dibagi {k}, jadi semua hasilnya habis dibagi {k}.',
  },
}
