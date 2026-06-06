'use client';

import type { Article } from '@/data/articles';

interface Props {
  article: Article;
  txHash?: `0x${string}`;
}

export default function ArticleContent({ article, txHash }: Props) {
  return (
    <div>
      {/* Unlock badge */}
      <div
        style={{
          display: 'flex', alignItems: 'center', gap: 10,
          background: '#052010', border: '1px solid #166534',
          borderRadius: 12, padding: '10px 16px', marginBottom: 28,
        }}
      >
        <span style={{ fontSize: '1.1rem' }}>✅</span>
        <div>
          <p style={{ color: '#4ade80', fontWeight: 700, fontSize: '0.8rem', margin: 0 }}>
            Unlocked via x402 on Base
          </p>
          {txHash && (
            <a
              href={`https://sepolia.basescan.org/tx/${txHash}`}
              target="_blank"
              rel="noreferrer"
              style={{ color: '#166534', fontSize: '0.7rem', textDecoration: 'underline' }}
            >
              View payment tx →
            </a>
          )}
        </div>
      </div>

      {/* Full content — rendered as simple markdown-like format */}
      <div style={{ color: '#cbd5e1', lineHeight: 1.8, fontSize: '0.95rem' }}>
        {article.content.split('\n').map((line, i) => {
          if (line.startsWith('## ')) {
            return (
              <h2 key={i} style={{ color: '#e2e8f0', fontWeight: 800, fontSize: '1.2rem', margin: '28px 0 12px', borderBottom: '1px solid #1e2044', paddingBottom: 8 }}>
                {line.slice(3)}
              </h2>
            );
          }
          if (line.startsWith('### ')) {
            return <h3 key={i} style={{ color: '#e2e8f0', fontWeight: 700, fontSize: '1rem', margin: '20px 0 8px' }}>{line.slice(4)}</h3>;
          }
          if (line.startsWith('```')) {
            return null; // handled by code block logic below
          }
          if (line.startsWith('| ')) {
            return (
              <div key={i} style={{ fontFamily: 'monospace', fontSize: '0.8rem', color: '#94a3b8', padding: '2px 0', borderBottom: '1px solid #1a1a3a' }}>
                {line}
              </div>
            );
          }
          if (line.startsWith('- ') || line.startsWith('* ')) {
            return (
              <div key={i} style={{ display: 'flex', gap: 8, margin: '4px 0', paddingLeft: 8 }}>
                <span style={{ color: '#2563eb', marginTop: 2 }}>•</span>
                <span>{line.slice(2)}</span>
              </div>
            );
          }
          if (line.match(/^\d+\. /)) {
            return (
              <div key={i} style={{ display: 'flex', gap: 8, margin: '4px 0', paddingLeft: 8 }}>
                <span style={{ color: '#60a5fa', minWidth: 20 }}>{line.match(/^\d+/)?.[0]}.</span>
                <span>{line.replace(/^\d+\. /, '')}</span>
              </div>
            );
          }
          if (line === '') {
            return <div key={i} style={{ height: 8 }} />;
          }
          // Bold text
          const parts = line.split(/(\*\*[^*]+\*\*)/g);
          return (
            <p key={i} style={{ margin: '6px 0' }}>
              {parts.map((part, j) =>
                part.startsWith('**') && part.endsWith('**')
                  ? <strong key={j} style={{ color: '#e2e8f0' }}>{part.slice(2, -2)}</strong>
                  : part
              )}
            </p>
          );
        })}
      </div>

      {/* Code blocks — extracted separately for visual treatment */}
      {article.content.includes('```') && (
        <div
          style={{
            background: '#060612', border: '1px solid #1e2044',
            borderRadius: 12, padding: 16, marginTop: 16,
            fontSize: '0.8rem', color: '#4ade80', fontFamily: 'monospace',
            overflow: 'auto',
          }}
        >
          <p style={{ color: '#475569', fontSize: '0.7rem', margin: '0 0 8px' }}>
            💡 Code examples available — full code blocks rendered with syntax highlighting in production.
          </p>
          {article.content
            .split('```')
            .filter((_, i) => i % 2 === 1)
            .slice(0, 2)
            .map((block, i) => (
              <pre key={i} style={{ margin: '0 0 12px', overflow: 'auto', whiteSpace: 'pre-wrap' }}>
                {block.replace(/^(typescript|solidity|bash)\n/, '')}
              </pre>
            ))}
        </div>
      )}
    </div>
  );
}
