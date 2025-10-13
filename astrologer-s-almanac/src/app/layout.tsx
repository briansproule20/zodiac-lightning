import Header from '@/app/_components/header';
import { Providers } from '@/providers';
import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: "Astrologer's Almanac",
  description: 'Your personal guide to the stars - AI-powered astrological insights and guidance',
  icons: {
    icon: '/favicon.png',
    apple: '/icon.png',
  },
  openGraph: {
    title: "Astrologer's Almanac",
    description: 'Your personal guide to the stars - AI-powered astrological insights and guidance',
    images: ['/icon.png'],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Astrologer's Almanac",
    description: 'Your personal guide to the stars - AI-powered astrological insights and guidance',
    images: ['/icon.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} flex h-screen flex-col antialiased`}
      >
        <Providers>
          <Header title="Astrologer's Almanac" />
          <div className="min-h-0 flex-1">{children}</div>
        </Providers>
      </body>
    </html>
  );
}
