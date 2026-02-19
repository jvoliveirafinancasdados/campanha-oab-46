export interface Battle {
  id: string;
  date: string;
  materia: string;
  questoes: number;
  acertos: number;
  potionUsed: boolean;
  xpGained: number;
}

export interface GameState {
  level: number;
  currentXP: number;
  xpToNextLevel: number;
  title: string;
  battles: Battle[];
  totalXP: number;
  streak: number;
}

export type Screen = 'status' | 'arena' | 'inventario';

export const MATERIAS = [
  'Ética Profissional',
  'Filosofia do Direito',
  'Direito Constitucional',
  'Direitos Humanos',
  'Direito Eleitoral',
  'Direito Internacional',
  'Direito Financeiro',
  'Direito Tributário',
  'Direito Administrativo',
  'Direito Ambiental',
  'Direito Civil',
  'ECA',
  'Direito do Consumidor',
  'Direito Empresarial',
  'Processo Civil',
  'Direito Penal',
  'Processo Penal',
  'Direito Previdenciário',
  'Direito do Trabalho',
  'Processo do Trabalho',
] as const;

export const getTitleByLevel = (level: number): string => {
  if (level <= 5) return 'Novata da Ordem';
  if (level <= 10) return 'Advogada Aspirante';
  if (level <= 20) return 'Bacharel em Direito';
  if (level <= 30) return 'Oabicionista';
  return 'Mestra do Direito';
};

export const getXPToNextLevel = (level: number): number => {
  return 100 + (level * 50);
};

export const calculateXP = (
  questoes: number,
  acertos: number,
  potionUsed: boolean
): { baseXP: number; bonusXP: number; streakBonus: number; total: number } => {
  if (questoes === 0) {
    return { baseXP: 0, bonusXP: 0, streakBonus: 0, total: 0 };
  }
  const baseXP = questoes * 10;
  const bonusXP = acertos * 5;
  
  // Se NÃO usou poção E alcançou meta de 20 questões: +200 XP bônus
  const streakBonus = (!potionUsed && questoes >= 20) ? 200 : 0;
  
  return { baseXP, bonusXP, streakBonus, total: baseXP + bonusXP + streakBonus };
};

export const REWARDS = [
  { level: 5, name: 'Espada do Advogado', xpRequired: 500 },
  { level: 10, name: 'Escudo da OAB', xpRequired: 1500 },
  { level: 15, name: 'Amuleto do Primeiro Registro', xpRequired: 3000 },
  { level: 20, name: 'Armadura do Bacharel', xpRequired: 5500 },
  { level: 25, name: 'Anel do OABicionista', xpRequired: 9000 },
  { level: 30, name: 'Coroa da Mestra do Direito', xpRequired: 14000 },
] as const;
