import type { Metadata, Viewport } from 'next';
import { Bodoni_Moda, IBM_Plex_Sans, IBM_Plex_Sans_Arabic } from 'next/font/google';
import { LanguageProvider } from '@/context/LanguageContext';
import './globals.css';

const bodoni = Bodoni_Moda({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  axes: ['opsz'],
  variable: '--font-bodoni',
  display: 'swap',
});

const plex = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-plex',
  display: 'swap',
});

const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic', 'latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-plex-arabic',
  display: 'swap',
  // Only Arabic pages use it: fetch it when it is needed instead of preloading it for everyone
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL('https://abdelrahman-abuzaid-portfolio.vercel.app'),
  title: 'Abdelrahman Abuzaid — I find the real problem, then build what fixes it',
  description:
    'Software engineering student in Amman. IT support at Ruwwad Al-Tanmeya, websites and apps for real organizations, automation with AI, and motion videos that explain tech.',
  keywords: [
    'Abdelrahman Abuzaid',
    'عبد الرحمن أبو زيد',
    'Software Engineer Jordan',
    'Fed3',
    'Mutatawi',
    'Next.js',
    'Remotion',
    'Motion Graphics',
    'IT Support',
    'Amman',
  ],
  authors: [{ name: 'Abdelrahman Abuzaid' }],
  creator: 'Abdelrahman Abuzaid',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    alternateLocale: 'ar_JO',
    title: 'Abdelrahman Abuzaid',
    description: 'I find what is really broken, then build what fixes it. Websites, apps, automation, IT and motion video from Amman.',
    siteName: 'Abdelrahman Abuzaid',
    images: [{ url: '/og.png', width: 1536, height: 1024, alt: 'Abdelrahman Abuzaid' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Abdelrahman Abuzaid',
    description: 'I find what is really broken, then build what fixes it.',
    images: ['/og.png'],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#151012',
  colorScheme: 'dark',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${bodoni.variable} ${plex.variable} ${plexArabic.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className="grain">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
