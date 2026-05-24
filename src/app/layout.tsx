import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'SpendWise AI — Free AI Spend Audit for Startups',
    template: '%s | SpendWise AI',
  },
  description:
    'Find out if you\'re overpaying for AI tools in 60 seconds. Free audit of Cursor, Claude, ChatGPT, GitHub Copilot and more — get your personalized savings report instantly.',
  keywords: ['AI tools', 'spend audit', 'Cursor', 'Claude', 'ChatGPT', 'GitHub Copilot', 'startup savings', 'AI costs'],
  authors: [{ name: 'SpendWise AI' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: process.env.NEXT_PUBLIC_BASE_URL ?? 'https://spendwiseai.vercel.app',
    siteName: 'SpendWise AI',
    title: 'SpendWise AI — Free AI Spend Audit for Startups',
    description: 'Find out if you\'re overpaying for AI tools in 60 seconds.',
    images: [
      {
        url: '/og-default.png',
        width: 1200,
        height: 630,
        alt: 'SpendWise AI — AI Spend Audit',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SpendWise AI — Free AI Spend Audit',
    description: 'Find out if you\'re overpaying for AI tools in 60 seconds.',
    images: ['/og-default.png'],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-[#050508] text-gray-100 antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}
