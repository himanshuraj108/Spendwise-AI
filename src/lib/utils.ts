import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number): string {
  if (amount === 0) return '$0';
  if (amount < 1000) return `$${Math.round(amount)}`;
  return `$${(amount / 1000).toFixed(1)}k`;
}

export function formatCurrencyFull(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function generatePublicId(): string {
  const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
  return Array.from({ length: 10 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
}

export function getBaseUrl(): string {
  if (typeof window !== 'undefined') return window.location.origin;
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return process.env.NEXT_PUBLIC_BASE_URL ?? 'http://localhost:3000';
}

export function getSavingsTierColor(tier: string): string {
  switch (tier) {
    case 'high': return 'text-emerald-400';
    case 'medium': return 'text-yellow-400';
    case 'low': return 'text-blue-400';
    default: return 'text-slate-400';
  }
}

export function getSavingsTierBg(tier: string): string {
  switch (tier) {
    case 'high': return 'from-emerald-500/20 to-green-500/10 border-emerald-500/30';
    case 'medium': return 'from-yellow-500/20 to-amber-500/10 border-yellow-500/30';
    case 'low': return 'from-blue-500/20 to-indigo-500/10 border-blue-500/30';
    default: return 'from-slate-500/20 to-slate-600/10 border-slate-500/30';
  }
}
