
export enum LevelType {
  FORMIGA = 'FORMIGA',
  LLOP = 'LLOP',
  DRAC = 'DRAC'
}

export type AppView = 'ESPAI' | 'ANAGRAMES' | 'SUDOKUS' | 'SOPES' | 'DIFERENCIES' | 'LABERINTS' | 'MOTS_ENCREUATS' | 'ALTRES';

export interface Anagram {
  category: string;
  solution: string;
  hint: string;
}

export interface LevelData {
  id: LevelType;
  name: string;
  symbol: string;
  theme: string;
  image: string;
  accentColor: string;
  bgColor: string;
  secondaryColor: string;
  anagrams: Anagram[];
}

export type GameState = 'HOME' | 'THEME_SELECT' | 'PLAYING' | 'LEVEL_COMPLETED' | 'ALL_FINISHED';

export interface LevelResult {
  correct: number;
  total: number;
}

export interface ExternalLink {
  title: string;
  digital?: string;
  imprimible?: string;
  url?: string;
}

export interface ResourceLevel {
  id: LevelType;
  name: string;
  symbol: string;
  theme: string;
  links: ExternalLink[];
}
