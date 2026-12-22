import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Archivo, Inter } from 'next/font/google'
import { CrmQueryTracker } from '@/components/landing/crm-query-tracker'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const archivo = Archivo({ subsets: ['latin'], variable: '--font-archivo' })

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://highpremium.com.br'

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: 'High Premium | Centro Automotivo em Cabo Frio – Manutenção e Estética',
    template: '%s | High Premium – Cabo Frio',
  },
  description:
    'High Premium em Cabo Frio: revisão preventiva, troca de óleo de câmbio, funilaria e pintura, suspensão e revisão elétrica. Atendimento especializado, orçamento pelo WhatsApp.',
  keywords: [
    'oficina mecânica Cabo Frio',
    'revisão preventiva Cabo Frio',
    'troca óleo câmbio Cabo Frio',
    'retoque automotivo Cabo Frio',
    'suspensão Cabo Frio',
    'diagnóstico elétrico Cabo Frio',
    'High Premium centro automotivo',
  ],
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: BASE_URL,
    siteName: 'High Premium Centro Automotivo',
    title: 'High Premium | Centro Automotivo em Cabo Frio',
    description:
      'Manutenção, diagnóstico e estética automotiva com atendimento especializado em Cabo Frio - RJ. Solicite seu orçamento pelo WhatsApp.',
    images: [{ url: '/logo-highpremium.jpg', width: 400, height: 400, alt: 'High Premium Centro Automotivo' }],
  },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  themeColor: '#080808',
}

const schemaOrg = {
  '@context': 'https://schema.org',
  '@type': 'AutoRepair',
  name: 'High Premium Centro Automotivo',
  description:
    'Oficina automotiva especializada em revisão preventiva, troca de óleo de câmbio, funilaria e pintura, suspensão automotiva e revisão elétrica em Cabo Frio - RJ.',
  url: BASE_URL,
  telephone: '+552299213-5394',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'R. Poeta Vitorino Carriço, 100',
    addressLocality: 'Cabo Frio',
    addressRegion: 'RJ',
    addressCountry: 'BR',
    postalCode: '28905-000',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: -22.8905,
    longitude: -42.0187,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '08:00',
      closes: '17:00',
    },
  ],
  priceRange: '$$',
  image: `${BASE_URL}/logo-highpremium.jpg`,
  sameAs: ['https://www.google.com/maps'],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${archivo.variable}`}>
      <head>
        {/* Google Tag Manager */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-M4ZWM884');`,
          }}
        />
        {/* End Google Tag Manager */}
        {/* Meta Pixel Code */}
        <script
          dangerouslySetInnerHTML={{
            __html: `!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '1724567671939534');
fbq('track', 'PageView');`,
          }}
        />
        {/* End Meta Pixel Code */}
        {/* Schema.org AutoRepair */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaOrg) }}
        />
      </head>
      <body className="antialiased">
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-M4ZWM884"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        {/* End Google Tag Manager (noscript) */}
        {/* Meta Pixel (noscript) */}
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: 'none' }}
            src="https://www.facebook.com/tr?id=1724567671939534&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
        {/* End Meta Pixel (noscript) */}
        {children}
        <CrmQueryTracker />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
