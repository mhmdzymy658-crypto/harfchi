export type DifficultyTier = 'easy' | 'medium' | 'hard' | 'pro';

export type ScreenView = 'home' | 'play' | 'levelMap' | 'iranMap';

export type BackgroundTheme = 'cream' | 'bazaar';

export interface CityChapter {
  id: number;
  name: string;
  title: string;
  subtitle: string;
  outfit: string;
  characterName: string;
  souvenir: string;
  dialogues: string[];
  accentColor: string;
  mapX: number; // percentage 0..100
  mapY: number; // percentage 0..100
  startLevel: number;
  endLevel: number;
}

export interface LevelData {
  id: number;
  cityId: number;
  letters: string[]; // Wheel letters (3 to 7)
  words: string[]; // Target crossword words
  difficulty: DifficultyTier;
  rewardCoins: number;
}

export interface CrosswordCell {
  row: number;
  col: number;
  char: string;
  wordIndices: number[];
}

export interface WordPlacement {
  word: string;
  wordIndex: number;
  row: number;
  col: number;
  direction: 'H' | 'V'; // H = Right-to-Left, V = Top-to-Bottom
}

export interface CrosswordLayout {
  rows: number;
  cols: number;
  cells: CrosswordCell[];
  placements: WordPlacement[];
}

export interface LevelSaveState {
  foundWords: string[];
  revealedCells: string[]; // "row,col"
  bonusWords: string[];
  hintsUsed: number;
}

export interface GameSettings {
  soundEnabled: boolean;
  vibrationEnabled: boolean;
  theme: BackgroundTheme;
}

export interface DailyMissionDef {
  id: string;
  title: string;
  description: string;
  target: number;
  rewardCoins: number;
  metric: 'levelsCompleted' | 'wordsFound' | 'bonusWordsFound' | 'hintsUsed';
}

export interface DailyMissionState {
  dateKey: string;
  levelsCompleted: number;
  wordsFound: number;
  bonusWordsFound: number;
  hintsUsed: number;
  claimedIds: string[];
}

export interface AchievementDef {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  target: number;
  metric:
    | 'maxLevel'
    | 'totalWords'
    | 'totalBonusWords'
    | 'totalStars'
    | 'bestScore'
    | 'citiesUnlocked'
    | 'loginStreak';
}

export interface PlayerProgress {
  coins: number;
  currentLevelId: number; // Next or active level
  maxUnlockedLevelId: number;
  completedLevels: Record<number, number>; // levelId -> stars (1..3)
  activeLevelState: Record<number, LevelSaveState>;
  totalWordsFound: number;
  totalBonusWordsFound: number;
  bonusMeterCount: number; // 0..9 toward next bonus chest
  score: number;
  bestScore: number;
  bestCombo: number;
  loginStreak: number;
  lastLoginRewardDate: string | null; // YYYY-MM-DD
  unlockedAchievements: string[];
  dailyMissions: DailyMissionState;
  settings: GameSettings;
  claimedFreeChests: string[]; // track milestone/daily free chests
}
