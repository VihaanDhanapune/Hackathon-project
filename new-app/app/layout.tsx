import type { Metadata } from 'next';
import { Inter } from 'next/font/google'; // 1. Import the font from next/font
import './globals.css';

// 2. Set up the font object
const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Soundscape Generator - Create Your Perfect Audio Sanctuary',
  description: 'Transform any environment into your peaceful escape. Generate custom soundscapes with AI that bring instant calm and focus to your daily life.',
  keywords: ['soundscape', 'relaxation', 'meditation', 'focus', 'ambient sounds', 'AI generated audio'],
  authors: [{ name: 'Soundscape Generator' }],
  creator: 'Soundscape Generator',
  publisher: 'Soundscape Generator',
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Soundscape Generator - AI-Powered Audio Sanctuary',
    description: 'Create personalized soundscapes for relaxation, focus, and peace of mind.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Soundscape Generator',
    description: 'Create personalized soundscapes for relaxation, focus, and peace of mind.',
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
  },
  themeColor: '#6b8e7f',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      {/* 3. The <head> tag is no longer needed; Next.js handles it with the metadata object */}
      <body className={`${inter.className} bg-background text-foreground min-h-screen antialiased`}>
        {children}
      </body>
    </html>
  );
}