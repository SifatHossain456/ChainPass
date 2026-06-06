'use client';

import Link from 'next/link';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { usePathname } from 'next/navigation';

export function NavBar() {
  const path = usePathname();
  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 50, background: '#07071acc', backdropFilter: 'blur(12px)', borderBottom: '1px solid #1e2044' }}>
      <div style={{ maxWidth: 760, margin: '0 auto', padding: '10px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 2 }}>
          <span style={{ color: '#60a5fa', fontWeight: 900, fontSize: '1.1rem' }}>Chain</span>
          <span style={{ color: '#fff', fontWeight: 900, fontSize: '1.1rem' }}>Pass</span>
        </Link>
        <nav style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          {[{ href: '/library', label: 'My Library' }].map(({ href, label }) => (
            <Link key={href} href={href} style={{ color: path === href ? '#60a5fa' : '#64748b', textDecoration: 'none', fontSize: '0.875rem', fontWeight: 600 }}>
              {label}
            </Link>
          ))}
          <ConnectButton showBalance={false} chainStatus="icon" accountStatus={{ smallScreen: 'avatar', largeScreen: 'full' }} />
        </nav>
      </div>
    </header>
  );
}
