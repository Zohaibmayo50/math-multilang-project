// <head> with the Google AdSense loader. Used by both root layouts, so it is on every page;
// Next.js adds the page's own metadata after it.
//
// The tags are raw HTML for two reasons: the non-personalised setting must run before the
// loader (React would move the loader to the top), and Google's code edits the head before
// React starts, which causes a hydration error if React manages these tags.
//
// Children use this site, so ads are requested as non-personalised. The privacy policy says
// so too: change both together. The Google hosts used by ads are allowed in the
// Content-Security-Policy in next.config.js.
const adSenseTags = [
  '<script>(window.adsbygoogle=window.adsbygoogle||[]).requestNonPersonalizedAds=1</script>',
  '<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9085160424000244" crossorigin="anonymous"></script>',
].join('')

export default function AdSenseHead() {
  return <head dangerouslySetInnerHTML={{ __html: adSenseTags }} />
}
