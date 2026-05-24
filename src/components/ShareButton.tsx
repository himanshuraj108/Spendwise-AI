'use client';

import { useState } from 'react';
import { Share2, Check, Copy } from 'lucide-react';
import { getBaseUrl } from '@/lib/utils';

interface Props {
  publicId: string;
}

export default function ShareButton({ publicId }: Props) {
  const [copied, setCopied] = useState(false);
  const [open, setOpen] = useState(false);

  const shareUrl = `${getBaseUrl()}/results/${publicId}`;

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: select text
    }
  };

  const tweetText = encodeURIComponent(
    `Just ran my AI spend audit with SpendWise AI — if you're using Cursor, Claude, or Copilot, you might be surprised what you're overpaying. Free tool:`
  );

  return (
    <div className="relative">
      <button
        id="share-btn"
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 bg-white/5 hover:bg-white/8 border border-white/10 hover:border-white/15 text-gray-300 hover:text-white text-sm px-4 py-2 rounded-lg transition-all"
      >
        <Share2 className="w-4 h-4" />
        Share
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-full mt-2 z-20 w-72 glass-card p-4 animate-scaleIn">
            <p className="text-xs text-gray-500 mb-3 font-medium uppercase tracking-wider">Share this audit</p>

            <div className="flex items-center gap-2 mb-3">
              <div className="flex-1 bg-white/3 border border-white/8 rounded-lg px-3 py-2">
                <p className="text-xs text-gray-400 truncate">{shareUrl}</p>
              </div>
              <button
                id="copy-link-btn"
                onClick={copyLink}
                className="shrink-0 flex items-center gap-1.5 bg-violet-600 hover:bg-violet-500 text-white text-xs px-3 py-2 rounded-lg transition-all"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>

            <a
              href={`https://twitter.com/intent/tweet?text=${tweetText}&url=${encodeURIComponent(shareUrl)}`}
              target="_blank"
              rel="noopener noreferrer"
              id="tweet-btn"
              className="flex items-center gap-2 w-full bg-[#1da1f2]/10 hover:bg-[#1da1f2]/20 border border-[#1da1f2]/20 text-[#1da1f2] text-sm px-4 py-2.5 rounded-lg transition-all"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
              Share on X / Twitter
            </a>
          </div>
        </>
      )}
    </div>
  );
}
