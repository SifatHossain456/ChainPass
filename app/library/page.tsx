'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useAccount } from 'wagmi';
import { useConnectModal } from '@rainbow-me/rainbowkit';
import { getUnlockedArticles } from '@/lib/unlockStorage';
import { getArticle } from '@/data/articles';
import type { Article } from '@/data/articles';

export default function LibraryPage() {
  const { address, isConnected } = useAccount();
  const { openConnectModal } = useConnectModal();
  const [unlocked, setUnlocked] = useState<Article[]>([]);

  useEffect(() => {
    if (!address) return;
    const ids = getUnlockedArticles(address);
    setUnlocked(ids.map(id => getArticle(id)).filter(Boolean) as Article[]);
  }, [address]);

  return (
    <div style={{ background: '#07071a', minHeight: '100dvh', paddingBottom: 60 }}>
      <div style={{ maxWidth: 760, margin: '0 auto', padding: '24px 16px' }}>

        <div style={{ marginBottom: 24 }}>
          <h1 style={{ color: '#e2e8f0', fontWeight: 900, fontSize: '1.5rem', margin: '0 0 4px' }}>My Library</h1>
          <p style={{ color: '#475569', fontSize: '0.8rem', margin: 0 }}>Articles you've unlocked with x402 payments</p>
        </div>

        {!isConnected ? (
          <div style={{ background: '#0f0f28', border: '1px solid #1e2044', borderRadius: 20, padding: '40px 24px', textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', marginBottom: 16 }}>🔗</div>
            <p style={{ color: '#e2e8f0', fontWeight: 700, fontSize: '1rem', margin: '0 0 8px' }}>Connect Your Wallet</p>
            <p style={{ color: '#64748b', fontSize: '0.85rem', margin: '0 0 20px', lineHeight: 1.6 }}>
              Connect your wallet to see which articles you've unlocked.
            </p>
            <button
              onClick={() => openConnectModal?.()}
              style={{ padding: '12px 28px', background: '#2563eb', border: 'none', borderRadius: 14, color: '#fff', fontWeight: 700, cursor: 'pointer', fontSize: '0.9rem' }}
            >
              Connect Wallet
            </button>
          </div>
        ) : unlocked.length === 0 ? (
          <div style={{ background: '#0f0f28', border: '1px solid #1e2044', borderRadius: 20, padding: '40px 24px', textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', marginBottom: 16 }}>📚</div>
            <p style={{ color: '#e2e8f0', fontWeight: 700, fontSize: '1rem', margin: '0 0 8px' }}>No articles yet</p>
            <p style={{ color: '#64748b', fontSize: '0.85rem', margin: '0 0 20px', lineHeight: 1.6 }}>
              Browse the articles and pay with ETH on Base Sepolia to unlock them.
            </p>
            <Link href="/" style={{ display: 'inline-block', padding: '12px 28px', background: '#2563eb', borderRadius: 14, color: '#fff', fontWeight: 700, textDecoration: 'none', fontSize: '0.9rem' }}>
              Browse Articles →
            </Link>
          </div>
        ) : (
          <>
            <p style={{ color: '#475569', fontSize: '0.8rem', marginBottom: 16 }}>
              {unlocked.length} article{unlocked.length !== 1 ? 's' : ''} unlocked
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16 }}>
              {unlocked.map(article => (
                <Link key={article.id} href={`/article/${article.id}`} style={{ textDecoration: 'none' }}>
                  <div
                    style={{ background: '#0a2010', border: '1px solid #166534', borderRadius: 18, padding: '18px 20px', cursor: 'pointer', transition: 'transform 0.12s' }}
                    onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-2px)'}
                    onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)'}
                  >
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 8 }}>
                      <span style={{ fontSize: '1rem' }}>✅</span>
                      <span style={{ background: '#052010', borderRadius: 20, padding: '2px 10px', color: '#4ade80', fontSize: '0.68rem', fontWeight: 700 }}>UNLOCKED</span>
                    </div>
                    <h3 style={{ color: '#e2e8f0', fontWeight: 700, fontSize: '0.9rem', margin: '0 0 8px', lineHeight: 1.4 }}>{article.title}</h3>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ color: '#475569', fontSize: '0.72rem' }}>{article.readTime} read</span>
                      <span style={{ color: '#4ade80', fontWeight: 700, fontSize: '0.78rem' }}>Read now →</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
