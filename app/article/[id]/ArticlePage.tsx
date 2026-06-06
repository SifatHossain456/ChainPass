'use client';

import Link from 'next/link';
import PaywallGate from '@/components/Paywall/PaywallGate';
import type { Article } from '@/data/articles';

export default function ArticlePage({ article }: { article: Article }) {
  return (
    <div style={{ background: '#07071a', minHeight: '100dvh', paddingBottom: 60 }}>
      <div style={{ maxWidth: 720, margin: '0 auto', padding: '0 16px' }}>

        {/* Breadcrumb */}
        <div style={{ padding: '16px 0 0', marginBottom: 24, display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.8rem' }}>
          <Link href="/" style={{ color: '#475569', textDecoration: 'none' }}>Home</Link>
          <span style={{ color: '#1e2044' }}>›</span>
          <span style={{ color: '#60a5fa' }}>{article.category}</span>
          <span style={{ color: '#1e2044' }}>›</span>
          <span style={{ color: '#475569', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: 200 }}>{article.title}</span>
        </div>

        {/* Article header */}
        <header style={{ marginBottom: 32 }}>
          {/* Category badge */}
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 14 }}>
            <span style={{ background: '#1a1a3a', borderRadius: 20, padding: '4px 12px', color: '#60a5fa', fontSize: '0.75rem', fontWeight: 700 }}>
              {article.category}
            </span>
            {article.tags.map(tag => (
              <span key={tag} style={{ background: '#0a0a1f', borderRadius: 20, padding: '4px 10px', color: '#475569', fontSize: '0.72rem' }}>
                {tag}
              </span>
            ))}
          </div>

          <h1 style={{ color: '#e2e8f0', fontWeight: 900, fontSize: 'clamp(1.4rem, 5vw, 2rem)', margin: '0 0 14px', lineHeight: 1.25, letterSpacing: '-0.02em' }}>
            {article.title}
          </h1>

          {/* Meta row */}
          <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', alignItems: 'center' }}>
            <span style={{ color: '#475569', fontSize: '0.78rem', display: 'flex', alignItems: 'center', gap: 6 }}>
              <span>✍️</span> {article.author}
            </span>
            <span style={{ color: '#475569', fontSize: '0.78rem', display: 'flex', alignItems: 'center', gap: 6 }}>
              <span>📅</span> {article.publishedAt}
            </span>
            <span style={{ color: '#475569', fontSize: '0.78rem', display: 'flex', alignItems: 'center', gap: 6 }}>
              <span>⏱</span> {article.readTime} read
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ color: '#fbbf24', fontWeight: 800, fontSize: '0.85rem', fontFamily: 'monospace' }}>
                🔒 {article.priceLabel}
              </span>
              <span style={{ color: '#334155', fontSize: '0.72rem' }}>to unlock</span>
            </span>
          </div>

          {/* Divider */}
          <div style={{ height: 1, background: 'linear-gradient(90deg, #1e2044, transparent)', marginTop: 20 }} />
        </header>

        {/* Paywall gate — shows preview + payment, or full content */}
        <PaywallGate article={article} />

        {/* Back link */}
        <div style={{ marginTop: 40 }}>
          <Link href="/" style={{ color: '#475569', textDecoration: 'none', fontSize: '0.85rem', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            ← Back to articles
          </Link>
        </div>

      </div>
    </div>
  );
}
