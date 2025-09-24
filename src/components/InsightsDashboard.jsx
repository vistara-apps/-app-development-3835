import React from 'react';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, Calendar, Smile } from 'lucide-react';

export function InsightsDashboard({ entries }) {
  // Process mood data for insights
  const moodCounts = entries.reduce((acc, entry) => {
    const mood = entry.moodInput.label;
    acc[mood] = (acc[mood] || 0) + 1;
    return acc;
  }, {});

  const moodData = Object.entries(moodCounts).map(([mood, count]) => ({
    mood,
    count,
    emoji: entries.find(e => e.moodInput.label === mood)?.moodInput.emoji || '😊'
  }));

  const totalEntries = entries.length;
  const mostFrequentMood = moodData.reduce((max, current) => 
    current.count > (max.count || 0) ? current : max, {});

  const colors = [
    '#8B5CF6', '#06B6D4', '#10B981', '#F59E0B', 
    '#EF4444', '#EC4899', '#6366F1', '#84CC16'
  ];

  if (totalEntries === 0) {
    return (
      <div className="space-y-xl animate-fade-in">
        <div className="text-center space-y-md">
          <h2 className="text-xl font-semibold text-text">Mood Insights</h2>
          <p className="text-base text-subtle">Track your emotional journey over time</p>
        </div>

        <div className="card text-center space-y-md">
          <Smile size={48} className="text-subtle mx-auto" />
          <div>
            <h3 className="text-lg font-semibold text-text">No Entries Yet</h3>
            <p className="text-sm text-subtle">
              Start journaling to see your mood patterns and insights
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-xl animate-fade-in">
      <div className="text-center space-y-md">
        <h2 className="text-xl font-semibold text-text">Mood Insights</h2>
        <p className="text-base text-subtle">Your emotional journey visualized</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-lg">
        <div className="card text-center">
          <Calendar size={24} className="text-primary mx-auto mb-md" />
          <p className="text-2xl font-bold text-text">{totalEntries}</p>
          <p className="text-sm text-subtle">Total Entries</p>
        </div>

        <div className="card text-center">
          <TrendingUp size={24} className="text-accent mx-auto mb-md" />
          <p className="text-2xl font-bold text-text">{moodData.length}</p>
          <p className="text-sm text-subtle">Unique Moods</p>
        </div>

        <div className="card text-center">
          <span className="text-2xl mx-auto mb-md block">{mostFrequentMood.emoji}</span>
          <p className="text-lg font-semibold text-text">{mostFrequentMood.mood}</p>
          <p className="text-sm text-subtle">Most Frequent</p>
        </div>
      </div>

      {/* Mood Distribution Chart */}
      <div className="card">
        <h3 className="text-lg font-semibold text-text mb-lg">Mood Distribution</h3>
        
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={moodData}>
              <XAxis 
                dataKey="mood" 
                tick={{ fontSize: 12 }}
                angle={-45}
                textAnchor="end"
                height={60}
              />
              <YAxis tick={{ fontSize: 12 }} />
              <Bar 
                dataKey="count" 
                fill="#8B5CF6"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Mood Breakdown */}
      <div className="card">
        <h3 className="text-lg font-semibold text-text mb-lg">Mood Breakdown</h3>
        
        <div className="space-y-md">
          {moodData.map((mood, index) => {
            const percentage = ((mood.count / totalEntries) * 100).toFixed(1);
            
            return (
              <div key={mood.mood} className="flex items-center space-x-md">
                <span className="text-xl">{mood.emoji}</span>
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-xs">
                    <span className="text-sm font-medium text-text">{mood.mood}</span>
                    <span className="text-sm text-subtle">{percentage}%</span>
                  </div>
                  <div className="w-full bg-subtle rounded-pill h-2">
                    <div 
                      className="h-2 rounded-pill transition-all duration-300"
                      style={{ 
                        width: `${percentage}%`, 
                        backgroundColor: colors[index % colors.length] 
                      }}
                    />
                  </div>
                </div>
                <span className="text-sm font-medium text-text w-8 text-right">
                  {mood.count}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Insights Summary */}
      <div className="card bg-accent/5 border border-accent/20">
        <h3 className="text-lg font-semibold text-text mb-md">Personal Insights</h3>
        <div className="space-y-md text-sm text-text">
          <p>
            • You've been most frequently feeling <strong>{mostFrequentMood.mood?.toLowerCase()}</strong>, 
            appearing in {((mostFrequentMood.count / totalEntries) * 100).toFixed(1)}% of your entries.
          </p>
          <p>
            • You've explored <strong>{moodData.length} different moods</strong> in your journaling journey.
          </p>
          <p>
            • Keep tracking your emotions to discover deeper patterns and insights about your mental wellbeing.
          </p>
        </div>
      </div>
    </div>
  );
}