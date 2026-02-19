import { Scroll, Gift, Trophy, Sparkles, Calendar, BookOpen, Star } from 'lucide-react';
import { Card } from './Card';
import type { GameState, Battle } from '../types';
import { REWARDS } from '../types';
import { formatDate } from '../utils';

interface InventarioScreenProps {
  gameState: GameState;
  lastBattle?: Battle | null;
}

export const InventarioScreen = ({ gameState, lastBattle }: InventarioScreenProps) => {
  const { battles, level } = gameState;

  const recentBattles = [...battles].reverse().slice(0, 10);

  const unlockedRewards = REWARDS.filter(r => level >= r.level);
  const lockedRewards = REWARDS.filter(r => level < r.level);

  return (
    <div className="pb-24 pt-6 px-5">
      <header className="mb-8 text-center">
        <h1 className="text-2xl font-bold text-white tracking-wide flex items-center justify-center gap-3">
          <Scroll className="text-yellow-400" />
          Inventário
        </h1>
        <p className="text-zinc-400 mt-2">Seu histórico e recompensas</p>
      </header>

      {lastBattle && (
        <Card className="mb-6 border-yellow-500/30 bg-gradient-to-br from-yellow-900/20 to-purple-900/20">
          <div className="flex items-center gap-3 mb-4">
            <Sparkles className="text-yellow-400 w-6 h-6 animate-pulse" />
            <h2 className="text-lg font-semibold text-yellow-400">Última Vitória!</h2>
          </div>
          <div className="space-y-2">
            <p className="text-zinc-300">
              <span className="text-zinc-500">Matéria:</span> {lastBattle.materia}
            </p>
            <p className="text-zinc-300">
              <span className="text-zinc-500">Questões:</span> {lastBattle.questoes} | 
              <span className="text-zinc-500"> Acertos:</span> {lastBattle.acertos}
            </p>
            <div className="pt-3 border-t border-zinc-700/30">
              <p className="text-sm text-zinc-400">Base XP ({lastBattle.questoes} × 10): <span className="text-white">+{lastBattle.questoes * 10}</span></p>
              <p className="text-sm text-zinc-400">Bônus Acertos ({lastBattle.acertos} × 5): <span className="text-white">+{lastBattle.acertos * 5}</span></p>
              {!lastBattle.potionUsed && lastBattle.questoes >= 20 && (
                <p className="text-sm text-yellow-400">Bônus Streak: +200</p>
              )}
              <p className="text-xl font-bold text-yellow-400 mt-2">
                Total: +{lastBattle.xpGained} XP
              </p>
            </div>
          </div>
        </Card>
      )}

      <section className="mb-8">
        <h2 className="text-lg font-semibold text-zinc-200 mb-4 flex items-center gap-2">
          <Trophy className="text-purple-400 w-5 h-5" />
          Histórico de Batalhas
        </h2>
        
        {recentBattles.length === 0 ? (
          <Card className="text-center py-8">
            <BookOpen className="w-12 h-12 text-zinc-600 mx-auto mb-3" />
            <p className="text-zinc-500">Nenhuma batalha registrada ainda.</p>
            <p className="text-zinc-600 text-sm">Vá para a Arena e registre sua primeira batalha!</p>
          </Card>
        ) : (
          <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
            {recentBattles.map((battle) => (
              <Card key={battle.id} className="py-4">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-medium text-zinc-100">{battle.materia}</p>
                    <p className="text-sm text-zinc-500 flex items-center gap-1 mt-1">
                      <Calendar className="w-3 h-3" />
                      {formatDate(new Date(battle.date))}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-yellow-400 font-bold text-lg">+{battle.xpGained}</p>
                    <p className="text-xs text-zinc-500">
                      {battle.questoes}Q / {battle.acertos}A
                    </p>
                  </div>
                </div>
                {battle.potionUsed && (
                  <div className="mt-2 inline-flex items-center gap-1 text-xs text-orange-400 bg-orange-900/20 px-2 py-1 rounded">
                    <Star className="w-3 h-3" /> Poção usada
                  </div>
                )}
                {!battle.potionUsed && battle.questoes >= 20 && (
                  <div className="mt-2 inline-flex items-center gap-1 text-xs text-yellow-400 bg-yellow-900/20 px-2 py-1 rounded">
                    <Star className="w-3 h-3" /> Streak (+200)
                  </div>
                )}
              </Card>
            ))}
          </div>
        )}
      </section>

      <section>
        <h2 className="text-lg font-semibold text-zinc-200 mb-4 flex items-center gap-2">
          <Gift className="text-yellow-400 w-5 h-5" />
          Recompensas Desbloqueáveis
        </h2>

        {unlockedRewards.length > 0 && (
          <div className="mb-4 space-y-2">
            <p className="text-sm text-zinc-500 mb-2">Desbloqueados</p>
            {unlockedRewards.map((reward) => (
              <Card key={reward.level} className="py-3 border-yellow-500/30 bg-yellow-900/10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-yellow-500/20 flex items-center justify-center">
                    <Star className="text-yellow-400 w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-medium text-yellow-400">{reward.name}</p>
                    <p className="text-xs text-zinc-500">Nível {reward.level}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {lockedRewards.length > 0 && (
          <div className="space-y-2">
            <p className="text-sm text-zinc-500 mb-2">Próximas Recompensas</p>
            {lockedRewards.map((reward) => (
              <Card key={reward.level} className="py-3 opacity-60">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-zinc-700/50 flex items-center justify-center">
                    <Gift className="text-zinc-500 w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-medium text-zinc-400">{reward.name}</p>
                    <p className="text-xs text-zinc-500">
                      Nível {reward.level} • {reward.xpRequired} XP total
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
