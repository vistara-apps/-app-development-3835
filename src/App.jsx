import React, { useState } from 'react';
import { AppShell } from './components/AppShell';
import { MoodInputPicker } from './components/MoodInputPicker';
import { AIDoodleDisplay } from './components/AIDoodleDisplay';
import { NFTMintButton } from './components/NFTMintButton';
import { SocialShareFrame } from './components/SocialShareFrame';
import { InsightsDashboard } from './components/InsightsDashboard';
import { JournalGallery } from './components/JournalGallery';
import { useJournalStore } from './hooks/useJournalStore';
import { useAIGeneration } from './hooks/useAIGeneration';

function App() {
  const [activeTab, setActiveTab] = useState('create');
  const [selectedMood, setSelectedMood] = useState(null);
  const [currentEntry, setCurrentEntry] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const { journalEntries, addEntry, updateEntry } = useJournalStore();
  const { generateEntry } = useAIGeneration();

  const handleMoodSelect = (mood) => {
    setSelectedMood(mood);
  };

  const handleGenerateEntry = async () => {
    if (!selectedMood) return;
    
    setIsGenerating(true);
    try {
      const entry = await generateEntry(selectedMood);
      setCurrentEntry(entry);
      addEntry(entry);
    } catch (error) {
      console.error('Failed to generate entry:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleMintSuccess = (entryId, nftData) => {
    updateEntry(entryId, { 
      nftContractAddress: nftData.contractAddress,
      tokenId: nftData.tokenId,
      isMinted: true 
    });
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'create':
        return (
          <div className="space-y-xl animate-fade-in">
            <div className="text-center space-y-md">
              <h1 className="text-3xl font-bold text-text">
                Let's your mood journal.
              </h1>
              <p className="text-base text-subtle">
                Daily entry
              </p>
            </div>

            <MoodInputPicker 
              selectedMood={selectedMood}
              onMoodSelect={handleMoodSelect}
            />

            {selectedMood && (
              <div className="space-y-lg">
                <button
                  onClick={handleGenerateEntry}
                  disabled={isGenerating}
                  className="btn-primary w-full"
                >
                  {isGenerating ? 'Generating Entry...' : 'Generate Entry'}
                </button>
              </div>
            )}

            {currentEntry && (
              <div className="space-y-lg animate-slide-up">
                <AIDoodleDisplay entry={currentEntry} />
                
                <div className="flex flex-col sm:flex-row gap-md">
                  <NFTMintButton 
                    entry={currentEntry}
                    onMintSuccess={(nftData) => handleMintSuccess(currentEntry.entryId, nftData)}
                  />
                  <SocialShareFrame entry={currentEntry} />
                </div>
              </div>
            )}
          </div>
        );

      case 'gallery':
        return <JournalGallery entries={journalEntries} />;

      case 'insights':
        return <InsightsDashboard entries={journalEntries} />;

      default:
        return null;
    }
  };

  return (
    <AppShell activeTab={activeTab} onTabChange={setActiveTab}>
      {renderContent()}
    </AppShell>
  );
}

export default App;