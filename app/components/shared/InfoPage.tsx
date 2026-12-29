import Link from 'next/link'
import InfoLinks from './InfoLinks'

/** Shared layout for the About, Contact and Privacy pages. */
export default function InfoPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <header className="border-b border-slate-200">
        <div className="max-w-3xl mx-auto px-4 py-4">
          <Link href="/" className="text-lg font-bold text-indigo-700 hover:text-indigo-900">Mathematives</Link>
        </div>
      </header>
      <main className="flex-1 w-full max-w-3xl mx-auto px-4 py-10 text-slate-700 leading-relaxed [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-slate-900 [&_h2]:mt-8 [&_h2]:mb-2 [&_p]:mb-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-4 [&_li]:mb-1 [&_a]:text-indigo-700 [&_a]:underline">
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-6">{title}</h1>
        {children}
      </main>
      <footer className="border-t border-slate-200 py-6 px-4 text-center text-sm text-slate-600">
        <InfoLinks lang="en" />
      </footer>
    </div>
  )
}
