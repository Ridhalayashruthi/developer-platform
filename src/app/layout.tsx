import { SITE_URL } from '@/lib/site-url';
import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { GoogleAnalytics } from '@next/third-parties/google';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { themeInitScript } from '@/lib/theme';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "./" },
  title: {
    default:
      'DevWorkKit | Debug, Document & Grow as a Developer',
    template: '%s | DevWorkKit',
  },
  description:
    'Free browser-based developer workbench: mask sensitive JSON fields, sign PDFs locally, format data, practice technical interviews, and compare salary offers.',
  keywords: [
    'developer tools online',
    'JSON formatter',
    'JWT decoder',
    'UUID v4 generator',
    'regex tester',
    'frontend interview questions',
    'developer roadmaps',
  ],
  openGraph: {
    title: 'DevWorkKit | Turn everyday engineering work into progress.',
    description:
      'Browser-based developer utilities, JSON redaction, PDF signing, interview preparation, and salary calculators.',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang='en'
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className='min-h-screen flex flex-col bg-background text-foreground'>
        <a href='#main-content' className='sr-only z-[60] rounded-lg bg-card px-4 py-3 text-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3'>
          Skip to content
        </a>
        <Navbar />
        <main id='main-content' tabIndex={-1} className='flex-1'>{children}</main>
        <Footer />
        {process.env.VERCEL_ENV === 'production' && (
          <GoogleAnalytics gaId='G-J6920SV1L5' />
        )}
      </body>
    </html>
  );
}
