'use client';

import React, { useState } from 'react';
import { Copy, Check, Download, Twitter, Loader2 } from '@/components/Icons';
import { ProfileCardData } from '@/lib/types';

interface ShareButtonsProps {
  cardData: ProfileCardData;
  cardElementId?: string;
  className?: string;
}

export function ShareButtons({
  cardData,
  cardElementId = 'cricket-card',
  className = '',
}: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  const { user, stats } = cardData;

  const currentUrl = typeof window !== 'undefined' ? window.location.href : `https://gitcric.com/${user.login}`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(currentUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (err) {
      console.error('Failed to copy URL:', err);
    }
  };

  const handleTwitterShare = () => {
    const text = encodeURIComponent(
      `🏏 My official GitCric Player Card is live! Rated ${stats.ovr}/99 [${cardData.position} · ${cardData.tier.toUpperCase()}] — ${cardData.archetype.name}.\n\nScout your GitHub card → `
    );
    const url = encodeURIComponent(currentUrl);
    window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, '_blank', 'noopener,noreferrer');
  };

  const handleDownloadCard = async () => {
    const node = document.getElementById(cardElementId);
    if (!node) {
      console.error('Card DOM node not found for download');
      return;
    }

    try {
      setIsDownloading(true);
      // Let hover transforms settle
      await new Promise((r) => setTimeout(r, 120));

      // Dynamically import html-to-image on client side
      const { toPng } = await import('html-to-image');

      const dataUrl = await toPng(node, {
        cacheBust: true,
        pixelRatio: 2,
        quality: 0.95,
      });

      const link = document.createElement('a');
      link.download = `gitcric-${user.login}-${stats.ovr}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('Failed to download card as PNG:', err);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className={`flex flex-wrap items-center justify-center gap-3 ${className}`}>
      {/* Copy Link Button */}
      <button
        onClick={handleCopyLink}
        className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#161b22] hover:bg-[#21262d] border border-white/10 hover:border-white/20 transition-all font-mono-code text-xs text-[#e6edf3] cursor-pointer shadow-md active:scale-95"
      >
        {copied ? (
          <>
            <Check className="w-4 h-4 text-[#39d353]" />
            <span className="text-[#39d353] font-bold">Link Copied!</span>
          </>
        ) : (
          <>
            <Copy className="w-4 h-4 text-[#9198a1]" />
            <span>Copy Link</span>
          </>
        )}
      </button>

      {/* Share to X / Twitter */}
      <button
        onClick={handleTwitterShare}
        className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0f141c] hover:bg-[#1a2332] border border-white/10 hover:border-[#1da1f2]/40 transition-all font-mono-code text-xs text-[#e6edf3] cursor-pointer shadow-md active:scale-95 group"
      >
        <Twitter className="w-4 h-4 text-[#1da1f2] group-hover:scale-110 transition-transform" />
        <span>Share to X</span>
      </button>

      {/* Download Card as PNG */}
      <button
        onClick={handleDownloadCard}
        disabled={isDownloading}
        className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#39d353] to-[#26a641] hover:from-[#4ae168] hover:to-[#2ec04e] transition-all font-display text-base tracking-wider text-black font-bold cursor-pointer shadow-[0_0_20px_rgba(57,211,83,0.3)] active:scale-95 disabled:opacity-75 disabled:cursor-wait"
      >
        {isDownloading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin text-black" />
            <span>RENDERING CARD...</span>
          </>
        ) : (
          <>
            <Download className="w-4 h-4 text-black stroke-[2.5]" />
            <span>DOWNLOAD CARD (PNG)</span>
          </>
        )}
      </button>
    </div>
  );
}
