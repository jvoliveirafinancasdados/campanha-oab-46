import { Flame, Sparkles } from 'lucide-react';
import { Button } from './Button';
import type { Battle } from '../types';

interface VictoryToastProps {
  battle: Battle;
  streak: number;
  onClose: () => void;
}

export const VictoryToast = ({ battle, streak, onClose }: VictoryToastProps) => {
  const baseXP = battle.questoes * 10;
  const acertosXP = battle.acertos * 5;
  const streakBonus = battle.potionUsed ? 0 : (battle.questoes >= 20 ? 200 : 0);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />
      
      <div className="relative w-full max-w-sm animate-in fade-in zoom-in-95 duration-300">
        <div className="bg-gradient-to-b from-zinc-800 to-zinc-900 rounded-2xl border-2 border-purple-500/50 shadow-2xl shadow-purple-900/30 overflow-hidden">
          <div className="bg-gradient-to-r from-purple-600 to-purple-700 px-6 py-4 flex items-center justify-center gap-3">
            <Sparkles className="w-6 h-6 text-yellow-400 animate-pulse" />
            <h2 className="text-2xl font-bold text-white tracking-wider">⚔️ VITÓRIA!</h2>
            <Sparkles className="w-6 h-6 text-yellow-400 animate-pulse" />
          </div>

          <div className="p-6 space-y-4">
            <div className="text-center">
              <p className="text-zinc-400 text-sm mb-1">Você ganhou hoje</p>
              <p className="text-5xl font-bold text-yellow-400 drop-shadow-lg">
                +{battle.xpGained}
              </p>
              <p className="text-yellow-300/70 text-sm">XP</p>
            </div>

            <div className="bg-zinc-900/50 rounded-xl p-4 space-y-2 border border-zinc-700/30">
              <div className="flex justify-between text-sm">
                <span className="text-zinc-400">Base ({battle.questoes} × 10):</span>
                <span className="text-white">+{baseXP} XP</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-zinc-400">Acertos ({battle.acertos} × 5):</span>
                <span className="text-white">+{acertosXP} XP</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-zinc-400">Bônus Streak:</span>
                <span className={streakBonus > 0 ? 'text-yellow-400' : 'text-zinc-600'}>
                  +{streakBonus} XP
                </span>
              </div>
              <div className="border-t border-zinc-700/30 pt-2 mt-2">
                <div className="flex justify-between">
                  <span className="text-zinc-300 font-medium">Total:</span>
                  <span className="text-yellow-400 font-bold">+{battle.xpGained} XP</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-center gap-2 bg-orange-900/20 px-4 py-2 rounded-full border border-orange-500/30">
              <Flame className="w-5 h-5 text-orange-500 animate-pulse" />
              <span className="text-orange-400 font-bold text-lg">{streak}</span>
              <span className="text-orange-300/70">dias em chama!</span>
            </div>

            <Button
              onClick={onClose}
              variant="gold"
              size="lg"
              className="w-full mt-2"
            >
              Continuar Jornada
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
