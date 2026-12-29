/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  trailingSlash: false,
  async redirects() {
    return [
      // Redirect old number page URLs to new /sayi/X format (handles with and without trailing slash)
      { source: '/1li-carpim-tablosu/:path*', destination: '/tr/carpim-tablosu/1', permanent: true },
      { source: '/2li-carpim-tablosu/:path*', destination: '/tr/carpim-tablosu/2', permanent: true },
      { source: '/3li-carpim-tablosu/:path*', destination: '/tr/carpim-tablosu/3', permanent: true },
      { source: '/4li-carpim-tablosu/:path*', destination: '/tr/carpim-tablosu/4', permanent: true },
      { source: '/5li-carpim-tablosu/:path*', destination: '/tr/carpim-tablosu/5', permanent: true },
      { source: '/6li-carpim-tablosu/:path*', destination: '/tr/carpim-tablosu/6', permanent: true },
      { source: '/7li-carpim-tablosu/:path*', destination: '/tr/carpim-tablosu/7', permanent: true },
      { source: '/8li-carpim-tablosu/:path*', destination: '/tr/carpim-tablosu/8', permanent: true },
      { source: '/9li-carpim-tablosu/:path*', destination: '/tr/carpim-tablosu/9', permanent: true },
      { source: '/10li-carpim-tablosu/:path*', destination: '/tr/carpim-tablosu/10', permanent: true },
      { source: '/11li-carpim-tablosu/:path*', destination: '/tr/carpim-tablosu/11', permanent: true },
      { source: '/12-li-carpim-tablosu/:path*', destination: '/tr/carpim-tablosu/12', permanent: true },
      { source: '/13li-carpim-tablosu/:path*', destination: '/tr/carpim-tablosu/13', permanent: true },
      { source: '/14-li-carpim-tablosu/:path*', destination: '/tr/carpim-tablosu/14', permanent: true },
      { source: '/15-li-carpim-tablosu/:path*', destination: '/tr/carpim-tablosu/15', permanent: true },
      { source: '/16-li-carpim-tablosu/:path*', destination: '/tr/carpim-tablosu/16', permanent: true },
      { source: '/17li-carpim-tablosu/:path*', destination: '/tr/carpim-tablosu/17', permanent: true },
      { source: '/18li-carpim-tablosu/:path*', destination: '/tr/carpim-tablosu/18', permanent: true },
      { source: '/19-li-carpim-tablosu/:path*', destination: '/tr/carpim-tablosu/19', permanent: true },
      { source: '/20-li-carpim-tablosu/:path*', destination: '/tr/carpim-tablosu/20', permanent: true },
      { source: '/21-li-carpim-tablosu/:path*', destination: '/tr/carpim-tablosu/21', permanent: true },
      { source: '/22-li-carpim-tablosu/:path*', destination: '/tr/carpim-tablosu/22', permanent: true },
      { source: '/23-li-carpim-tablosu/:path*', destination: '/tr/carpim-tablosu/23', permanent: true },
      { source: '/24-li-carpim-tablosu/:path*', destination: '/tr/carpim-tablosu/24', permanent: true },
      { source: '/25li-carpim-tablosu/:path*', destination: '/tr/carpim-tablosu/25', permanent: true },
      { source: '/26-li-carpim-tablosu/:path*', destination: '/tr/carpim-tablosu/26', permanent: true },
      { source: '/27-li-carpim-tablosu/:path*', destination: '/tr/carpim-tablosu/27', permanent: true },
      { source: '/28-li-carpim-tablosu/:path*', destination: '/tr/carpim-tablosu/28', permanent: true },
      { source: '/29-li-carpim-tablosu/:path*', destination: '/tr/carpim-tablosu/29', permanent: true },
      { source: '/30-li-carpim-tablosu/:path*', destination: '/tr/carpim-tablosu/30', permanent: true },
      { source: '/31-ler-carpim-tablosu/:path*', destination: '/tr/carpim-tablosu/31', permanent: true },
      { source: '/32-ler-carpim-tablosu/:path*', destination: '/tr/carpim-tablosu/32', permanent: true },
      { source: '/33-ler-carpim-tablosu/:path*', destination: '/tr/carpim-tablosu/33', permanent: true },
      { source: '/34-ler-carpim-tablosu/:path*', destination: '/tr/carpim-tablosu/34', permanent: true },
      { source: '/35-ler-carpim-tablosu/:path*', destination: '/tr/carpim-tablosu/35', permanent: true },
      { source: '/36-ler-carpim-tablosu/:path*', destination: '/tr/carpim-tablosu/36', permanent: true },
      { source: '/37-ler-carpim-tablosu/:path*', destination: '/tr/carpim-tablosu/37', permanent: true },
      { source: '/38-ler-carpim-tablosu/:path*', destination: '/tr/carpim-tablosu/38', permanent: true },
      { source: '/39-ler-carpim-tablosu/:path*', destination: '/tr/carpim-tablosu/39', permanent: true },
      { source: '/40-ler-carpim-tablosu/:path*', destination: '/tr/carpim-tablosu/40', permanent: true },
      { source: '/41-ler-carpim-tablosu/:path*', destination: '/tr/carpim-tablosu/41', permanent: true },
      { source: '/42-ler-carpim-tablosu/:path*', destination: '/tr/carpim-tablosu/42', permanent: true },
      { source: '/43-ler-carpim-tablosu/:path*', destination: '/tr/carpim-tablosu/43', permanent: true },
      { source: '/44-ler-carpim-tablosu/:path*', destination: '/tr/carpim-tablosu/44', permanent: true },
      { source: '/45-ler-carpim-tablosu/:path*', destination: '/tr/carpim-tablosu/45', permanent: true },
      { source: '/46-ler-carpim-tablosu/:path*', destination: '/tr/carpim-tablosu/46', permanent: true },
      { source: '/47-ler-carpim-tablosu/:path*', destination: '/tr/carpim-tablosu/47', permanent: true },
      { source: '/48-ler-carpim-tablosu/:path*', destination: '/tr/carpim-tablosu/48', permanent: true },
      { source: '/49-ler-carpim-tablosu/:path*', destination: '/tr/carpim-tablosu/49', permanent: true },
      { source: '/50-ler-carpim-tablosu/:path*', destination: '/tr/carpim-tablosu/50', permanent: true },
      { source: '/51-ler-carpim-tablosu/:path*', destination: '/tr/carpim-tablosu/51', permanent: true },
      { source: '/52-ler-carpim-tablosu/:path*', destination: '/tr/carpim-tablosu/52', permanent: true },
      { source: '/53-ler-carpim-tablosu/:path*', destination: '/tr/carpim-tablosu/53', permanent: true },
      { source: '/54-ler-carpim-tablosu/:path*', destination: '/tr/carpim-tablosu/54', permanent: true },
      { source: '/55-ler-carpim-tablosu/:path*', destination: '/tr/carpim-tablosu/55', permanent: true },
      { source: '/56-ler-carpim-tablosu/:path*', destination: '/tr/carpim-tablosu/56', permanent: true },
      { source: '/57-ler-carpim-tablosu/:path*', destination: '/tr/carpim-tablosu/57', permanent: true },
      { source: '/58-ler-carpim-tablosu/:path*', destination: '/tr/carpim-tablosu/58', permanent: true },
      { source: '/59-ler-carpim-tablosu/:path*', destination: '/tr/carpim-tablosu/59', permanent: true },
      { source: '/60-ler-carpim-tablosu/:path*', destination: '/tr/carpim-tablosu/60', permanent: true },
      { source: '/61-ler-carpim-tablosu-oyunlar-alistirmalar/:path*', destination: '/tr/carpim-tablosu/61', permanent: true },
      { source: '/62-ler-carpim-tablosu-oyunlar-alistirmalar/:path*', destination: '/tr/carpim-tablosu/62', permanent: true },
      { source: '/63-ler-carpim-tablosu-oyunlar-alistirmalar/:path*', destination: '/tr/carpim-tablosu/63', permanent: true },
      { source: '/64-ler-carpim-tablosu-oyunlar-alistirmalar/:path*', destination: '/tr/carpim-tablosu/64', permanent: true },
      { source: '/65-ler-carpim-tablosu-oyunlar-alistirmalar/:path*', destination: '/tr/carpim-tablosu/65', permanent: true },
      { source: '/66-ler-carpim-tablosu-oyunlar-alistirmalar/:path*', destination: '/tr/carpim-tablosu/66', permanent: true },
      { source: '/67-ler-carpim-tablosu-oyunlar-alistirmalar/:path*', destination: '/tr/carpim-tablosu/67', permanent: true },
      { source: '/68-ler-carpim-tablosu-oyunlar-alistirmalar/:path*', destination: '/tr/carpim-tablosu/68', permanent: true },
      { source: '/69-ler-carpim-tablosu-oyunlar-alistirmalar/:path*', destination: '/tr/carpim-tablosu/69', permanent: true },
      { source: '/70-ler-carpim-tablosu-oyunlar-alistirmalar/:path*', destination: '/tr/carpim-tablosu/70', permanent: true },
      { source: '/71-ler-carpim-tablosu-oyunlar-alistirmalar/:path*', destination: '/tr/carpim-tablosu/71', permanent: true },
      { source: '/72-ler-carpim-tablosu-oyunlar-alistirmalar/:path*', destination: '/tr/carpim-tablosu/72', permanent: true },
      { source: '/73-ler-carpim-tablosu-oyunlar-alistirmalar/:path*', destination: '/tr/carpim-tablosu/73', permanent: true },
      { source: '/74-ler-carpim-tablosu-oyunlar-alistirmalar/:path*', destination: '/tr/carpim-tablosu/74', permanent: true },
      { source: '/75-ler-carpim-tablosu-oyunlar-alistirmalar/:path*', destination: '/tr/carpim-tablosu/75', permanent: true },
      { source: '/76-ler-carpim-tablosu-oyunlar-alistirmalar/:path*', destination: '/tr/carpim-tablosu/76', permanent: true },
      { source: '/77-ler-carpim-tablosu-oyunlar-alistirmalar/:path*', destination: '/tr/carpim-tablosu/77', permanent: true },
      { source: '/78-ler-carpim-tablosu-oyunlar-alistirmalar/:path*', destination: '/tr/carpim-tablosu/78', permanent: true },
      { source: '/79-ler-carpim-tablosu-oyunlar-alistirmalar/:path*', destination: '/tr/carpim-tablosu/79', permanent: true },
      { source: '/80-ler-carpim-tablosu-oyunlar-alistirmalar/:path*', destination: '/tr/carpim-tablosu/80', permanent: true },
      { source: '/81-ler-carpim-tablosu-oyunlar-alistirmalar/:path*', destination: '/tr/carpim-tablosu/81', permanent: true },
      { source: '/82-ler-carpim-tablosu-oyunlar-alistirmalar/:path*', destination: '/tr/carpim-tablosu/82', permanent: true },
      { source: '/83-ler-carpim-tablosu-oyunlar-alistirmalar/:path*', destination: '/tr/carpim-tablosu/83', permanent: true },
      { source: '/84-ler-carpim-tablosu-oyunlar-alistirmalar/:path*', destination: '/tr/carpim-tablosu/84', permanent: true },
      { source: '/85-ler-carpim-tablosu-oyunlar-alistirmalar/:path*', destination: '/tr/carpim-tablosu/85', permanent: true },
      { source: '/86-ler-carpim-tablosu-oyunlar-alistirmalar/:path*', destination: '/tr/carpim-tablosu/86', permanent: true },
      { source: '/87-ler-carpim-tablosu-oyunlar-alistirmalar/:path*', destination: '/tr/carpim-tablosu/87', permanent: true },
      { source: '/88-ler-carpim-tablosu-oyunlar-alistirmalar/:path*', destination: '/tr/carpim-tablosu/88', permanent: true },
      { source: '/89-ler-carpim-tablosu-oyunlar-alistirmalar/:path*', destination: '/tr/carpim-tablosu/89', permanent: true },
      { source: '/90-ler-carpim-tablosu-oyunlar-alistirmalar/:path*', destination: '/tr/carpim-tablosu/90', permanent: true },
      { source: '/91-ler-carpim-tablosu-oyunlar-alistirmalar/:path*', destination: '/tr/carpim-tablosu/91', permanent: true },
      { source: '/92-ler-carpim-tablosu-oyunlar-alistirmalar/:path*', destination: '/tr/carpim-tablosu/92', permanent: true },
      { source: '/93-ler-carpim-tablosu-oyunlar-alistirmalar/:path*', destination: '/tr/carpim-tablosu/93', permanent: true },
      { source: '/94-ler-carpim-tablosu-oyunlar-alistirmalar/:path*', destination: '/tr/carpim-tablosu/94', permanent: true },
      { source: '/95-ler-carpim-tablosu-oyunlar-alistirmalar/:path*', destination: '/tr/carpim-tablosu/95', permanent: true },
      { source: '/96-ler-carpim-tablosu-oyunlar-alistirmalar/:path*', destination: '/tr/carpim-tablosu/96', permanent: true },
      { source: '/97-ler-carpim-tablosu-oyunlar-alistirmalar/:path*', destination: '/tr/carpim-tablosu/97', permanent: true },
      { source: '/98-ler-carpim-tablosu-oyunlar-alistirmalar/:path*', destination: '/tr/carpim-tablosu/98', permanent: true },
      { source: '/99-ler-carpim-tablosu-oyunlar-alistirmalar/:path*', destination: '/tr/carpim-tablosu/99', permanent: true },
      { source: '/100-ler-carpim-tablosu-oyunlar-alistirmalar/:path*', destination: '/tr/carpim-tablosu/100', permanent: true },
      { source: '/sample-page/:path*', destination: '/', permanent: true },
      { source: '/learn-multiplication/for-students', destination: '/tr/carpim-tablosu/ogrenciler-icin', permanent: true },
      { source: '/learn-multiplication/for-parents', destination: '/tr/carpim-tablosu/veliler-icin', permanent: true },
      { source: '/learn-multiplication/for-teachers', destination: '/tr/carpim-tablosu/ogretmenler-icin', permanent: true },
      
      // Redirect bare range slugs at root (e.g. /1-10, /11-20) — no locale/topic prefix.
      // These appear in Google Search Console as crawled 404s from old indexed links.
      // Sending to the canonical English range page via a single regex pattern.
      { source: '/:range(\\d+-\\d+)', destination: '/en/multiplication-tables/:range', permanent: true },

      // Redirect incorrect "to" format URLs to correct "-" format
      { source: '/1-to-10/:path*', destination: '/tr/carpim-tablosu/1-10', permanent: true },
      { source: '/11-to-20/:path*', destination: '/tr/carpim-tablosu/11-20', permanent: true },
      { source: '/21-to-30/:path*', destination: '/tr/carpim-tablosu/21-30', permanent: true },
      { source: '/31-to-40/:path*', destination: '/tr/carpim-tablosu/31-40', permanent: true },
      { source: '/41-to-50/:path*', destination: '/tr/carpim-tablosu/41-50', permanent: true },
      { source: '/51-to-60/:path*', destination: '/tr/carpim-tablosu/51-60', permanent: true },
      { source: '/61-to-70/:path*', destination: '/tr/carpim-tablosu/61-70', permanent: true },
      { source: '/71-to-80/:path*', destination: '/tr/carpim-tablosu/71-80', permanent: true },
      { source: '/81-to-90/:path*', destination: '/tr/carpim-tablosu/81-90', permanent: true },
      { source: '/91-to-100/:path*', destination: '/tr/carpim-tablosu/91-100', permanent: true },
      
      // Redirect old WordPress PDF URLs to relevant number pages
      { source: '/wp-content/uploads/2025/01/50-tablosu3.pdf', destination: '/tr/carpim-tablosu/50', permanent: true },
      { source: '/wp-content/uploads/2025/01/Carpim-Tablosu-58-3-683x1024-1.pdf', destination: '/tr/carpim-tablosu/58', permanent: true },
      { source: '/wp-content/uploads/2025/01/44-tablosu.pdf', destination: '/tr/carpim-tablosu/44', permanent: true },
      { source: '/wp-content/uploads/2024/12/4li-Carpim-Tablosu-512x1024-1.pdf', destination: '/tr/carpim-tablosu/4', permanent: true },
      { source: '/wp-content/uploads/2025/01/Carpim-Tablosu-96-2-683x1024-1.pdf', destination: '/tr/carpim-tablosu/96', permanent: true },
      { source: '/wp-content/uploads/2025/01/Carpim-Tablosu-61-2-683x1024-1.pdf', destination: '/tr/carpim-tablosu/61', permanent: true },
      { source: '/wp-content/uploads/2025/01/Carpim-Tablosu-90-683x1024-1.pdf', destination: '/tr/carpim-tablosu/90', permanent: true },
      { source: '/wp-content/uploads/2024/11/4-ler-Carpim-Tablosu.pdf', destination: '/tr/carpim-tablosu/4', permanent: true },
      { source: '/wp-content/uploads/2025/01/18li-Carpim-Tablosu2-512x1024-1.pdf', destination: '/tr/carpim-tablosu/18', permanent: true },
      { source: '/wp-content/uploads/2024/11/40ler-carpim-tablosu-pdf-3.pdf', destination: '/tr/carpim-tablosu/40', permanent: true },
      { source: '/wp-content/uploads/2025/01/1li-Carpim-Tablosu-1.pdf', destination: '/tr/carpim-tablosu/1', permanent: true },
      { source: '/wp-content/uploads/2025/01/Carpim-Tablosu-76-683x1024-1.pdf', destination: '/tr/carpim-tablosu/76', permanent: true },
      { source: '/wp-content/uploads/2025/01/29li-Carpim-Tablosu2-512x1024-1.pdf', destination: '/tr/carpim-tablosu/29', permanent: true },
      { source: '/wp-content/uploads/2025/01/11li-Carpim-Tablosu2-512x1024-1.pdf', destination: '/tr/carpim-tablosu/11', permanent: true },
      { source: '/wp-content/uploads/2025/01/Carpim-Tablosu-93-683x1024-1.pdf', destination: '/tr/carpim-tablosu/93', permanent: true },
      { source: '/wp-content/uploads/2025/01/Carpim-Tablosu-88-683x1024-1.pdf', destination: '/tr/carpim-tablosu/88', permanent: true },
      { source: '/wp-content/uploads/2025/01/45-tablosu3.pdf', destination: '/tr/carpim-tablosu/45', permanent: true },
      { source: '/wp-content/uploads/2025/01/Carpim-Tablosu-59-3-683x1024-1.pdf', destination: '/tr/carpim-tablosu/59', permanent: true },
      { source: '/wp-content/uploads/2024/11/40ler-carpim-tablosu-pdf-1.pdf', destination: '/tr/carpim-tablosu/40', permanent: true },
      { source: '/wp-content/uploads/2025/01/Carpim-Tablosu-96-683x1024-1.pdf', destination: '/tr/carpim-tablosu/96', permanent: true },
      { source: '/wp-content/uploads/2025/01/33-ler-carpim-2.pdf', destination: '/tr/carpim-tablosu/33', permanent: true },
      { source: '/wp-content/uploads/2025/01/Carpim-Tablosu-90-3-683x1024-1.pdf', destination: '/tr/carpim-tablosu/90', permanent: true },
      { source: '/wp-content/uploads/2025/01/Carpim-Tablosu-55-2-683x1024-1.pdf', destination: '/tr/carpim-tablosu/55', permanent: true },
      { source: '/wp-content/uploads/2025/01/Carpim-Tablosu-71-683x1024-1.pdf', destination: '/tr/carpim-tablosu/71', permanent: true },
      { source: '/wp-content/uploads/2025/01/Carpim-Tablosu-100-2-683x1024-1.pdf', destination: '/tr/carpim-tablosu/100', permanent: true },
      { source: '/wp-content/uploads/2025/01/26li-Carpim-Tablosu1-512x1024-1.pdf', destination: '/tr/carpim-tablosu/26', permanent: true },
      { source: '/wp-content/uploads/2025/01/43-tablosu2.pdf', destination: '/tr/carpim-tablosu/43', permanent: true },
      { source: '/wp-content/uploads/2025/01/Carpim-Tablosu-63-3-683x1024-1.pdf', destination: '/tr/carpim-tablosu/63', permanent: true },
      { source: '/wp-content/uploads/2025/01/1li-Carpim-Tablosu2-3.pdf', destination: '/tr/carpim-tablosu/1', permanent: true },
      { source: '/wp-content/uploads/2025/01/Carpim-Tablosu-53-3-683x1024-1.pdf', destination: '/tr/carpim-tablosu/53', permanent: true },
      { source: '/wp-content/uploads/2025/01/Carpim-Tablosu-52-683x1024-1.pdf', destination: '/tr/carpim-tablosu/52', permanent: true },
      { source: '/wp-content/uploads/2025/01/Carpim-Tablosu-55-683x1024-1.pdf', destination: '/tr/carpim-tablosu/55', permanent: true },
      { source: '/wp-content/uploads/2025/01/Carpim-Tablosu-87-2-683x1024-1.pdf', destination: '/tr/carpim-tablosu/87', permanent: true },
      { source: '/wp-content/uploads/2025/01/Carpim-Tablosu-65-683x1024-1.pdf', destination: '/tr/carpim-tablosu/65', permanent: true },
      { source: '/wp-content/uploads/2025/01/11li-Carpim-Tablosu-512x1024-1.pdf', destination: '/tr/carpim-tablosu/11', permanent: true },
      { source: '/wp-content/uploads/2025/01/37-tablosu-1.pdf', destination: '/tr/carpim-tablosu/37', permanent: true },
      
      // Redirect old /sayi/N URLs to correct Turkish number pages
      { source: '/sayi/:num(\\d+)', destination: '/tr/carpim-tablosu/:num', permanent: true },
      // Redirect any remaining /sayi/* (encoded or unknown) to homepage
      { source: '/sayi/:slug*', destination: '/', permanent: true },

      // Redirect cross-language audience slugs found in GSC — wrong locale's
      // slug was used for the guide page, resulting in 404s / broken URLs.
      { source: '/es/tablas-de-multiplicar/untuk-guru', destination: '/es/tablas-de-multiplicar/para-profesores', permanent: true },
      { source: '/cs/nasobilka/untuk-siswa', destination: '/cs/nasobilka/pro-studenty', permanent: true },
      { source: '/de/einmaleins/para-estudiantes', destination: '/de/einmaleins/fuer-schueler', permanent: true },

      // Redirect missing static assets that bots / browsers always request
      { source: '/favicon.ico', destination: '/logo.png', permanent: false },

      // Redirect WordPress and malformed URLs to homepage
      { source: '/wp-content/:path*', destination: '/', permanent: true },
      { source: '/wp-includes/:path*', destination: '/', permanent: true },
      { source: '/wp-admin/:path*', destination: '/', permanent: true },
    ];
  },
  async headers() {
    // Google hosts used by AdSense (app/components/shared/AdSenseScript.tsx)
    const adHosts = [
      'https://*.googlesyndication.com',
      'https://*.doubleclick.net',
      'https://*.googleadservices.com',
      'https://*.googletagservices.com',
      'https://*.adtrafficquality.google',
      'https://*.google.com',
      'https://*.gstatic.com',
    ].join(' ');

    return [
      // -----------------------------------------------------------------------
      // 1. Security headers — applied to every response
      // -----------------------------------------------------------------------
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options',         value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy',         value: 'strict-origin-when-cross-origin' },
          {
            key: 'Content-Security-Policy',
            value: `default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' ${adHosts}; frame-src 'self' ${adHosts}; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; img-src 'self' data: https:; font-src 'self' data: https://fonts.gstatic.com; connect-src 'self' https:; frame-ancestors 'self';`,
          },
        ],
      },

      // -----------------------------------------------------------------------
      // 2. HTML pages — must revalidate, never served stale by CDN or browser.
      //    Targets the homepage and all 12 locale paths explicitly.
      //    This avoids touching /_next/ or public asset paths entirely.
      // -----------------------------------------------------------------------
      {
        source: '/',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=0, must-revalidate' }],
      },
      {
        // Matches /tr, /en, /es … and any sub-path (topic, slug, guide pages)
        source: '/(tr|es|de|cs|uk|fi|fr|sv|pt|en|pl|id)(.*)',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=0, must-revalidate' }],
      },

      // -----------------------------------------------------------------------
      // 3a. Content-Language per locale — tells crawlers the human language of
      //     each page at the HTTP response level. Supplements hreflang & og:locale.
      //     Matches the <html lang> set in app/[lang]/layout.tsx.
      // -----------------------------------------------------------------------
      { source: '/tr(.*)', headers: [{ key: 'Content-Language', value: 'tr' }] },
      { source: '/es(.*)', headers: [{ key: 'Content-Language', value: 'es' }] },
      { source: '/de(.*)', headers: [{ key: 'Content-Language', value: 'de' }] },
      { source: '/cs(.*)', headers: [{ key: 'Content-Language', value: 'cs' }] },
      { source: '/uk(.*)', headers: [{ key: 'Content-Language', value: 'uk' }] },
      { source: '/fi(.*)', headers: [{ key: 'Content-Language', value: 'fi' }] },
      { source: '/fr(.*)', headers: [{ key: 'Content-Language', value: 'fr' }] },
      { source: '/sv(.*)', headers: [{ key: 'Content-Language', value: 'sv' }] },
      { source: '/pt(.*)', headers: [{ key: 'Content-Language', value: 'pt-BR' }] },
      { source: '/en(.*)', headers: [{ key: 'Content-Language', value: 'en' }] },
      { source: '/pl(.*)', headers: [{ key: 'Content-Language', value: 'pl' }] },
      { source: '/id(.*)', headers: [{ key: 'Content-Language', value: 'id' }] },

      // -----------------------------------------------------------------------
      // 3. Next.js bundled JS/CSS chunks — hashed filenames, safe to cache 1yr
      // -----------------------------------------------------------------------
      {
        source: '/_next/static/(.*)',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },

      // -----------------------------------------------------------------------
      // 4. Public static assets: images, icons, fonts served from /public
      // -----------------------------------------------------------------------
      {
        source: '/(.*).(ico|svg|png|jpg|jpeg|gif|webp|woff|woff2|ttf|eot|otf)',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
    ];
  },
}

module.exports = nextConfig
