import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import { withBasePath } from '@/lib/paths';
import {
  MotionProvider,
  PageTransitionCurtain,
  ScrollProgressRail,
} from '@/components/motion/MotionPrimitives';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';

const monaSans = localFont({
  src: [
    { path: '../fonts/mona-sans-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: '../fonts/mona-sans-latin-500-normal.woff2', weight: '500', style: 'normal' },
    { path: '../fonts/mona-sans-latin-600-normal.woff2', weight: '600', style: 'normal' },
    { path: '../fonts/mona-sans-latin-700-normal.woff2', weight: '700', style: 'normal' },
    { path: '../fonts/mona-sans-latin-800-normal.woff2', weight: '800', style: 'normal' },
    { path: '../fonts/mona-sans-latin-900-normal.woff2', weight: '900', style: 'normal' },
  ],
  variable: '--font-mona',
  display: 'swap',
});

const instrumentSerif = localFont({
  src: [
    {
      path: '../fonts/instrument-serif-latin-400-normal.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../fonts/instrument-serif-latin-400-italic.woff2',
      weight: '400',
      style: 'italic',
    },
  ],
  variable: '--font-editorial',
  display: 'swap',
});

const poppins = localFont({
  src: [
    { path: '../fonts/poppins-latin-700-normal.woff2', weight: '700', style: 'normal' },
    { path: '../fonts/poppins-latin-800-normal.woff2', weight: '800', style: 'normal' },
  ],
  variable: '--font-poppins',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://playify.in'),
  title: 'Playify',
  description:
    'Book turfs instantly, score every ball live, rally your squad, and run venues effortlessly with Playify and Playify Partner.',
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
      className={`${monaSans.variable} ${instrumentSerif.variable} ${poppins.variable}`}
    >
      <body className="min-h-screen bg-[#F4F4ED] text-[#282C20] antialiased">
        <MotionProvider>
          <PageTransitionCurtain />
          <SiteHeader />
          <ScrollProgressRail />
          <main id="main-content" className="overflow-x-clip">
            {children}
          </main>
          <SiteFooter />
        </MotionProvider>
      </body>
    </html>
  );
}
