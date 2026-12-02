'use client';

import { useState } from 'react';
import { Share2, Check } from 'lucide-react';

interface ShareVenueButtonProps {
  venueName: string;
  slug: string;
}

export default function ShareVenueButton({ venueName, slug }: ShareVenueButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const shareUrl =
      typeof window !== 'undefined'
        ? `${window.location.origin}/app/venues/${slug}`
        : `https://oaumods.vercel.app/app/venues/${slug}`;

    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: `${venueName} — OAUMods Campus Guide`,
          text: `Directions, fresher tips & student reviews for ${venueName} at OAU:`,
          url: shareUrl,
        });
        return;
      } catch {
        // Fall through to clipboard copy if user cancels or share fails
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white hover:bg-slate-50 border border-slate-300 text-oau-navy text-xs font-bold transition-colors"
    >
      {copied ? (
        <>
          <Check className="w-3.5 h-3.5 text-emerald-600" />
          <span>Link Copied!</span>
        </>
      ) : (
        <>
          <Share2 className="w-3.5 h-3.5 text-campus-blue" />
          <span>Share Venue</span>
        </>
      )}
    </button>
  );
}
