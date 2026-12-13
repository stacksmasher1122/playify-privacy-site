import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import { withBasePath } from '@/lib/paths';
import {
  MotionProvider,
  ParallaxPitchBackdrop,
} from '@/components/motion/MotionPrimitives';
import { SiteFooter } from '@/components/layout/SiteFooter';

const spaceGrotesk = localFont({
  src: [
    {
      path: '../../node_modules/@fontsource/space-grotesk/files/space-grotesk-latin-400-normal.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../../node_modules/@fontsource/space-grotesk/files/space-grotesk-latin-500-normal.woff2',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../../node_modules/@fontsource/space-grotesk/files/space-grotesk-latin-600-normal.woff2',
      weight: '600',
      style: 'normal',
    },
    {
      path: '../../node_modules/@fontsource/space-grotesk/files/space-grotesk-latin-700-normal.woff2',
      weight: '700',
      style: 'normal',
    },
  ],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const anton = localFont({
  src: [
    {
      path: '../../node_modules/@fontsource/anton/files/anton-latin-400-normal.woff2',
      weight: '400',
      style: 'normal',
    },
  ],
  variable: '--font-anton',
  display: 'swap',
});

const poppins = localFont({
  src: [
    {
      path: '../../node_modules/@fontsource/poppins/files/poppins-latin-700-normal.woff2',
      weight: '700',
      style: 'normal',
    },
    {
      path: '../../node_modules/@fontsource/poppins/files/poppins-latin-800-normal.woff2',
      weight: '800',
      style: 'normal',
    },
  ],
  variable: '--font-poppins',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://playify.in'),
  title: 'Playify by Core2Web — Game on hai!',
  description:
    'Venue book karo, squad bulao, khel shuru. Static showcase of Playify for players and Playify Partner for venue owners.',
  icons: {
    icon: withBasePath('/playify-logo.png'),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${anton.variable} ${poppins.variable}`}
    >
      <body className="min-h-screen bg-black text-white antialiased selection:bg-[#1DB954] selection:text-black">
        <MotionProvider>
          <ParallaxPitchBackdrop />
          <main id="main-content" className="overflow-x-clip">{children}</main>
          <SiteFooter />
        </MotionProvider>
      </body>
    </html>
  );
}
