import { useState, useEffect } from 'react';

export function useJournalStore() {
  const [journalEntries, setJournalEntries] = useState([]);

  // Load entries from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('moodcanvas-entries');
    if (saved) {
      try {
        setJournalEntries(JSON.parse(saved));
      } catch (error) {
        console.error('Failed to load journal entries:', error);
      }
    }
  }, []);

  // Save entries to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('moodcanvas-entries', JSON.stringify(journalEntries));
  }, [journalEntries]);

  const addEntry = (entry) => {
    const newEntry = {
      ...entry,
      entryId: `entry_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date().toISOString(),
      isMinted: false,
      nftContractAddress: null,
      tokenId: null,
    };
    
    setJournalEntries(prev => [newEntry, ...prev]);
    return newEntry;
  };

  const updateEntry = (entryId, updates) => {
    setJournalEntries(prev => 
      prev.map(entry => 
        entry.entryId === entryId 
          ? { ...entry, ...updates }
          : entry
      )
    );
  };

  const deleteEntry = (entryId) => {
    setJournalEntries(prev => prev.filter(entry => entry.entryId !== entryId));
  };

  const getEntry = (entryId) => {
    return journalEntries.find(entry => entry.entryId === entryId);
  };

  return {
    journalEntries,
    addEntry,
    updateEntry,
    deleteEntry,
    getEntry,
  };
}