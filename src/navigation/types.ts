export type AuthStackParamList = {
  Onboarding: undefined;
  Auth: undefined;
};

export type TesterStackParamList = {
  TesterSetup: undefined;
  TesterRunning: undefined;
  TesterResult: undefined;
  ProfileOverview: undefined;
  EditProfile: undefined;
};

export type QuranStackParamList = {
  QuranHome: undefined;
  SurahView: { surahNumber: number; initialAyah?: number; fromTester?: boolean };
  JuzView: { juzNumber: number };
  AyahView: { surahNumber: number; ayahNumber: number };
};

export type LessonsStackParamList = {
  LessonsHome: undefined;
  AddBuddy: undefined;
  BuddyProfile: { buddyId: string };
  MySchedule: undefined;
  EditSchedule: undefined;
};

export type MistakesStackParamList = {
  MistakesList: undefined;
  MistakeDetails: { surah: string };
  MistakeRetest: { surah: string };
};

export type AnalyticsStackParamList = {
  AnalyticsDashboard: undefined;
  SetDailyGoal: undefined;
};
