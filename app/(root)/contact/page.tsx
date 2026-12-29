import type { Metadata } from 'next'
import InfoPage from '@/app/components/shared/InfoPage'
import { siteOwner } from '@/lib/site-owner'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Email Mathematives to report a mistake, suggest an improvement or ask a privacy question.',
  alternates: { canonical: '/contact' },
}

export default function ContactPage() {
  return (
    <InfoPage title="Contact Mathematives">
      <p>
        Email <a href={`mailto:${siteOwner.email}`}>{siteOwner.email}</a> to reach {siteOwner.name}, who runs Mathematives.
      </p>

      <h2>Report a mistake</h2>
      <p>Send the address of the page and the sentence or sum that looks wrong. You can write about any of the 12 languages.</p>

      <h2>Ask about privacy</h2>
      <p>Use the same address for questions about your data or your child&apos;s data.</p>

      <h2>If you are a child</h2>
      <p>Please ask a parent or teacher to write for you.</p>
    </InfoPage>
  )
}
