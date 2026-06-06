import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from '@/components/Layout/Providers';
import { NavBar } from '@/components/Layout/NavBar';

const inter = Inter({ subsets: ['latin'], display: 'swap' });

export const metadata: Metadata = {
  title: 'ChainPass — Crypto Knowledge, Unlocked on Base',
  description: 'Pay once with ETH on Base to unlock premium crypto guides. Powered by the x402 payment protocol.',
  manifest: '/manifest.json',
  appleWebApp: { capable: true, statusBarStyle: 'black-translucent', title: 'ChainPass' },
  openGraph: { title: 'ChainPass', description: 'x402 micropayment content platform on Base.', type: 'website' },
};

export const viewport: Viewport = {
  width: 'device-width', initialScale: 1, maximumScale: 1,
  userScalable: false, themeColor: '#07071a',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>
        <Providers>
          <NavBar />
          <main style={{ minHeight: '100dvh', background: '#07071a' }}>
            {children}
          </main>
        </Providers>
      </body>
    </html>
  );
}
