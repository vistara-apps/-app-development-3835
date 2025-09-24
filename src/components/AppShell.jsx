import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { BookOpen, Gallery, TrendingUp } from 'lucide-react';

export function AppShell({ children, activeTab, onTabChange }) {
  const tabs = [
    { id: 'create', label: 'Create', icon: BookOpen },
    { id: 'gallery', label: 'Gallery', icon: Gallery },
    { id: 'insights', label: 'Insights', icon: TrendingUp },
  ];

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="bg-surface shadow-card border-b border-subtle">
        <div className="max-w-lg mx-auto px-lg py-md flex justify-between items-center">
          <h1 className="text-xl font-semibold text-text">MoodCanvas</h1>
          <ConnectButton />
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-lg mx-auto px-lg py-xl">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-surface border-t border-subtle shadow-modal">
        <div className="max-w-lg mx-auto px-lg py-md">
          <div className="flex justify-around">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              
              return (
                <button
                  key={tab.id}
                  onClick={() => onTabChange(tab.id)}
                  className={`flex flex-col items-center space-y-xs px-md py-sm rounded-md transition-all duration-150 ${
                    isActive 
                      ? 'text-primary bg-primary/10' 
                      : 'text-subtle hover:text-text hover:bg-subtle/30'
                  }`}
                >
                  <Icon size={20} />
                  <span className="text-sm font-medium">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Bottom padding to account for fixed navigation */}
      <div className="h-20"></div>
    </div>
  );
}