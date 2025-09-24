import React, { useState } from 'react';
import { Calendar, Star, Filter } from 'lucide-react';
import { format } from 'date-fns';

export function JournalGallery({ entries }) {
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('recent');

  const filteredEntries = entries.filter(entry => {
    if (filter === 'all') return true;
    if (filter === 'minted') return entry.isMinted;
    if (filter === 'unminted') return !entry.isMinted;
    return entry.moodInput.label.toLowerCase() === filter.toLowerCase();
  });

  const sortedEntries = [...filteredEntries].sort((a, b) => {
    if (sortBy === 'recent') return new Date(b.timestamp) - new Date(a.timestamp);
    if (sortBy === 'oldest') return new Date(a.timestamp) - new Date(b.timestamp);
    if (sortBy === 'mood') return a.moodInput.label.localeCompare(b.moodInput.label);
    return 0;
  });

  const uniqueMoods = [...new Set(entries.map(e => e.moodInput.label))];

  if (entries.length === 0) {
    return (
      <div className="space-y-xl animate-fade-in">
        <div className="text-center space-y-md">
          <h2 className="text-xl font-semibold text-text">Your Journal Gallery</h2>
          <p className="text-base text-subtle">All your mood entries in one place</p>
        </div>

        <div className="card text-center space-y-md">
          <Star size={48} className="text-subtle mx-auto" />
          <div>
            <h3 className="text-lg font-semibold text-text">No Entries Yet</h3>
            <p className="text-sm text-subtle">
              Create your first mood journal entry to see it here
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-xl animate-fade-in">
      <div className="text-center space-y-md">
        <h2 className="text-xl font-semibold text-text">Your Journal Gallery</h2>
        <p className="text-base text-subtle">
          {entries.length} {entries.length === 1 ? 'entry' : 'entries'} • {entries.filter(e => e.isMinted).length} minted as NFTs
        </p>
      </div>

      {/* Filters and Sort */}
      <div className="card space-y-md">
        <div className="flex items-center space-x-md">
          <Filter size={16} className="text-subtle" />
          <span className="text-sm font-medium text-text">Filter & Sort</span>
        </div>

        <div className="flex flex-wrap gap-xs">
          <button
            onClick={() => setFilter('all')}
            className={`px-md py-xs rounded-pill text-xs font-medium transition-all duration-150 ${
              filter === 'all' 
                ? 'bg-primary text-white' 
                : 'bg-surface border border-subtle text-text hover:bg-subtle/30'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilter('minted')}
            className={`px-md py-xs rounded-pill text-xs font-medium transition-all duration-150 ${
              filter === 'minted' 
                ? 'bg-primary text-white' 
                : 'bg-surface border border-subtle text-text hover:bg-subtle/30'
            }`}
          >
            Minted NFTs
          </button>
          <button
            onClick={() => setFilter('unminted')}
            className={`px-md py-xs rounded-pill text-xs font-medium transition-all duration-150 ${
              filter === 'unminted' 
                ? 'bg-primary text-white' 
                : 'bg-surface border border-subtle text-text hover:bg-subtle/30'
            }`}
          >
            Not Minted
          </button>
        </div>

        <div className="flex space-x-md">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="input-field text-sm"
          >
            <option value="recent">Most Recent</option>
            <option value="oldest">Oldest First</option>
            <option value="mood">By Mood</option>
          </select>
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-lg">
        {sortedEntries.map((entry) => (
          <div key={entry.entryId} className="card hover:shadow-modal transition-all duration-150 cursor-pointer">
            {/* Header */}
            <div className="flex items-center justify-between mb-md">
              <div className="flex items-center space-x-md">
                <span className="text-2xl">{entry.moodInput.emoji}</span>
                <div>
                  <h3 className="text-base font-semibold text-text">{entry.moodInput.label}</h3>
                  <div className="flex items-center space-x-xs text-xs text-subtle">
                    <Calendar size={12} />
                    <span>{format(new Date(entry.timestamp), 'MMM d')}</span>
                  </div>
                </div>
              </div>
              
              {entry.isMinted && (
                <div className="bg-accent/20 text-accent text-xs font-semibold px-xs py-xs rounded-sm">
                  NFT
                </div>
              )}
            </div>

            {/* Doodle Preview */}
            <div className="bg-bg border border-subtle rounded-md p-md mb-md min-h-[120px] flex items-center justify-center">
              {entry.generatedDoodleUrl ? (
                <img 
                  src={entry.generatedDoodleUrl} 
                  alt="Mood doodle"
                  className="max-w-full max-h-full object-contain rounded-sm"
                />
              ) : (
                <div className="text-center">
                  <span className="text-lg">{entry.moodInput.emoji}</span>
                  <p className="text-xs text-subtle mt-xs">Doodle</p>
                </div>
              )}
            </div>

            {/* Text Preview */}
            <div className="space-y-xs">
              <p className="text-sm text-text line-clamp-3">
                {entry.generatedText || 'Journal entry text...'}
              </p>
              
              {entry.nftContractAddress && (
                <div className="flex items-center space-x-xs mt-md pt-md border-t border-subtle">
                  <span className="text-xs text-subtle">Token ID:</span>
                  <span className="text-xs font-medium text-text">{entry.tokenId}</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {filteredEntries.length === 0 && (
        <div className="card text-center space-y-md">
          <p className="text-sm text-subtle">No entries found with the current filter.</p>
          <button
            onClick={() => setFilter('all')}
            className="btn-secondary text-sm"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
}