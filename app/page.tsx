'use client';

import Link from 'next/link';
import { useConnectModal } from '@rainbow-me/rainbowkit';
import { useAccount } from 'wagmi';
import { ARTICLES } from '@/data/articles';

const CATEGORIES = ['All', 'Layer 2', 'Payments', 'DeFi', 'Security', 'Development', 'Wallets'];

export default function HomePage() {
  const { isConnected } = useAccount();
  const { openConnectModal } = useConnectModal();

  return (
    <div style={{ background: '#07071a', minHeight: '100dvh', paddingBottom: 60 }}>

      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section style={{ background: 'linear-gradient(160deg, #0a0a28 0%, #0d1240 50%, #0a0a28 100%)', borderBottom: '1px solid #1a1a40', padding: '52px 20px 44px', textAlign: 'center' }}>

        {/* x402 badge */}
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#0d1a3a', border: '1px solid #1e3a6e', borderRadius: 20, padding: '6px 14px', marginBottom: 20 }}>
          <span style={{ fontSize: '0.9rem' }}>⚡</span>
          <span style={{ color: '#60a5fa', fontWeight: 700, fontSize: '0.78rem' }}>Powered by x402 Protocol on Base</span>
        </div>

        <h1 style={{ fontSize: 'clamp(2rem, 8vw, 3.2rem)', fontWeight: 900, margin: '0 0 12px', background: 'linear-gradient(135deg, #93c5fd 0%, #3b82f6 50%, #0052ff 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', letterSpacing: '-0.02em', lineHeight: 1.1 }}>
          ChainPass
        </h1>

        <p style={{ color: '#94a3b8', fontSize: '1.05rem', maxWidth: 380, margin: '0 auto 28px', lineHeight: 1.7 }}>
          Premium crypto guides, unlocked with a single micropayment on Base. No subscriptions. No accounts.
        </p>

        <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href="#articles" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '13px 28px', background: '#2563eb', borderRadius: 14, color: '#fff', fontWeight: 700, fontSize: '1rem', textDecoration: 'none', boxShadow: '0 4px 20px rgba(37,99,235,0.4)' }}>
            Browse Articles ↓
          </a>
          {!isConnected && (
            <button onClick={() => openConnectModal?.()} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '13px 20px', background: 'transparent', borderRadius: 14, border: '1px solid #2563eb55', color: '#60a5fa', fontWeight: 600, fontSize: '0.9rem', cursor: 'pointer' }}>
              🔗 Connect Wallet
            </button>
          )}
        </div>

        {/* How it works */}
        <div style={{ display: 'flex', gap: 24, justifyContent: 'center', marginTop: 36, flexWrap: 'wrap' }}>
          {[
            { step: '1', icon: '🔍', label: 'Browse & preview' },
            { step: '2', icon: '💎', label: 'Pay tiny ETH amount' },
            { step: '3', icon: '🔓', label: 'Instant full access' },
          ].map(s => (
            <div key={s.step} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 22, height: 22, borderRadius: '50%', background: '#1e3a6e', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.65rem', color: '#60a5fa', fontWeight: 800 }}>{s.step}</div>
              <span style={{ fontSize: '0.85rem' }}>{s.icon}</span>
              <span style={{ color: '#64748b', fontSize: '0.82rem' }}>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      <div style={{ maxWidth: 760, margin: '0 auto', padding: '0 16px' }}>

        {/* ── Article grid ─────────────────────────────────────────── */}
        <section id="articles" style={{ marginTop: 36 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <h2 style={{ color: '#e2e8f0', fontWeight: 800, fontSize: '1.1rem', margin: 0 }}>
              Crypto Guides
            </h2>
            <span style={{ color: '#334155', fontSize: '0.75rem' }}>{ARTICLES.length} articles</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 16 }}>
            {ARTICLES.map(article => (
              <Link key={article.id} href={`/article/${article.id}`} style={{ textDecoration: 'none' }}>
                <article
                  style={{
                    background: '#0f0f28',
                    border: '1px solid #1e2044',
                    borderRadius: 20,
                    overflow: 'hidden',
                    cursor: 'pointer',
                    transition: 'transform 0.15s, box-shadow 0.15s',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)';
                    (e.currentTarget as HTMLElement).style.boxShadow = '0 12px 30px rgba(0,0,60,0.4)';
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
                    (e.currentTarget as HTMLElement).style.boxShadow = 'none';
                  }}
                >
                  {/* Gradient header */}
                  <div style={{ height: 6, background: article.gradient.replace('22','').replace('11','') }} />

                  <div style={{ padding: '18px 20px', flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {/* Category + read time */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ background: '#1a1a3a', borderRadius: 20, padding: '3px 10px', color: '#60a5fa', fontSize: '0.7rem', fontWeight: 700 }}>
                        {article.category}
                      </span>
                      <span style={{ color: '#334155', fontSize: '0.72rem' }}>{article.readTime} read</span>
                    </div>

                    {/* Title */}
                    <h3 style={{ color: '#e2e8f0', fontWeight: 800, fontSize: '0.95rem', margin: 0, lineHeight: 1.4 }}>
                      {article.title}
                    </h3>

                    {/* Preview */}
                    <p style={{ color: '#64748b', fontSize: '0.8rem', margin: 0, lineHeight: 1.6, flex: 1, overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical' }}>
                      {article.preview}
                    </p>

                    {/* Tags */}
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                      {article.tags.map(tag => (
                        <span key={tag} style={{ background: '#0a0a1f', borderRadius: 6, padding: '2px 8px', color: '#475569', fontSize: '0.65rem' }}>
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Price row */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 8, borderTop: '1px solid #1a1a3a', marginTop: 4 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <span style={{ fontSize: '0.9rem' }}>🔒</span>
                        <span style={{ color: '#fbbf24', fontWeight: 800, fontSize: '0.9rem', fontFamily: 'monospace' }}>
                          {article.priceLabel}
                        </span>
                      </div>
                      <span style={{ color: '#2563eb', fontWeight: 700, fontSize: '0.78rem' }}>
                        Read →
                      </span>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </section>

        {/* ── x402 explainer ───────────────────────────────────────── */}
        <section style={{ marginTop: 40, background: 'linear-gradient(135deg, #0d1a3a, #0a1228)', border: '1px solid #1e3a6e', borderRadius: 20, padding: '24px 24px' }}>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 16 }}>
            <span style={{ fontSize: '1.4rem' }}>⚡</span>
            <h2 style={{ color: '#e2e8f0', fontWeight: 800, fontSize: '1rem', margin: 0 }}>What is x402?</h2>
          </div>
          <p style={{ color: '#64748b', fontSize: '0.85rem', lineHeight: 1.7, margin: '0 0 16px' }}>
            The HTTP 402 status code was reserved since 1996 as "Payment Required" — but never used. Base brought it to life. When you request locked content, the server returns 402 with payment instructions. Your wallet signs a tiny on-chain payment. The server verifies it and instantly delivers the content.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
            {[
              { icon: '🚫', title: 'No Subscription', desc: 'Pay only for what you read' },
              { icon: '🔑', title: 'No Account', desc: 'Your wallet is your identity' },
              { icon: '⛓️', title: 'On-Chain', desc: 'Verifiable on Base Sepolia' },
            ].map(f => (
              <div key={f.title} style={{ background: '#0a0a1f', borderRadius: 12, padding: 12, textAlign: 'center' }}>
                <div style={{ fontSize: '1.2rem', marginBottom: 4 }}>{f.icon}</div>
                <p style={{ color: '#e2e8f0', fontWeight: 700, fontSize: '0.75rem', margin: '0 0 2px' }}>{f.title}</p>
                <p style={{ color: '#334155', fontSize: '0.68rem', margin: 0 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Base badge ───────────────────────────────────────────── */}
        <section style={{ marginTop: 24, background: '#070714', border: '1px solid #1e2044', borderRadius: 16, padding: '14px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <p style={{ color: '#475569', fontSize: '0.78rem', margin: 0 }}>Built on Base · Payments on Base Sepolia testnet</p>
          <div style={{ background: '#0052ff22', border: '1px solid #0052ff44', borderRadius: 8, padding: '4px 12px', color: '#60a5fa', fontSize: '0.72rem', fontWeight: 700 }}>BASE</div>
        </section>

      </div>
    </div>
  );
}
