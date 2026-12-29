// Google AdSense loader. Rendered inside <head> by both root layouts, so it is on every page.
// The Google hosts it needs are allowed in the Content-Security-Policy in next.config.js.
export default function AdSenseScript() {
  return (
    <script
      async
      src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9085160424000244"
      crossOrigin="anonymous"
    />
  )
}
