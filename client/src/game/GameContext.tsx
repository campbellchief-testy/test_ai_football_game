import { createContext, useContext } from 'react';
import type { SaveGameDto, TeamDto } from '../types/api';

export interface GameContextValue {
  saveId: string;
  save: SaveGameDto;
  team: TeamDto;
  refresh: () => Promise<void>;
}

export const GameContext = createContext<GameContextValue | null>(null);

export function useGame(): GameContextValue {
  const v = useContext(GameContext);
  if (!v) throw new Error('useGame must be used within GameProvider');
  return v;
}
