import type { Metadata, Viewport } from 'next';
import { IBM_Plex_Sans } from 'next/font/google';
import Script from 'next/script';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import { SITE_CONFIG, getMedicalBusinessSchema } from '@/lib/seo/schema';
import { PRODUCT_EXTRA_LINKS, getLiveCategoryGroups } from '@/lib/categories';

const GA_ID = 'G-0Y1TFWLNSE';

const plexSans = IBM_Plex_Sans({
  subsets: ['latin'],
  variable: '--font-plex',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#0F2942',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: `${SITE_CONFIG.name} | Independent Medical Equipment Consulting Kenya`,
    template: '%s | Medwise',
  },
  description: SITE_CONFIG.description,
  keywords: [
    'medical equipment Kenya',
    'hospital equipment consulting',
    'clinic setup equipment list',
    'biomedical maintenance Nairobi',
    'medical equipment calibration',
    'medical device sourcing Kenya',
    'X-ray machine consulting Kenya',
    'laboratory equipment calibration Nairobi',
    'Medwise Technical Consulting',
    'biomedical engineering Kenya',
  ],
  authors: [{ name: 'Medwise Technical Consulting Team' }],
  creator: SITE_CONFIG.name,
  publisher: SITE_CONFIG.name,
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  openGraph: {
    type: 'website',
    locale: 'en_KE',
    url: SITE_CONFIG.url,
    title: `${SITE_CONFIG.name} | Independent Medical Equipment Consulting Kenya`,
    description: SITE_CONFIG.description,
    siteName: SITE_CONFIG.name,
    images: [
      {
        url: SITE_CONFIG.ogImage,
        alt: `${SITE_CONFIG.name}: Medical Device Advisory & Sourcing Kenya`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_CONFIG.name,
    description: SITE_CONFIG.description,
    images: [SITE_CONFIG.ogImage],
  },
  icons: {
    // favicon.ico comes from app/favicon.ico; the Android icons are in site.webmanifest.
    icon: [
      { url: '/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
      { url: '/favicon-192x192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  manifest: '/site.webmanifest',
  verification: {
    google: 'XZS7nN8CIDsaRo6q_xxrC58EuWebIK3MCAkp8YZEnNs',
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = getMedicalBusinessSchema();

  return (
    <html lang="en" className={`${plexSans.variable} scroll-smooth`}>
      {/* Fonts are self-hosted by next/font, and the verification tag and icons
          come from `metadata` above, so nothing is added to <head> by hand. */}
      <body className="min-h-screen bg-white font-sans text-[hsl(var(--foreground))] antialiased flex flex-col justify-between selection:bg-[hsl(var(--primary))] selection:text-white relative">
        {/* Structured Data (JSON-LD) for LocalBusiness / MedicalBusiness */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {/* Google Analytics, loaded after the page becomes interactive */}
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
        </Script>
        <Navbar productGroups={getLiveCategoryGroups()} extraLinks={PRODUCT_EXTRA_LINKS} />
        <main className="flex-grow">{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}


