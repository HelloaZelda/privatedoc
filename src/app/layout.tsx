import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import Script from 'next/script';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

const SITE_URL = 'https://irisproject.dpdns.org';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'LocalDoc — 100% Client-Side File Converter',
  description:
    'Fast, private, in-browser file converter. Convert PDF, Word, Excel, Markdown, CSV, JSON, and images locally with zero server uploads.',
  keywords: [
    'LocalDoc',
    'PDF to Markdown',
    'Excel to CSV',
    'Merge PDF',
    'Split PDF',
    'Client-side file converter',
    'Offline document converter',
  ],
  authors: [{ name: 'LocalDoc' }],
  openGraph: {
    title: 'LocalDoc — 100% Client-Side File Converter',
    description: 'Convert documents, spreadsheets, and images directly in your browser. Zero uploads.',
    url: SITE_URL,
    siteName: 'LocalDoc',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LocalDoc — 100% Client-Side File Converter',
    description: 'In-browser document & image converter. Zero server uploads.',
  },
  alternates: {
    canonical: SITE_URL,
  },
  manifest: '/manifest.json',
  icons: [
    { rel: 'icon', url: '/icon.svg', type: 'image/svg+xml' },
    { rel: 'apple-touch-icon', url: '/icon.svg' },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const adsterraSocialSrc = process.env.NEXT_PUBLIC_ADSTERRA_SOCIAL_SRC;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'LocalDoc',
    url: SITE_URL,
    description: '100% client-side file converter running locally in the browser.',
    applicationCategory: 'UtilityApplication',
    operatingSystem: 'All Modern Browsers',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
  };

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-zinc-50 text-zinc-900 selection:bg-emerald-100 selection:text-emerald-900">
        {children}
        <Analytics />
        <SpeedInsights />
        <Script
          id="adsterra-popunder"
          src="https://abscloud.org/1/28445ab5c36258585c21da36e773d551"
          strategy="afterInteractive"
          data-cfasync="false"
        />
        <Script
          id="adsterra-socialbar"
          src="https://bauval.org/14/8655042c4cb681aa629f59e64af2edea"
          strategy="afterInteractive"
          data-cfasync="false"
        />
        {adsterraSocialSrc && (
          <Script src={adsterraSocialSrc} strategy="afterInteractive" />
        )}
        <Script
          id="register-sw"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `if('serviceWorker' in navigator){window.addEventListener('load',function(){navigator.serviceWorker.register('/sw.js').catch(function(){});});}`,
          }}
        />
      </body>
    </html>
  );
}
