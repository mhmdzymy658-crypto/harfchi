import { useCallback, useEffect, useRef, useState } from 'react';
import { getCityByLevel } from '../data/cities';
import { getLevelById } from '../data/levels';
import {
  ACHIEVEMENTS,
  DAILY_LOGIN_REWARDS,
  DAILY_MISSIONS,
} from '../data/missionsAndAchievements';
import {
  BackgroundTheme,
  LevelSaveState,
  PlayerProgress,
} from '../types/game';
import { getTodayDateKey } from '../utils/persian';
import { soundEngine } from '../utils/sound';

const STORAGE_KEY = 'harfchi_player_progress_v1';

const createDefaultProgress = (): PlayerProgress => {
  const today = getTodayDateKey();
  return {
    coins: 120,
    currentLevelId: 1,
    maxUnlockedLevelId: 1,
    completedLevels: {},
    activeLevelState: {},
    totalWordsFound: 0,
    totalBonusWordsFound: 0,
    bonusMeterCount: 0,
    score: 0,
    bestScore: 0,
    bestCombo: 0,
    loginStreak: 0,
    lastLoginRewardDate: null,
    unlockedAchievements: [],
    dailyMissions: {
      dateKey: today,
      levelsCompleted: 0,
      wordsFound: 0,
      bonusWordsFound: 0,
      hintsUsed: 0,
      claimedIds: [],
    },
    settings: {
      soundEnabled: true,
      vibrationEnabled: true,
      theme: 'cream',
    },
    claimedFreeChests: [],
  };
};

function loadProgress(): PlayerProgress {
  const fallback = createDefaultProgress();
  if (typeof window === 'undefined') return fallback;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<PlayerProgress>;
    const today = getTodayDateKey();

    const dailyMissions =
      parsed.dailyMissions?.dateKey === today
        ? {
            dateKey: today,
            levelsCompleted: parsed.dailyMissions.levelsCompleted ?? 0,
            wordsFound: parsed.dailyMissions.wordsFound ?? 0,
            bonusWordsFound: parsed.dailyMissions.bonusWordsFound ?? 0,
            hintsUsed: parsed.dailyMissions.hintsUsed ?? 0,
            claimedIds: parsed.dailyMissions.claimedIds ?? [],
          }
        : {
            dateKey: today,
            levelsCompleted: 0,
            wordsFound: 0,
            bonusWordsFound: 0,
            hintsUsed: 0,
            claimedIds: [],
          };

    return {
      ...fallback,
      ...parsed,
      settings: {
        ...fallback.settings,
        ...(parsed.settings ?? {}),
      },
      dailyMissions,
    };
  } catch {
    return fallback;
  }
}

export function evaluateAchievements(progress: PlayerProgress): string[] {
  const totalStars = Object.values(progress.completedLevels).reduce(
    (sum, s) => sum + s,
    0
  );
  const currentCity = getCityByLevel(progress.maxUnlockedLevelId);
  const unlocked = new Set(progress.unlockedAchievements);

  for (const badge of ACHIEVEMENTS) {
    if (unlocked.has(badge.id)) continue;
    let current = 0;
    switch (badge.metric) {
      case 'maxLevel':
        current = progress.maxUnlockedLevelId;
        break;
      case 'totalWords':
        current = progress.totalWordsFound;
        break;
      case 'totalBonusWords':
        current = progress.totalBonusWordsFound;
        break;
      case 'totalStars':
        current = totalStars;
        break;
      case 'bestScore':
        current = progress.bestScore;
        break;
      case 'citiesUnlocked':
        current = currentCity.id;
        break;
      case 'loginStreak':
        current = progress.loginStreak;
        break;
    }
    if (current >= badge.target) {
      unlocked.add(badge.id);
    }
  }
  return Array.from(unlocked);
}

export function useGameStore() {
  const [progress, setProgress] = useState<PlayerProgress>(loadProgress);
  const progressRef = useRef(progress);
  progressRef.current = progress;

  useEffect(() => {
    soundEngine.setSettings(
      progress.settings.soundEnabled,
      progress.settings.vibrationEnabled
    );
  }, [progress.settings.soundEnabled, progress.settings.vibrationEnabled]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore quota errors on full storage
    }
  }, [progress]);

  const ensureTodayMissions = (prev: PlayerProgress): PlayerProgress['dailyMissions'] => {
    const today = getTodayDateKey();
    if (prev.dailyMissions.dateKey === today) return prev.dailyMissions;
    return {
      dateKey: today,
      levelsCompleted: 0,
      wordsFound: 0,
      bonusWordsFound: 0,
      hintsUsed: 0,
      claimedIds: [],
    };
  };

  const getLevelSave = useCallback(
    (levelId: number): LevelSaveState => {
      return (
        progress.activeLevelState[levelId] ?? {
          foundWords: [],
          revealedCells: [],
          bonusWords: [],
          hintsUsed: 0,
        }
      );
    },
    [progress.activeLevelState]
  );

  const selectLevel = useCallback((levelId: number) => {
    setProgress((prev) => ({
      ...prev,
      currentLevelId: levelId,
    }));
  }, []);

  const recordFoundWord = useCallback(
    (levelId: number, word: string, comboCount: number) => {
      setProgress((prev) => {
        const missions = ensureTodayMissions(prev);
        const existing = prev.activeLevelState[levelId] ?? {
          foundWords: [],
          revealedCells: [],
          bonusWords: [],
          hintsUsed: 0,
        };
        if (existing.foundWords.includes(word)) return prev;

        const points = word.length * 15 + comboCount * 10;
        const newScore = prev.score + points;
        const next: PlayerProgress = {
          ...prev,
          score: newScore,
          bestScore: Math.max(prev.bestScore, newScore),
          bestCombo: Math.max(prev.bestCombo, comboCount),
          totalWordsFound: prev.totalWordsFound + 1,
          dailyMissions: {
            ...missions,
            wordsFound: missions.wordsFound + 1,
          },
          activeLevelState: {
            ...prev.activeLevelState,
            [levelId]: {
              ...existing,
              foundWords: [...existing.foundWords, word],
            },
          },
        };
        next.unlockedAchievements = evaluateAchievements(next);
        return next;
      });
    },
    []
  );

  const recordBonusWord = useCallback(
    (levelId: number, word: string): { chestRewarded: number } => {
      const snap = progressRef.current;
      const existingSnap = snap.activeLevelState[levelId];
      if (existingSnap?.bonusWords.includes(word)) {
        return { chestRewarded: 0 };
      }
      const chestRewarded = snap.bonusMeterCount + 1 >= 5 ? 25 : 0;

      setProgress((prev) => {
        const missions = ensureTodayMissions(prev);
        const existing = prev.activeLevelState[levelId] ?? {
          foundWords: [],
          revealedCells: [],
          bonusWords: [],
          hintsUsed: 0,
        };
        if (existing.bonusWords.includes(word)) return prev;

        let newMeter = prev.bonusMeterCount + 1;
        let bonusCoins = 3;
        if (newMeter >= 5) {
          newMeter = 0;
          bonusCoins += 25;
        }

        const newScore = prev.score + 20;
        const next: PlayerProgress = {
          ...prev,
          coins: prev.coins + bonusCoins,
          score: newScore,
          bestScore: Math.max(prev.bestScore, newScore),
          totalBonusWordsFound: prev.totalBonusWordsFound + 1,
          bonusMeterCount: newMeter,
          dailyMissions: {
            ...missions,
            bonusWordsFound: missions.bonusWordsFound + 1,
          },
          activeLevelState: {
            ...prev.activeLevelState,
            [levelId]: {
              ...existing,
              bonusWords: [...existing.bonusWords, word],
            },
          },
        };
        next.unlockedAchievements = evaluateAchievements(next);
        return next;
      });
      return { chestRewarded };
    },
    []
  );

  const spendHintLetter = useCallback(
    (levelId: number, cellKey: string, cost: number): boolean => {
      const snap = progressRef.current;
      if (snap.coins < cost) return false;
      const existingSnap = snap.activeLevelState[levelId];
      if (existingSnap?.revealedCells.includes(cellKey)) return false;

      setProgress((prev) => {
        if (prev.coins < cost) return prev;
        const missions = ensureTodayMissions(prev);
        const existing = prev.activeLevelState[levelId] ?? {
          foundWords: [],
          revealedCells: [],
          bonusWords: [],
          hintsUsed: 0,
        };
        if (existing.revealedCells.includes(cellKey)) return prev;
        return {
          ...prev,
          coins: prev.coins - cost,
          dailyMissions: {
            ...missions,
            hintsUsed: missions.hintsUsed + 1,
          },
          activeLevelState: {
            ...prev.activeLevelState,
            [levelId]: {
              ...existing,
              revealedCells: [...existing.revealedCells, cellKey],
              hintsUsed: existing.hintsUsed + 1,
            },
          },
        };
      });
      return true;
    },
    []
  );

  const spendHintWord = useCallback(
    (levelId: number, word: string, cost: number): boolean => {
      const snap = progressRef.current;
      if (snap.coins < cost) return false;
      const existingSnap = snap.activeLevelState[levelId];
      if (existingSnap?.foundWords.includes(word)) return false;

      setProgress((prev) => {
        if (prev.coins < cost) return prev;
        const missions = ensureTodayMissions(prev);
        const existing = prev.activeLevelState[levelId] ?? {
          foundWords: [],
          revealedCells: [],
          bonusWords: [],
          hintsUsed: 0,
        };
        if (existing.foundWords.includes(word)) return prev;
        const next: PlayerProgress = {
          ...prev,
          coins: prev.coins - cost,
          totalWordsFound: prev.totalWordsFound + 1,
          dailyMissions: {
            ...missions,
            wordsFound: missions.wordsFound + 1,
            hintsUsed: missions.hintsUsed + 1,
          },
          activeLevelState: {
            ...prev.activeLevelState,
            [levelId]: {
              ...existing,
              foundWords: [...existing.foundWords, word],
              hintsUsed: existing.hintsUsed + 1,
            },
          },
        };
        next.unlockedAchievements = evaluateAchievements(next);
        return next;
      });
      return true;
    },
    []
  );

  const completeLevel = useCallback((levelId: number) => {
    const level = getLevelById(levelId);
    setProgress((prev) => {
      const missions = ensureTodayMissions(prev);
      const save = prev.activeLevelState[levelId];
      const hintsUsed = save?.hintsUsed ?? 0;
      const stars = hintsUsed === 0 ? 3 : hintsUsed <= 2 ? 2 : 1;

      const alreadyCompleted = !!prev.completedLevels[levelId];
      const reward = alreadyCompleted
        ? Math.max(5, Math.floor(level.rewardCoins / 3))
        : level.rewardCoins;

      const newStars = Math.max(prev.completedLevels[levelId] ?? 0, stars);
      const nextMax = Math.max(prev.maxUnlockedLevelId, levelId + 1);
      const bonusScore = stars * 50;
      const newScore = prev.score + bonusScore;

      const nextActiveState = { ...prev.activeLevelState };
      delete nextActiveState[levelId];

      const next: PlayerProgress = {
        ...prev,
        coins: prev.coins + reward,
        score: newScore,
        bestScore: Math.max(prev.bestScore, newScore),
        maxUnlockedLevelId: nextMax,
        currentLevelId: levelId + 1,
        completedLevels: {
          ...prev.completedLevels,
          [levelId]: newStars,
        },
        activeLevelState: nextActiveState,
        dailyMissions: {
          ...missions,
          levelsCompleted: missions.levelsCompleted + 1,
        },
      };
      next.unlockedAchievements = evaluateAchievements(next);
      return next;
    });
  }, []);

  const claimDailyMission = useCallback((missionId: string) => {
    const def = DAILY_MISSIONS.find((m) => m.id === missionId);
    if (!def) return;
    setProgress((prev) => {
      const missions = ensureTodayMissions(prev);
      if (missions.claimedIds.includes(missionId)) return prev;
      const currentVal = missions[def.metric];
      if (currentVal < def.target) return prev;

      return {
        ...prev,
        coins: prev.coins + def.rewardCoins,
        dailyMissions: {
          ...missions,
          claimedIds: [...missions.claimedIds, missionId],
        },
      };
    });
  }, []);

  const canClaimDailyLogin = progress.lastLoginRewardDate !== getTodayDateKey();

  const claimDailyLoginReward = useCallback(() => {
    const today = getTodayDateKey();
    setProgress((prev) => {
      if (prev.lastLoginRewardDate === today) return prev;
      const nextStreak = (prev.loginStreak % 7) + 1;
      const reward =
        DAILY_LOGIN_REWARDS[nextStreak - 1]?.coins ?? DAILY_LOGIN_REWARDS[0].coins;

      const next: PlayerProgress = {
        ...prev,
        coins: prev.coins + reward,
        loginStreak: nextStreak,
        lastLoginRewardDate: today,
      };
      next.unlockedAchievements = evaluateAchievements(next);
      return next;
    });
  }, []);

  const claimFreeChest = useCallback((chestId: string, coinsAmount: number) => {
    setProgress((prev) => {
      const key =
        chestId === 'daily_gift' ? `${chestId}_${getTodayDateKey()}` : chestId;
      if (prev.claimedFreeChests.includes(key)) return prev;
      return {
        ...prev,
        coins: prev.coins + coinsAmount,
        claimedFreeChests: [...prev.claimedFreeChests, key],
      };
    });
  }, []);

  const toggleSound = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        soundEnabled: !prev.settings.soundEnabled,
      },
    }));
  }, []);

  const toggleVibration = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        vibrationEnabled: !prev.settings.vibrationEnabled,
      },
    }));
  }, []);

  const setTheme = useCallback((theme: BackgroundTheme) => {
    setProgress((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        theme,
      },
    }));
  }, []);

  const resetProgress = useCallback(() => {
    const fresh = createDefaultProgress();
    setProgress(fresh);
  }, []);

  return {
    progress,
    canClaimDailyLogin,
    getLevelSave,
    selectLevel,
    recordFoundWord,
    recordBonusWord,
    spendHintLetter,
    spendHintWord,
    completeLevel,
    claimDailyMission,
    claimDailyLoginReward,
    claimFreeChest,
    toggleSound,
    toggleVibration,
    setTheme,
    resetProgress,
  };
}
