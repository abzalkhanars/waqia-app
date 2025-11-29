import { create } from 'zustand';
import { ScheduleMatrix } from '@/types';
import { defaultSchedule } from '@/services/schedule';

interface ScheduleState {
  schedule: ScheduleMatrix;
  setSchedule: (schedule: ScheduleMatrix) => void;
}

export const useScheduleStore = create<ScheduleState>((set) => ({
  schedule: defaultSchedule(),
  setSchedule: (schedule) => set({ schedule })
}));
