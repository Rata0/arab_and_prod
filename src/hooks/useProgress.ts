import { useState, useCallback, useEffect } from 'react';

interface ProgressState {
  totalXP: number;
  videoWatched: boolean;
  cardsFlipped: boolean[];
  questCompleted: boolean;
  badgeUnlocked: boolean;
}

const STORAGE_KEY = 'abu-course-progress';
const MAX_XP = 25;

const defaultState: ProgressState = {
  totalXP: 0,
  videoWatched: false,
  cardsFlipped: [false, false, false, false, false, false],
  questCompleted: false,
  badgeUnlocked: false,
};

export function useProgress() {
  const [state, setState] = useState<ProgressState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : defaultState;
    } catch {
      return defaultState;
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const addXP = useCallback((amount: number) => {
    setState(prev => {
      const newXP = Math.min(prev.totalXP + amount, MAX_XP);
      const badgeUnlocked = newXP >= MAX_XP;
      return {
        ...prev,
        totalXP: newXP,
        badgeUnlocked,
      };
    });
  }, []);

  const watchVideo = useCallback(() => {
    setState(prev => {
      if (prev.videoWatched) return prev;
      const newXP = Math.min(prev.totalXP + 5, MAX_XP);
      return {
        ...prev,
        videoWatched: true,
        totalXP: newXP,
        badgeUnlocked: newXP >= MAX_XP,
      };
    });
  }, []);

  const flipCard = useCallback((index: number) => {
    setState(prev => {
      const newFlipped = [...prev.cardsFlipped];
      if (newFlipped[index]) return prev;
      newFlipped[index] = true;
      
      const allFlipped = newFlipped.every(f => f);
      const alreadyGotXP = prev.cardsFlipped.filter(f => f).length >= 6;
      const newXP = allFlipped && !alreadyGotXP 
        ? Math.min(prev.totalXP + 5, MAX_XP) 
        : prev.totalXP;
      
      return {
        ...prev,
        cardsFlipped: newFlipped,
        totalXP: newXP,
        badgeUnlocked: newXP >= MAX_XP,
      };
    });
  }, []);

  const completeQuest = useCallback(() => {
    setState(prev => {
      if (prev.questCompleted) return prev;
      const newXP = Math.min(prev.totalXP + 15, MAX_XP);
      return {
        ...prev,
        questCompleted: true,
        totalXP: newXP,
        badgeUnlocked: newXP >= MAX_XP,
      };
    });
  }, []);

  const getPageReward = useCallback((page: 'video' | 'cards' | 'quest'): number => {
    switch (page) {
      case 'video': return state.videoWatched ? 0 : 5;
      case 'cards': return state.cardsFlipped.every(f => f) ? 0 : 5;
      case 'quest': return state.questCompleted ? 0 : 15;
      default: return 0;
    }
  }, [state]);

  return {
    ...state,
    maxXP: MAX_XP,
    addXP,
    watchVideo,
    flipCard,
    completeQuest,
    getPageReward,
  };
}
