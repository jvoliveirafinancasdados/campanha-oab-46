import { useState } from 'react';
import { Sword, Zap, Target, Flame, AlertCircle } from 'lucide-react';
import { Card } from './Card';
import { Button } from './Button';
import { Input, Select, Toggle } from './Input';
import { MATERIAS, calculateXP } from '../types';

interface ArenaScreenProps {
  onRegisterBattle: (materia: string, questoes: number, acertos: number, potionUsed: boolean) => void;
}

export const ArenaScreen = ({ onRegisterBattle }: ArenaScreenProps) => {
  const [materia, setMateria] = useState<string>(MATERIAS[0]);
  const [questoes, setQuestoes] = useState('');
  const [acertos, setAcertos] = useState('');
  const [potionUsed, setPotionUsed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = parseInt(questoes) || 0;
    const a = parseInt(acertos) || 0;
    onRegisterBattle(materia, q, a, potionUsed);
  };

  const questoesNum = parseInt(questoes) || 0;
  const acertosNum = parseInt(acertos) || 0;
  const xpPreview = calculateXP(questoesNum, acertosNum, potionUsed);

  return (
    <div className="pb-24 pt-6 px-5">
      <header className="mb-8 text-center">
        <h1 className="text-2xl font-bold text-white tracking-wide flex items-center justify-center gap-3">
          <Sword className="text-purple-400" />
          Arena de Batalhas
        </h1>
        <p className="text-zinc-400 mt-2">Registre seus estudos e ganhe XP</p>
      </header>

      <Card>
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <Select
            label="Matéria"
            value={materia}
            onChange={(e) => setMateria(e.target.value)}
            options={MATERIAS}
          />

          <Input
            label="Goblins Derrotados / Questões Feitas"
            type="number"
            min="0"
            value={questoes}
            onChange={(e) => setQuestoes(e.target.value)}
            placeholder="0"
            icon={<Target className="w-5 h-5 text-zinc-500" />}
          />

          <Input
            label="Dano Crítico / Acertos"
            type="number"
            min="0"
            value={acertos}
            onChange={(e) => setAcertos(e.target.value)}
            placeholder="0"
            icon={<Zap className="w-5 h-5 text-zinc-500" />}
          />

          <div className="bg-zinc-900/50 rounded-xl p-4 border border-zinc-700/30">
            <Toggle
              label="Poção de Mana Usada? (Meta reduzida para 5)"
              checked={potionUsed}
              onChange={setPotionUsed}
            />
            {potionUsed ? (
              <div className="mt-2 flex items-center gap-2 text-orange-400 text-sm">
                <Flame className="w-4 h-4" />
                Streak garantido! Meta = 5 questões (sem bônus de 200 XP)
              </div>
            ) : questoesNum >= 20 ? (
              <div className="mt-2 flex items-center gap-2 text-yellow-400 text-sm">
                <Flame className="w-4 h-4" />
                Meta atingida! Bônus de +200 XP ativado!
              </div>
            ) : questoesNum > 0 ? (
              <div className="mt-2 flex items-center gap-2 text-zinc-500 text-sm">
                <AlertCircle className="w-4 h-4" />
                Faça 20 questões para ganhar o bônus de streak
              </div>
            ) : null}
          </div>

          {xpPreview.total > 0 && (
            <div className="bg-purple-900/20 rounded-xl p-4 border border-purple-500/30">
              <p className="text-sm text-zinc-400 mb-1">Preview de XP:</p>
              <p className="text-2xl font-bold text-yellow-400">
                +{xpPreview.total} XP
              </p>
              <div className="text-xs text-zinc-500 mt-2 space-y-1">
                <p>Base: {xpPreview.baseXP} XP ({questoesNum} × 10)</p>
                <p>Acertos: {xpPreview.bonusXP} XP ({acertosNum} × 5)</p>
                {xpPreview.streakBonus > 0 ? (
                  <p className="text-yellow-400">Streak: +{xpPreview.streakBonus} XP</p>
                ) : (
                  <p className="text-zinc-600">Streak: +0 XP</p>
                )}
              </div>
            </div>
          )}

          <Button
            type="submit"
            variant="gold"
            size="giant"
            className="mt-4"
            disabled={questoesNum === 0}
          >
            <Sword className="w-6 h-6" />
            ⚔️ REGISTRAR BATALHA
          </Button>
        </form>
      </Card>
    </div>
  );
};
