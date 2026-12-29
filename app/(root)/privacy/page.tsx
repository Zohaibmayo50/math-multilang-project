import type { Metadata } from 'next'
import InfoPage from '@/app/components/shared/InfoPage'
import { siteOwner } from '@/lib/site-owner'

export const metadata: Metadata = {
  title: 'Privacy policy',
  description: 'What data Mathematives and its advertising partner Google handle, how cookies are used, and what choices you have.',
  alternates: { canonical: '/privacy' },
}

// Every statement here must describe what the site really does. Update it, and the date,
// when ads, analytics, accounts or forms are added or changed.
export default function PrivacyPage() {
  return (
    <InfoPage title="Privacy policy">
      <p>Last updated: 29 December 2026</p>
      <p>
        {siteOwner.name} runs mathematives.com. For any privacy question,
        email <a href={`mailto:${siteOwner.email}`}>{siteOwner.email}</a>.
      </p>

      <h2>What Mathematives collects</h2>
      <p>
        Mathematives does not ask for your name, email address or any other personal details. There are no accounts and no sign-up
        forms. Answers typed into the exercises and games stay in your browser and are not sent to us or saved.
      </p>
      <p>If you email us, we receive your email address and your message. We use them only to reply.</p>

      <h2>Hosting</h2>
      <p>
        The site is hosted by Vercel. To deliver and protect the pages, Vercel processes technical data such as your IP
        address, browser type and the page you asked for. See
        the <a href="https://vercel.com/legal/privacy-policy">Vercel privacy policy</a>.
      </p>

      <h2>Advertising and cookies</h2>
      <p>Mathematives uses Google AdSense to show adverts. Google&apos;s code loads on every page.</p>
      <ul>
        <li>
          Third-party vendors, including Google, use cookies to serve ads based on a visitor&apos;s previous visits to this
          website or other websites.
        </li>
        <li>
          Google&apos;s advertising cookies enable Google and its partners to serve ads based on visits to this site and
          other sites on the internet.
        </li>
        <li>
          You can opt out of personalised advertising in <a href="https://www.google.com/settings/ads">Google Ads
          Settings</a>. You can also opt out of some other vendors&apos; personalised advertising
          at <a href="https://www.aboutads.info/choices/">aboutads.info</a>.
        </li>
      </ul>
      <p>
        Because children use this site, its code asks Google for non-personalised ads only. Non-personalised ads are not
        chosen from your past browsing. Google can still use cookies or similar technology for them, for example to limit how
        often an advert appears and to detect fraud.
      </p>
      <p>
        Read <a href="https://policies.google.com/technologies/partner-sites">how Google uses information from sites that use
        its services</a>. You can also block or delete cookies in your browser settings. The tables, exercises and games work
        without cookies.
      </p>

      <h2>Children</h2>
      <p>
        Mathematives is made for children as well as adults. We do not knowingly collect personal information from children.
        If a child has sent us personal information by email, a parent or guardian can write to us and we will delete it.
      </p>

      <h2>Your rights</h2>
      <p>
        Depending on where you live, you can have the right to see, correct or delete the personal data we hold about you, and
        to complain to your data protection authority. The only personal data we hold ourselves is email you send us. Write to
        us to use these rights.
      </p>

      <h2>Changes to this policy</h2>
      <p>We change this page when the site changes what it does with data. The date at the top shows the latest change.</p>
    </InfoPage>
  )
}
