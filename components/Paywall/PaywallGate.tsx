'use client';

import { useState, useEffect } from 'react';
import { useAccount, useSendTransaction, useWaitForTransactionReceipt } from 'wagmi';
import { parseEther } from 'viem';
import { useConnectModal } from '@rainbow-me/rainbowkit';
import { isUnlocked, recordUnlock } from '@/lib/unlockStorage';
import { CREATOR_ADDRESS, type Article } from '@/data/articles';
import ArticleContent from './ArticleContent';

interface Props {
  article: Article;
}

type Stage =
  | 'locked'          // not unlocked, not paying
  | 'paying'          // tx submitted, waiting for confirm
  | 'confirming'      // onchain confirmation in progress
  | 'unlocked';       // payment confirmed, show content

export default function PaywallGate({ article }: Props) {
  const { address, isConnected, chain } = useAccount();
  const { openConnectModal } = useConnectModal();

  const [stage, setStage] = useState<Stage>('locked');
  const [error,  setError]  = useState('');

  // Check localStorage on mount / when wallet changes
  useEffect(() => {
    if (address && isUnlocked(article.id, address)) {
      setStage('unlocked');
    } else {
      setStage('locked');
    }
  }, [address, article.id]);

  // wagmi: send ETH payment
  const {
    sendTransaction,
    data: txHash,
    isPending: isSending,
    isError: isSendError,
    error: sendError,
  } = useSendTransaction();

  // wagmi: wait for tx to be mined
  const {
    isLoading: isConfirming,
    isSuccess: isConfirmed,
  } = useWaitForTransactionReceipt({ hash: txHash });

  // When tx confirmed → unlock
  useEffect(() => {
    if (isConfirmed && txHash && address) {
      recordUnlock(article.id, address, txHash);
      setStage('unlocked');
    }
  }, [isConfirmed, txHash, address, article.id]);

  // Update stage while confirming
  useEffect(() => {
    if (isSending || isConfirming) setStage('paying');
  }, [isSending, isConfirming]);

  // Handle send errors
  useEffect(() => {
    if (isSendError && sendError) {
      setError(sendError.message.includes('User rejected')
        ? 'Transaction cancelled.'
        : 'Payment failed. Please try again.');
      setStage('locked');
    }
  }, [isSendError, sendError]);

  const handlePay = () => {
    setError('');
    if (!isConnected) { openConnectModal?.(); return; }
    sendTransaction({
      to:    CREATOR_ADDRESS,
      value: parseEther(article.priceEth),
    });
  };

  // ── UNLOCKED ──────────────────────────────��─────────────────────
  if (stage === 'unlocked') {
    return <ArticleContent article={article} txHash={txHash} />;
  }

  // ── PAYWALL ─────────────────────────────────────────────────────
  return (
    <div>
      {/* Preview text */}
      <div
        style={{
          color: '#94a3b8', lineHeight: 1.8, fontSize: '1rem',
          marginBottom: 24, position: 'relative',
        }}
      >
        <p style={{ margin: 0 }}>{article.preview}</p>

        {/* Gradient fade */}
        <div
          style={{
            position: 'absolute', bottom: 0, left: 0, right: 0, height: 80,
            background: 'linear-gradient(to bottom, transparent, #07071a)',
          }}
        />
      </div>

      {/* Paywall card */}
      <div
        style={{
          background: '#0a0a22',
          border: '1px solid #1e2060',
          borderRadius: 20,
          padding: '28px 24px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 20,
          textAlign: 'center',
          boxShadow: '0 8px 40px rgba(0,0,60,0.5)',
        }}
      >
        {/* Lock icon */}
        <div
          style={{
            width: 56, height: 56, borderRadius: '50%',
            background: '#111130', border: '2px solid #1e2060',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1.6rem',
          }}
        >
          🔒
        </div>

        <div>
          <p style={{ color: '#e2e8f0', fontWeight: 800, fontSize: '1.1rem', margin: '0 0 6px' }}>
            Unlock Full Article
          </p>
          <p style={{ color: '#64748b', fontSize: '0.85rem', margin: 0, lineHeight: 1.5 }}>
            Pay once, read forever. No subscription, no account — just a wallet.
          </p>
        </div>

        {/* x402 protocol badge */}
        <div
          style={{
            display: 'flex', alignItems: 'center', gap: 8,
            background: '#0d1a3a', border: '1px solid #1e3a6e',
            borderRadius: 12, padding: '8px 16px',
          }}
        >
          <span style={{ fontSize: '1rem' }}>⚡</span>
          <div style={{ textAlign: 'left' }}>
            <p style={{ color: '#60a5fa', fontWeight: 700, fontSize: '0.78rem', margin: 0 }}>x402 Protocol</p>
            <p style={{ color: '#334155', fontSize: '0.7rem', margin: 0 }}>HTTP 402 Micropayment on Base</p>
          </div>
        </div>

        {/* Price */}
        <div
          style={{
            display: 'flex', alignItems: 'center', gap: 6,
            background: '#0f0f28', border: '1px solid #1e2044',
            borderRadius: 14, padding: '12px 20px',
          }}
        >
          <span style={{ fontSize: '1.2rem' }}>💎</span>
          <span style={{ color: '#fbbf24', fontWeight: 900, fontSize: '1.4rem', fontFamily: 'monospace' }}>
            {article.priceLabel}
          </span>
          <span style={{ color: '#475569', fontSize: '0.8rem', marginLeft: 4 }}>on Base Sepolia</span>
        </div>

        {/* Network check */}
        {isConnected && chain && chain.id !== 84532 && (
          <div
            style={{
              background: '#1a0a00', border: '1px solid #7c2d12',
              borderRadius: 12, padding: '10px 16px',
              color: '#fb923c', fontSize: '0.8rem', fontWeight: 600,
            }}
          >
            ⚠️ Switch to Base Sepolia to pay
          </div>
        )}

        {/* Error */}
        {error && (
          <p style={{ color: '#f87171', fontSize: '0.8rem', margin: 0 }}>{error}</p>
        )}

        {/* CTA button */}
        {stage === 'paying' ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
            <div
              style={{
                width: 36, height: 36, borderRadius: '50%',
                border: '3px solid #1e2044', borderTopColor: '#3b82f6',
                animation: 'spin 0.9s linear infinite',
              }}
            />
            <p style={{ color: '#60a5fa', fontWeight: 600, fontSize: '0.85rem', margin: 0 }}>
              {isSending ? 'Confirm in wallet...' : 'Confirming on Base...'}
            </p>
            {txHash && (
              <a
                href={`https://sepolia.basescan.org/tx/${txHash}`}
                target="_blank"
                rel="noreferrer"
                style={{ color: '#475569', fontSize: '0.72rem', textDecoration: 'underline' }}
              >
                View on Basescan →
              </a>
            )}
          </div>
        ) : (
          <button
            onClick={handlePay}
            style={{
              width: '100%', padding: '14px',
              background: isConnected ? '#2563eb' : '#1e2044',
              border: 'none', borderRadius: 14,
              color: '#fff', fontWeight: 800, fontSize: '1rem', cursor: 'pointer',
              transition: 'background 0.15s',
              boxShadow: isConnected ? '0 4px 16px rgba(37,99,235,0.4)' : 'none',
            }}
          >
            {isConnected
              ? `🔓 Unlock for ${article.priceLabel}`
              : '🔗 Connect Wallet to Unlock'}
          </button>
        )}

        {/* Fine print */}
        <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', justifyContent: 'center' }}>
          {['One-time payment', 'No account needed', 'Instant access'].map(f => (
            <span key={f} style={{ color: '#334155', fontSize: '0.7rem', display: 'flex', alignItems: 'center', gap: 4 }}>
              <span style={{ color: '#166534' }}>✓</span> {f}
            </span>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}
