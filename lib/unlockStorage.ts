'use client';

const KEY = 'chainpass_unlocked';

interface UnlockRecord {
  articleId: string;
  wallet: string;
  txHash: string;
  unlockedAt: number;
}

function load(): UnlockRecord[] {
  if (typeof window === 'undefined') return [];
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '[]');
  } catch {
    return [];
  }
}

function save(records: UnlockRecord[]) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(KEY, JSON.stringify(records));
}

export function isUnlocked(articleId: string, wallet: string): boolean {
  return load().some(r => r.articleId === articleId && r.wallet.toLowerCase() === wallet.toLowerCase());
}

export function recordUnlock(articleId: string, wallet: string, txHash: string): void {
  const records = load();
  if (!records.some(r => r.articleId === articleId && r.wallet.toLowerCase() === wallet.toLowerCase())) {
    records.push({ articleId, wallet, txHash, unlockedAt: Date.now() });
    save(records);
  }
}

export function getUnlockedArticles(wallet: string): string[] {
  return load()
    .filter(r => r.wallet.toLowerCase() === wallet.toLowerCase())
    .map(r => r.articleId);
}

export function getAllUnlocks(): UnlockRecord[] {
  return load();
}
