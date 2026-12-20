import type { Metadata } from 'next';
import { Bricolage_Grotesque, Hanken_Grotesk } from 'next/font/google';

import { ButtonFill } from '@/components/button-fill';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { SiteStructuredData } from '@/components/structured-data';
import { WhatsAppFab } from '@/components/whatsapp-fab';
import { site } from '@/content/site';
import './globals.css';

/**
 * schema.org `sameAs` — the profiles that corroborate this is the same entity.
 * Read off the footer's Follow column so a link added there is picked up here
 * automatically; placeholder "#" entries are skipped.
 */
const socialProfiles = site.footer.columns
  .flatMap((column) => column.links)
  .map((link) => link.href)
  .filter((href) => href.startsWith('http'));

const display = Bricolage_Grotesque({
  variable: '--font-display',
  subsets: ['latin'],
  display: 'swap',
});

const body = Hanken_Grotesk({
  variable: '--font-body',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(site.meta.url),
  title: {
    // Pages set `title.absolute`, so this only covers routes that don't.
    default: site.seo.home.title,
    template: `%s | ${site.meta.name}`,
  },
  description: site.meta.description,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: site.meta.name,
    locale: site.meta.locale,
    url: '/',
    title: site.seo.home.title,
    description: site.seo.home.description,
    images: '/opengraph-image',
  },
  twitter: {
    card: 'summary_large_image',
    title: site.seo.home.title,
    description: site.seo.home.description,
    images: ['/opengraph-image'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en-GB" className={`${display.variable} ${body.variable}`}>
      <body>
        <a href="#main" className="skipLink">
          Skip to content
        </a>
        <SiteStructuredData sameAs={socialProfiles} />
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <WhatsAppFab />
        <ButtonFill />
      </body>
    </html>
  );
}
