import Link from 'next/link'
import type { Locale } from '../../../lib/i18n-config'
import { infoPages } from '../../../lib/site-owner'

// Labels in the order of infoPages: about, contact, privacy.
const labels: Record<Locale, [string, string, string]> = {
  tr: ['Hakkımızda', 'İletişim', 'Gizlilik'],
  es: ['Acerca de', 'Contacto', 'Privacidad'],
  de: ['Über uns', 'Kontakt', 'Datenschutz'],
  cs: ['O nás', 'Kontakt', 'Ochrana soukromí'],
  uk: ['Про нас', 'Контакти', 'Конфіденційність'],
  fi: ['Tietoa meistä', 'Yhteystiedot', 'Tietosuoja'],
  fr: ['À propos', 'Contact', 'Confidentialité'],
  sv: ['Om oss', 'Kontakt', 'Integritet'],
  pt: ['Sobre', 'Contato', 'Privacidade'],
  en: ['About', 'Contact', 'Privacy'],
  pl: ['O nas', 'Kontakt', 'Prywatność'],
  id: ['Tentang', 'Kontak', 'Privasi'],
}

export default function InfoLinks({ lang }: { lang: Locale }) {
  return (
    <nav aria-label="Mathematives" className="flex flex-wrap justify-center gap-x-5 gap-y-2">
      {infoPages.map((page, i) => (
        <Link key={page} href={`/${page}`} hrefLang="en" className="py-1 underline-offset-4 hover:underline">
          {labels[lang][i]}
        </Link>
      ))}
    </nav>
  )
}
