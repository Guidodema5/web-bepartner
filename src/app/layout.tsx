import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import './globals.css'
import Script from 'next/script'
import AnotarLlegada from '@/components/AnotarLlegada'
import { SITIO, ID_ORGANIZACION, organizacion, grafo } from '@/lib/seo'

// Misma tipografía que la app de anuncios: Geist para todo y Geist Mono para etiquetas y números.

export const metadata: Metadata = {
  // La dirección oficial es con www: bepartner.lat redirige ahí (Vercel).
  metadataBase: new URL('https://www.bepartner.lat'),
  title: {
    default: 'Bepartner | Clientes calificados con publicidad digital',
    template: '%s | Bepartner',
  },
  description:
    'Agencia que consigue clientes calificados con publicidad digital para mayoristas, distribuidores, fábricas e inmobiliarias. Nos enfocamos en tus ventas, no en la cantidad de consultas.',
  keywords: [
    'clientes calificados',
    'conseguir clientes con publicidad',
    'publicidad para mayoristas',
    'publicidad para distribuidores',
    'publicidad para fábricas',
    'clientes para inmobiliarias',
    'publicidad para agentes inmobiliarios',
    'agencia de publicidad digital argentina',
    'meta ads argentina',
    'clientes mayoristas',
  ],
  authors: [{ name: 'Bepartner', url: 'https://www.bepartner.lat' }],
  creator: 'Bepartner',
  publisher: 'Bepartner',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large' as const,
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'es_AR',
    url: 'https://www.bepartner.lat',
    siteName: 'Bepartner',
    title: 'Bepartner | Clientes calificados con publicidad digital',
    description:
      'Agencia que consigue clientes calificados con publicidad digital para mayoristas, distribuidores, fábricas e inmobiliarias. Nos enfocamos en tus ventas, no en la cantidad de consultas.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 1200,
        alt: 'Bepartner — Clientes calificados con publicidad digital',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bepartner | Clientes calificados con publicidad digital',
    description:
      'Agencia que consigue clientes calificados con publicidad digital para mayoristas, distribuidores, fábricas e inmobiliarias. Nos enfocamos en tus ventas, no en la cantidad de consultas.',
    images: ['/og-image.jpg'],
  },
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: [
      { url: '/logo-violet.png', type: 'image/png' },
    ],
    apple: '/logo-violet.png',
  },
}

// Organización y sitio en un solo grafo (src/lib/seo.ts). Las preguntas frecuentes van en la portada, que es donde se ven.
const datosSitio = grafo(organizacion, {
  '@type': 'WebSite',
  '@id': `${SITIO}/#sitio`,
  name: 'Bepartner',
  url: SITIO,
  inLanguage: 'es-AR',
  publisher: { '@id': ID_ORGANIZACION },
})

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es-AR" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: datosSitio }} />
        {/* Meta Pixel Code (píxel 1482008153447212, Guido 30/10/2026: reemplaza al 2325479608251375) */}
        <Script id="facebook-pixel" strategy="afterInteractive">
          {`
            if (/(^|\\.)bepartner\\.lat$/.test(location.hostname)) {
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '1482008153447212');
            fbq('track', 'PageView');
            }
          `}
        </Script>
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: 'none' }}
            src="https://www.facebook.com/tr?id=1482008153447212&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
        {/* Solo mide en bepartner.lat: las pruebas en la computadora no cuentan como leads (23/12/2026). */}
        {/* End Meta Pixel Code */}
      </head>
      <body className="font-sans">
        <AnotarLlegada />
        {children}
      </body>
    </html>
  )
}
