import React, { useState, useEffect } from 'react';
import { Moon, Sun } from 'lucide-react';
import SleepCalculator from './SleepCalculator';
import JetLagPlanner from './JetLagPlanner';
import ChronotypeQuiz from './ChronotypeQuiz';
import ShiftWorkPlanner from './ShiftWorkPlanner';

export default function App() {
  const [isDark, setIsDark] = useState(true);
  const [activeTab, setActiveTab] = useState('sleep'); 

  useEffect(() => {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
      setIsDark(false);
    }
  }, []);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  return (
    <div className="min-h-screen bg-[hsl(var(--background))] p-4 md:p-8 flex items-center justify-center">
      <div className="w-full max-w-md mx-auto space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Moon className="w-6 h-6 text-indigo-500" />
            <h1 className="text-xl font-bold tracking-tight">CircadianFlow</h1>
          </div>
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-[hsl(var(--muted))] transition-colors"
            aria-label="Toggle theme"
          >
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="grid grid-cols-4 p-1 bg-[hsl(var(--muted))] rounded-xl gap-1">
          <button
            onClick={() => setActiveTab('sleep')}
            className={`py-2 text-xs font-semibold rounded-lg transition-all ${
              activeTab === 'sleep' ? 'bg-[hsl(var(--card))] shadow-sm' : 'text-[hsl(var(--muted-foreground))]'
            }`}
          >
            Bedtime
          </button>
          <button
            onClick={() => setActiveTab('jetlag')}
            className={`py-2 text-xs font-semibold rounded-lg transition-all ${
              activeTab === 'jetlag' ? 'bg-[hsl(var(--card))] shadow-sm text-sky-500' : 'text-[hsl(var(--muted-foreground))]'
            }`}
          >
            Jet Lag
          </button>
          <button
            onClick={() => setActiveTab('shift')}
            className={`py-2 text-xs font-semibold rounded-lg transition-all ${
              activeTab === 'shift' ? 'bg-[hsl(var(--card))] shadow-sm text-indigo-500' : 'text-[hsl(var(--muted-foreground))]'
            }`}
          >
            Shift Work
          </button>
          <button
            onClick={() => setActiveTab('quiz')}
            className={`py-2 text-xs font-semibold rounded-lg transition-all ${
              activeTab === 'quiz' ? 'bg-[hsl(var(--card))] shadow-sm text-amber-500' : 'text-[hsl(var(--muted-foreground))]'
            }`}
          >
            Chronotype
          </button>
        </div>

        {/* Tab Content Rendering */}
        <div className="min-h-[500px]">
          {activeTab === 'sleep' && <SleepCalculator />}
          {activeTab === 'jetlag' && <JetLagPlanner />}
          {activeTab === 'shift' && <ShiftWorkPlanner />}
          {activeTab === 'quiz' && <ChronotypeQuiz />}
        </div>

      </div>
    </div>
  );
}
