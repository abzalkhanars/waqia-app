import { create } from 'zustand';
import { QuranAyah, TesterMode, TesterState, TesterAnswer } from '@/types';

interface State extends TesterState {
  setMode: (mode: TesterMode) => void;
  setSurahRange: (start: number, end: number) => void;
  setJuzRange: (start: number, end: number) => void;
  setCurrentAyah: (ayah?: QuranAyah) => void;
  addAnswer: (answer: TesterAnswer) => void;
  resetAnswers: () => void;
  setPool: (pool: QuranAyah[]) => void;
}

export const useTesterStore = create<State>((set) => ({
  mode: 'surah',
  startSurah: 1,
  endSurah: 1,
  startJuz: 1,
  endJuz: 1,
  answers: [],
  setMode: (mode) => set({ mode }),
  setSurahRange: (start, end) => set({ startSurah: start, endSurah: end }),
  setJuzRange: (start, end) => set({ startJuz: start, endJuz: end }),
  setCurrentAyah: (currentAyah) => set({ currentAyah }),
  addAnswer: (answer) => set((state) => ({ answers: [...state.answers, answer] })),
  resetAnswers: () => set({ answers: [] }),
  setPool: (pool) => set({ pool })
}));
