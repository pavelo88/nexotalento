import type React from 'react';
import type { Metadata } from 'next';
import { Inter, Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google';
import '../index.css';
import { AppShell } from '../components/AppShell';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.nexotalento.com'),
  alternates: {
    canonical: '/',
  },
  title: 'Nexo Talento | Executive Search y Selección Directiva',
  description:
    'Executive Search de alta precisión y atención personalizada en España y LATAM. Terna directiva validada en 18 días con garantía contractual de hasta 6 meses.',
  openGraph: {
    title: 'Nexo Talento | Executive Search y Selección Directiva',
    description:
      'Executive Search de alta precisión y atención personalizada en España y LATAM. Terna directiva validada en 18 días.',
    url: 'https://www.nexotalento.com',
    siteName: 'Nexo Talento',
    images: [
      {
        url: 'https://www.nexotalento.com/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Nexo Talento — Executive Search',
      },
    ],
    locale: 'es_ES',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nexo Talento | Executive Search y Selección Directiva',
    description:
      'Executive Search de alta precisión y atención personalizada en España y LATAM.',
    images: ['https://www.nexotalento.com/og-image.jpg'],
  },
};

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://www.nexotalento.com/#organization',
      name: 'Nexo Talento',
      legalName: 'Nexo Talento Consultores S.L.',
      url: 'https://www.nexotalento.com',
      logo: 'https://www.nexotalento.com/og-image.jpg',
      telephone: '+34 614 143 763',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Calle Cabestrero 5',
        postalCode: '28012',
        addressLocality: 'Madrid',
        addressCountry: 'ES',
      },
      areaServed: ['ES', 'LATAM'],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://www.nexotalento.com/#website',
      url: 'https://www.nexotalento.com',
      name: 'Nexo Talento',
      inLanguage: 'es-ES',
      publisher: {
        '@id': 'https://www.nexotalento.com/#organization',
      },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="es-ES"
      className={`${inter.variable} ${plusJakarta.variable} ${playfair.variable}`}
      suppressHydrationWarning
    >
      <head>
        <meta property="og:image" content="https://www.nexotalento.com/og-image.jpg" />
        <meta property="og:image:secure_url" content="https://www.nexotalento.com/og-image.jpg" />
        <meta name="twitter:image" content="https://www.nexotalento.com/og-image.jpg" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
      </head>
      <body className="antialiased">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
