import React from 'react';
import { Calendar, User } from 'lucide-react';
import { format } from 'date-fns';

export function AIDoodleDisplay({ entry }) {
  if (!entry) return null;

  return (
    <div className="card space-y-lg animate-slide-up">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-md">
          <span className="text-2xl">{entry.moodInput.emoji}</span>
          <div>
            <h3 className="text-lg font-semibold text-text">{entry.moodInput.label}</h3>
            <div className="flex items-center space-x-xs text-sm text-subtle">
              <Calendar size={14} />
              <span>{format(new Date(entry.timestamp), 'MMM d, yyyy')}</span>
            </div>
          </div>
        </div>
        
        {entry.isMinted && (
          <div className="bg-accent/20 text-accent text-xs font-semibold px-md py-xs rounded-pill">
            Minted NFT
          </div>
        )}
      </div>

      {/* Generated Doodle */}
      <div className="space-y-md">
        <h4 className="text-base font-semibold text-text">Generated Doodle</h4>
        <div className="bg-surface border-2 border-dashed border-subtle rounded-lg p-xl flex items-center justify-center min-h-[200px]">
          {entry.generatedDoodleUrl ? (
            <img 
              src={entry.generatedDoodleUrl} 
              alt="AI Generated Doodle"
              className="max-w-full max-h-full object-contain rounded-md"
            />
          ) : (
            <div className="text-center space-y-md">
              <div className="w-16 h-16 bg-subtle rounded-full mx-auto flex items-center justify-center">
                <span className="text-2xl">{entry.moodInput.emoji}</span>
              </div>
              <div className="space-y-xs">
                <p className="text-sm font-medium text-text">AI Doodle Preview</p>
                <p className="text-xs text-subtle">
                  Your mood-inspired artwork will appear here
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Generated Text */}
      <div className="space-y-md">
        <h4 className="text-base font-semibold text-text">Journal Entry</h4>
        <div className="bg-bg border border-subtle rounded-md p-md">
          <p className="text-base leading-7 text-text whitespace-pre-wrap">
            {entry.generatedText || 'Your AI-generated journal entry will appear here...'}
          </p>
        </div>
      </div>

      {/* Metadata */}
      {(entry.nftContractAddress || entry.tokenId) && (
        <div className="bg-primary/5 border border-primary/20 rounded-md p-md space-y-xs">
          <h5 className="text-sm font-semibold text-text">NFT Details</h5>
          {entry.nftContractAddress && (
            <p className="text-xs text-subtle">
              <span className="font-medium">Contract:</span> {entry.nftContractAddress.slice(0, 8)}...{entry.nftContractAddress.slice(-6)}
            </p>
          )}
          {entry.tokenId && (
            <p className="text-xs text-subtle">
              <span className="font-medium">Token ID:</span> {entry.tokenId}
            </p>
          )}
        </div>
      )}
    </div>
  );
}