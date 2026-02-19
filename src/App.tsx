import { useState, useEffect, useCallback } from 'react';
import Confetti from 'react-confetti';
import { useWindowSize } from 'react-use';
import { BottomNav } from './components/BottomNav';
import { StatusScreen } from './components/StatusScreen';
import { ArenaScreen } from './components/ArenaScreen';
import { InventarioScreen } from './components/InventarioScreen';
import { VictoryToast } from './components/VictoryToast';
import type { Screen, GameState, Battle } from './types';
import { getTitleByLevel, getXPToNextLevel, calculateXP } from './types';
import { getInitialState, saveGameState } from './utils';

function App() {
  const [activeScreen, setActiveScreen] = useState<Screen>('status');
  const [gameState, setGameState] = useState<GameState>(getInitialState);
  const [showConfetti, setShowConfetti] = useState(false);
  const [lastBattle, setLastBattle] = useState<Battle | null>(null);
  const [showVictoryToast, setShowVictoryToast] = useState(false);
  const { width, height } = useWindowSize();

  useEffect(() => {
    saveGameState(gameState);
  }, [gameState]);

  const handleNavigate = useCallback((screen: Screen) => {
    setActiveScreen(screen);
  }, []);

  const handleCloseVictoryToast = useCallback(() => {
    setShowVictoryToast(false);
    setActiveScreen('inventario');
  }, []);

  const handleRegisterBattle = useCallback(
    (materia: string, questoes: number, acertos: number, potionUsed: boolean) => {
      const xpResult = calculateXP(questoes, acertos, potionUsed);

      if (xpResult.total === 0) {
        return;
      }

      const newBattle: Battle = {
        id: crypto.randomUUID(),
        date: new Date().toISOString(),
        materia,
        questoes,
        acertos,
        potionUsed,
        xpGained: xpResult.total,
      };

      setGameState((prev) => {
        const newTotalXP = prev.totalXP + xpResult.total;
        let newCurrentXP = prev.currentXP + xpResult.total;
        let newLevel = prev.level;
        let newStreak = prev.streak + 1;

        let xpToNext = getXPToNextLevel(newLevel);
        while (newCurrentXP >= xpToNext) {
          newCurrentXP -= xpToNext;
          newLevel++;
          xpToNext = getXPToNextLevel(newLevel);
        }

        return {
          ...prev,
          level: newLevel,
          currentXP: newCurrentXP,
          xpToNextLevel: xpToNext,
          title: getTitleByLevel(newLevel),
          battles: [...prev.battles, newBattle],
          totalXP: newTotalXP,
          streak: newStreak,
        };
      });

      setLastBattle(newBattle);
      setShowConfetti(true);
      setShowVictoryToast(true);

      setTimeout(() => {
        setShowConfetti(false);
      }, 5000);
    },
    []
  );

  const handleUsePotion = useCallback(() => {
    setGameState((prev) => {
      const minXP = 10;
      const newCurrentXP = Math.min(prev.currentXP + minXP, prev.xpToNextLevel);
      const xpGained = newCurrentXP - prev.currentXP;

      let newLevel = prev.level;
      let remainingXP = newCurrentXP;
      let xpToNext = getXPToNextLevel(newLevel);

      while (remainingXP >= xpToNext) {
        remainingXP -= xpToNext;
        newLevel++;
        xpToNext = getXPToNextLevel(newLevel);
      }

      return {
        ...prev,
        level: newLevel,
        currentXP: remainingXP,
        xpToNextLevel: xpToNext,
        title: getTitleByLevel(newLevel),
        totalXP: prev.totalXP + xpGained,
      };
    });
  }, []);

  return (
    <div className="min-h-screen bg-zinc-900 text-zinc-100 pb-safe">
      {showConfetti && (
        <Confetti
          width={width}
          height={height}
          recycle={false}
          numberOfPieces={200}
          colors={['#9333ea', '#a855f7', '#facc15', '#fde047', '#7c3aed']}
          gravity={0.2}
        />
      )}

      {showVictoryToast && lastBattle && (
        <VictoryToast 
          battle={lastBattle} 
          streak={gameState.streak}
          onClose={handleCloseVictoryToast} 
        />
      )}

      <main className="max-w-lg mx-auto min-h-screen">
        {activeScreen === 'status' && (
          <StatusScreen gameState={gameState} onUsePotion={handleUsePotion} />
        )}
        {activeScreen === 'arena' && (
          <ArenaScreen onRegisterBattle={handleRegisterBattle} />
        )}
        {activeScreen === 'inventario' && (
          <InventarioScreen gameState={gameState} lastBattle={lastBattle} />
        )}
      </main>

      <BottomNav activeScreen={activeScreen} onNavigate={handleNavigate} />
    </div>
  );
}

export default App;
