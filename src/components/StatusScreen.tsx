import { Sparkles, Flame } from 'lucide-react';
import { Card } from './Card';
import { ProgressBar } from './ProgressBar';
import { Button } from './Button';
import type { GameState } from '../types';

interface StatusScreenProps {
  gameState: GameState;
  onUsePotion: () => void;
}

export const StatusScreen = ({ gameState, onUsePotion }: StatusScreenProps) => {
  const { level, currentXP, xpToNextLevel, title, totalXP, streak } = gameState;

  return (
    <div className="pb-24 pt-6 px-5">
      <header className="mb-6 text-center">
        <h1 className="text-3xl font-bold text-yellow-400 tracking-wider drop-shadow-lg">
          {title}
        </h1>
        {streak > 0 && (
          <div className="mt-2 inline-flex items-center gap-2 bg-orange-900/30 px-4 py-1.5 rounded-full border border-orange-500/30">
            <Flame className="w-5 h-5 text-orange-500 animate-pulse" />
            <span className="text-orange-400 font-bold">{streak}</span>
            <span className="text-orange-300/70 text-sm">dias em chama</span>
          </div>
        )}
      </header>

      <Card className="mb-6">
        <div className="flex flex-col items-center gap-6">
          <div className="relative">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-purple-600 to-purple-900 flex items-center justify-center shadow-2xl shadow-purple-900/50 border-2 border-purple-500/30">
              <span className="text-4xl font-bold text-white">{level}</span>
            </div>
            <div className="absolute -top-2 -right-2">
              <Sparkles className="text-yellow-400 w-6 h-6 animate-pulse" />
            </div>
          </div>
          
          <div className="text-center">
            <h2 className="text-xl font-semibold text-zinc-100 mb-1">Nível {level}</h2>
            <p className="text-zinc-400 text-sm">Camada {level} da Ordem</p>
          </div>

          <div className="w-full">
            <ProgressBar 
              current={currentXP} 
              max={xpToNextLevel}
              label="Experiência"
            />
          </div>

          <div className="flex justify-between w-full px-2">
            <span className="text-zinc-400 text-sm">Total XP: {totalXP}</span>
            <span className="text-purple-400 text-sm font-medium">
              +{xpToNextLevel - currentXP} para próximo nível
            </span>
          </div>
        </div>
      </Card>

      <Button
        variant="emergency"
        size="md"
        onClick={onUsePotion}
        className="w-full"
      >
        <Sparkles className="w-5 h-5" />
        Poção de Mana (Estudo Mínimo)
      </Button>
    </div>
  );
};
