
import React, { useState, useCallback, useMemo } from 'react';
import { AppView, GameState, LevelType, LevelResult } from './types';
import { LEVELS } from './constants';
import Navbar from './components/Navbar';
import GameHub from './components/GameHub';
import GameMenuView from './components/GameMenuView';
import LevelCard from './components/LevelCard';
import GameView from './components/GameView';
import CompletionScreen from './components/CompletionScreen';
import ThemeSelector from './components/ThemeSelector';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>('ESPAI');
  const [anagramGameState, setAnagramGameState] = useState<GameState>('HOME');
  const [currentLevelId, setCurrentLevelId] = useState<LevelType | null>(null);
  const [currentTheme, setCurrentTheme] = useState<string | null>(null);
  const [scores, setScores] = useState<Record<string, LevelResult>>({});

  const startLevelSelection = (levelId: LevelType) => {
    setCurrentLevelId(levelId);
    setAnagramGameState('THEME_SELECT');
  };

  const startThemeGame = (theme: string) => {
    setCurrentTheme(theme);
    setAnagramGameState('PLAYING');
  };

  const handleLevelComplete = useCallback((result: LevelResult) => {
    if (currentLevelId && currentTheme) {
      setScores(prev => ({ ...prev, [`${currentLevelId}-${currentTheme}`]: result }));
      setAnagramGameState('LEVEL_COMPLETED');
    }
  }, [currentLevelId, currentTheme]);

  const handleReturnHome = () => {
    setCurrentView('ESPAI');
    setAnagramGameState('HOME');
    setCurrentLevelId(null);
    setCurrentTheme(null);
  };

  const handleLevelFinished = () => {
    setAnagramGameState('HOME');
    setCurrentLevelId(null);
    setCurrentTheme(null);
  };

  const currentLevelData = currentLevelId ? LEVELS[currentLevelId] : null;

  const filteredAnagrams = useMemo(() => {
    if (!currentLevelData || !currentTheme) return [];
    return currentLevelData.anagrams.filter(a => a.category === currentTheme);
  }, [currentLevelData, currentTheme]);

  const renderAnagramGame = () => {
    switch (anagramGameState) {
      case 'HOME':
        return (
          <div className="animate-fade-in">
            <header className="text-center mb-16 mt-8">
              <div className="inline-block px-4 py-1.5 mb-4 bg-indigo-100 text-indigo-700 rounded-full text-[10px] font-black tracking-widest uppercase">
                🔤 JOC D'ANAGRAMES
              </div>
              <h1 className="text-5xl md:text-7xl font-black text-slate-800 mb-6 tracking-tighter">
                Tria la teva <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-emerald-500">Destinació</span>
              </h1>
              <p className="text-lg text-slate-400 max-w-xl mx-auto font-bold leading-relaxed uppercase tracking-wide text-[11px] md:text-xs">
                De la proximitat de Catalunya a la immensitat del Món
              </p>
            </header>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {Object.values(LEVELS).map((level) => (
                <LevelCard 
                  key={level.id} 
                  level={level} 
                  onClick={() => startLevelSelection(level.id)}
                  isCompleted={false}
                />
              ))}
            </div>
            <div className="text-center mt-16">
               <button 
                onClick={() => setCurrentView('ESPAI')}
                className="text-slate-300 hover:text-indigo-600 font-black text-[10px] tracking-[0.3em] flex items-center justify-center space-x-3 mx-auto transition-all uppercase"
               >
                 <span>🔙</span>
                 <span>Tornar al menú principal</span>
               </button>
            </div>
          </div>
        );
      case 'THEME_SELECT':
        return currentLevelData && (
          <ThemeSelector 
            level={currentLevelData} 
            onSelectTheme={startThemeGame}
            onBack={() => setAnagramGameState('HOME')}
          />
        );
      case 'PLAYING':
        return currentLevelData && currentTheme && (
          <GameView 
            level={{...currentLevelData, anagrams: filteredAnagrams}} 
            themeName={currentTheme}
            onComplete={handleLevelComplete} 
          />
        );
      case 'LEVEL_COMPLETED':
        const scoreKey = `${currentLevelId}-${currentTheme}`;
        return currentLevelData && (
          <CompletionScreen 
            level={currentLevelData} 
            result={scores[scoreKey]}
            isFinal={false}
            onNext={handleLevelFinished} 
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FDFDFF] selection:bg-indigo-100 selection:text-indigo-900">
      <Navbar onHome={handleReturnHome} />
      
      <main className="flex-grow container mx-auto px-4 py-8 max-w-6xl">
        {currentView === 'ESPAI' && <GameHub onSelectGame={setCurrentView} />}
        {currentView === 'ANAGRAMES' && renderAnagramGame()}
        {currentView === 'SUDOKUS' && <GameMenuView type="SUDOKUS" onBack={() => setCurrentView('ESPAI')} />}
        {currentView === 'SOPES' && <GameMenuView type="SOPES" onBack={() => setCurrentView('ESPAI')} />}
        {currentView === 'DIFERENCIES' && <GameMenuView type="DIFERENCIES" onBack={() => setCurrentView('ESPAI')} />}
        {currentView === 'LABERINTS' && <GameMenuView type="LABERINTS" onBack={() => setCurrentView('ESPAI')} />}
        {currentView === 'MOTS_ENCREUATS' && <GameMenuView type="MOTS_ENCREUATS" onBack={() => setCurrentView('ESPAI')} />}
        {currentView === 'ALTRES' && <GameMenuView type="ALTRES" onBack={() => setCurrentView('ESPAI')} />}
      </main>

      <footer className="py-12 text-center opacity-30">
        <div className="inline-flex items-center space-x-3 text-slate-400 text-[9px] font-black tracking-[0.4em] uppercase">
          <span>Catalunya</span>
          <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
          <span>Europa</span>
          <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
          <span>Món</span>
        </div>
      </footer>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </div>
  );
};

export default App;
