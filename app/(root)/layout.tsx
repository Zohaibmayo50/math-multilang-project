import { rootMetadata } from '@/lib/root-metadata'
import AdSenseScript from '@/app/components/shared/AdSenseScript'
import '../globals.css'

export const metadata = rootMetadata

// Root layout for the language selector (/), which is written in English.
// Localized pages use app/[lang]/layout.tsx.
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <AdSenseScript />
      </head>
      <body className="antialiased bg-gray-50">
        {children}
      </body>
    </html>
  )
}
