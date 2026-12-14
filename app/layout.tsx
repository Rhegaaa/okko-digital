import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';

import { ChunkLoadErrorHandler } from '@/components/chunk-load-error-handler';
import { SITE } from '@/lib/constants';
const sans = localFont({
  src: '../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2',
  weight: '100 1000',
  variable: '--font-sans',
  display: 'swap',
});
const display = localFont({
  src: '../node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2',
  weight: '300 700',
  variable: '--font-display',
  display: 'swap',
});

export const viewport = { themeColor: '#191919' };
export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: SITE.name,
  applicationName: SITE.name,
  icons: { icon: '/images/icon.png' },
  robots:
    process.env.VERCEL_ENV && process.env.VERCEL_ENV !== 'production'
      ? { index: false, follow: false }
      : undefined,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={`${sans.variable} ${display.variable} font-sans`}>
        {children}

        {/* IMPORTANT: Do not remove — handles chunk loading race conditions in the dev server */}
        <ChunkLoadErrorHandler />
      </body>
    </html>
  );
}
