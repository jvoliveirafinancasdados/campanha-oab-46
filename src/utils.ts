import type { GameState } from './types';

const STORAGE_KEY = 'campanha-oab-46-state';

export const getInitialState = (): GameState => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    try {
      const parsed = JSON.parse(stored);
      if (typeof parsed.streak === 'undefined') {
        parsed.streak = 0;
      }
      return parsed;
    } catch {
      return createNewGame();
    }
  }
  return createNewGame();
};

export const createNewGame = (): GameState => ({
  level: 1,
  currentXP: 0,
  xpToNextLevel: 100,
  title: 'Novata da Ordem',
  battles: [],
  totalXP: 0,
  streak: 0,
});

export const saveGameState = (state: GameState): void => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
};

export const formatDate = (date: Date): string => {
  return date.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
};
