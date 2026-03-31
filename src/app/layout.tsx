import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/react';
import './globals.css';

const BASE_URL = 'https://langapp-rho.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: 'LinguaRep — Learn Languages with Spaced Repetition',
  description: 'Master Chinese, Japanese, Russian, Spanish, and Thai with science-backed spaced repetition. Top 100 to 1000 most common words. $9.99/month.',
  icons: {
    icon: '/favicon.svg',
  },
  openGraph: {
    title: 'LinguaRep — Learn 5 Languages with Spaced Repetition',
    description: 'Science-backed flashcards. $9.99/month.',
    type: 'website',
    url: BASE_URL,
  },
  alternates: {
    canonical: BASE_URL,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-[100dvh] bg-[#0a0a0a] text-white antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
