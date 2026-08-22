// FILE: app/layout.tsx
// ============================================
// Root Layout - Fonts, Providers, Global Setup
// ============================================

import type { Metadata, Viewport } from 'next';
import { Space_Grotesk, JetBrains_Mono, Cairo } from 'next/font/google';
import { LanguageProvider } from '@/context/LanguageContext';
import './globals.css';

// Font configurations
const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  variable: '--font-cairo',
  display: 'swap',
});

// Metadata
export const metadata: Metadata = {
  metadataBase: new URL('https://abdelrahman-abuzaid-protofolio.vercel.app'),
  title: 'Abdelrahman Abuzaid | IT Technical Support',
  description: 'IT Technical Support Specialist, Software Engineering student, and AI-assisted software builder in Amman, Jordan.',
  keywords: ['Abdelrahman Abuzaid', 'IT Technical Support', 'Help Desk', 'Technical Support', 'Software Engineering Student', 'Jordan', 'Portfolio'],
  authors: [{ name: 'Abdelrahman Abuzaid' }],
  creator: 'Abdelrahman Abuzaid',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    alternateLocale: 'ar_JO',
    title: 'Abdelrahman Abuzaid | IT Technical Support',
    description: 'IT Technical Support Specialist, Software Engineering student, and AI-assisted software builder.',
    siteName: 'Abdelrahman Abuzaid Portfolio',
    images: [
      {
        url: '/og.png',
        width: 1536,
        height: 1024,
        alt: 'Abdelrahman Abuzaid, IT Technical Support Specialist',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Abdelrahman Abuzaid | IT Technical Support',
    description: 'IT Technical Support Specialist and Software Engineering student',
    images: ['/og.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f8f9fa' },
    { media: '(prefers-color-scheme: dark)', color: '#050505' },
  ],
  colorScheme: 'dark light',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} ${cairo.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className="bg-carbon antialiased" style={{ color: 'var(--text-primary)' }}>
        <LanguageProvider>
          {children}
          {/* Noise overlay */}
          <div className="noise-overlay" aria-hidden="true" />
        </LanguageProvider>
      </body>
    </html>
  );
}
