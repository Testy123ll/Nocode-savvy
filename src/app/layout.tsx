import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from '@/components/Providers';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Emmanuel Ajibewe | No Code Savvy',
    template: '%s | No Code Savvy',
  },
  description:
    'I Build Slick Apps Without Code. From local shops to global startups, Emmanuel helps brands build digital products faster — without traditional development headaches.',
  keywords: ['no-code', 'Bubble', 'Softr', 'web development', 'app builder', 'Emmanuel Ajibewe'],
  authors: [{ name: 'Emmanuel Ajibewe', url: 'https://nocodesavvy.com' }],
  creator: 'Emmanuel Ajibewe',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://nocodesavvy.com',
    siteName: 'No Code Savvy',
    title: 'Emmanuel Ajibewe | No Code Savvy',
    description: 'Build powerful digital products without code.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Emmanuel Ajibewe | No Code Savvy',
    description: 'Build powerful digital products without code.',
    creator: '@nocodesavvy',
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
    <html lang="en" suppressHydrationWarning className={inter.variable}>
      <head>
        {/* Material Symbols for icons */}
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased transition-colors duration-300 bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 overflow-x-hidden">
        <Providers>
          {/* Stitch Loop — animated background orbs for the whole site */}
          <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10" aria-hidden="true">
            <div className="stitch-orb stitch-orb-1 top-[-200px] left-[20%] opacity-20" />
            <div className="stitch-orb stitch-orb-2 bottom-[-150px] right-[10%] opacity-15" />
          </div>

          <Navbar />

          <main className="pt-20 min-h-screen">
            {children}
          </main>

          <Footer />
        </Providers>
      </body>
    </html>
  );
}
