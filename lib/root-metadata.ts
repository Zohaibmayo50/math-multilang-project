import type { Metadata } from 'next'

// Site-wide metadata defaults, shared by both root layouts:
// app/(root)/layout.tsx (language selector) and app/[lang]/layout.tsx.
export const rootMetadata: Metadata = {
  metadataBase: new URL('https://mathematives.com'),
  title: {
    template: '%s | Mathematives',
    default: 'Mathematives | Learn Multiplication Tables in Your Language'
  },
  description: 'Learn multiplication tables in multiple languages. Interactive exercises, educational games, and printable worksheets for children.',
  keywords: 'multiplication tables, çarpım tablosu, tablas de multiplicar, einmaleins, math learning',
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  other: {
    'p:domain_verify': '5b1310b368ac436e1ae39b05d264fe6f',
  },
}
