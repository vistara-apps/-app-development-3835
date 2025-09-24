import React from 'react';

const moods = [
  { emoji: '😊', label: 'Happy', color: 'bg-yellow-100 border-yellow-300' },
  { emoji: '😢', label: 'Sad', color: 'bg-blue-100 border-blue-300' },
  { emoji: '😡', label: 'Angry', color: 'bg-red-100 border-red-300' },
  { emoji: '😰', label: 'Anxious', color: 'bg-purple-100 border-purple-300' },
  { emoji: '😴', label: 'Tired', color: 'bg-gray-100 border-gray-300' },
  { emoji: '🤔', label: 'Thoughtful', color: 'bg-green-100 border-green-300' },
  { emoji: '😌', label: 'Peaceful', color: 'bg-teal-100 border-teal-300' },
  { emoji: '🥳', label: 'Excited', color: 'bg-pink-100 border-pink-300' },
  { emoji: '😓', label: 'Stressed', color: 'bg-orange-100 border-orange-300' },
  { emoji: '🙂', label: 'Content', color: 'bg-indigo-100 border-indigo-300' },
  { emoji: '😕', label: 'Confused', color: 'bg-amber-100 border-amber-300' },
  { emoji: '🤗', label: 'Grateful', color: 'bg-emerald-100 border-emerald-300' },
];

export function MoodInputPicker({ selectedMood, onMoodSelect }) {
  return (
    <div className="card">
      <h3 className="text-lg font-semibold text-text mb-md">How are you feeling today?</h3>
      
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-md">
        {moods.map((mood) => (
          <button
            key={mood.label}
            onClick={() => onMoodSelect(mood)}
            className={`
              flex flex-col items-center space-y-xs p-md rounded-md border-2 transition-all duration-150
              ${selectedMood?.label === mood.label 
                ? `${mood.color} border-opacity-100 shadow-md transform scale-105` 
                : 'bg-surface border-subtle hover:border-primary/30 hover:bg-subtle/30'
              }
            `}
          >
            <span className="text-2xl">{mood.emoji}</span>
            <span className="text-sm font-medium text-text">{mood.label}</span>
          </button>
        ))}
      </div>

      {selectedMood && (
        <div className="mt-lg p-md bg-accent/10 border border-accent/20 rounded-md animate-fade-in">
          <p className="text-sm text-text">
            <span className="font-semibold">Selected mood:</span> {selectedMood.emoji} {selectedMood.label}
          </p>
        </div>
      )}
    </div>
  );
}