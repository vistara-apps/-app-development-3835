import React, { useState } from 'react';
import { Share2, ExternalLink, Copy, CheckCircle } from 'lucide-react';

export function SocialShareFrame({ entry }) {
  const [copied, setCopied] = useState(false);

  const shareUrl = `https://moodcanvas.app/entry/${entry?.entryId}`;
  
  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Failed to copy:', error);
    }
  };

  const handleShareToFarcaster = () => {
    const text = `Just journaled my ${entry?.moodInput.label.toLowerCase()} mood and created an AI-generated NFT on @MoodCanvas! 🎨`;
    const farcasterUrl = `https://warpcast.com/~/compose?text=${encodeURIComponent(text)}&embeds[]=${encodeURIComponent(shareUrl)}`;
    window.open(farcasterUrl, '_blank');
  };

  if (!entry) return null;

  return (
    <div className="space-y-md">
      <div className="flex flex-col sm:flex-row gap-md">
        <button
          onClick={handleShareToFarcaster}
          className="btn-secondary flex items-center justify-center space-x-xs flex-1"
        >
          <Share2 size={16} />
          <span>Share to Farcaster</span>
        </button>

        <button
          onClick={handleCopyLink}
          className="btn-secondary flex items-center justify-center space-x-xs flex-1"
        >
          {copied ? (
            <>
              <CheckCircle size={16} className="text-green-600" />
              <span className="text-green-600">Copied!</span>
            </>
          ) : (
            <>
              <Copy size={16} />
              <span>Copy Link</span>
            </>
          )}
        </button>
      </div>

      <div className="card bg-accent/5 border border-accent/20">
        <h4 className="text-sm font-semibold text-text mb-md">Frame Preview</h4>
        <div className="bg-surface border border-subtle rounded-md p-md space-y-md">
          <div className="flex items-center space-x-md">
            <span className="text-xl">{entry.moodInput.emoji}</span>
            <div>
              <p className="text-sm font-medium text-text">
                {entry.moodInput.label} Mood Journal
              </p>
              <p className="text-xs text-subtle">MoodCanvas NFT</p>
            </div>
          </div>
          
          <div className="bg-bg border border-dashed border-subtle rounded p-md min-h-[80px] flex items-center justify-center">
            <p className="text-xs text-subtle text-center">
              Doodle preview in Frame
            </p>
          </div>

          <div className="flex space-x-xs">
            <button className="text-xs bg-primary text-white px-md py-xs rounded-sm">
              View NFT
            </button>
            <button className="text-xs bg-surface border border-subtle px-md py-xs rounded-sm">
              Like
            </button>
            <button className="text-xs bg-surface border border-subtle px-md py-xs rounded-sm">
              Mint Similar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}