import React from 'react';
import { View, ActivityIndicator } from 'react-native';
import { NavigationContainer, DarkTheme, Theme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/theme';
import { useSupabaseSession } from '@/hooks/useSupabaseSession';
import { useAuthStore } from '@/store/useAuthStore';
import { OnboardingScreen } from '@/screens/Onboarding/OnboardingScreen';
import { AuthScreen } from '@/screens/Auth/AuthScreen';
import { TesterSetupScreen } from '@/screens/Tester/TesterSetupScreen';
import { TesterRunningScreen } from '@/screens/Tester/TesterRunningScreen';
import { TesterResultScreen } from '@/screens/Tester/TesterResultScreen';
import { QuranHomeScreen } from '@/screens/Quran/QuranHomeScreen';
import { SurahViewScreen } from '@/screens/Quran/SurahViewScreen';
import { JuzViewScreen } from '@/screens/Quran/JuzViewScreen';
import { AyahViewScreen } from '@/screens/Quran/AyahViewScreen';
import { LessonsHomeScreen } from '@/screens/Lessons/LessonsHomeScreen';
import { AddBuddyScreen } from '@/screens/Lessons/AddBuddyScreen';
import { BuddyProfileScreen } from '@/screens/Lessons/BuddyProfileScreen';
import { MistakesListScreen } from '@/screens/Mistakes/MistakesListScreen';
import { MistakeDetailsScreen } from '@/screens/Mistakes/MistakeDetailsScreen';
import { MistakeRetestScreen } from '@/screens/Mistakes/MistakeRetestScreen';
import { AnalyticsDashboardScreen } from '@/screens/Analytics/AnalyticsDashboardScreen';
import { SetDailyGoalScreen } from '@/screens/Analytics/SetDailyGoalScreen';
import { ProfileOverviewScreen } from '@/screens/Profile/ProfileOverviewScreen';
import { EditProfileScreen } from '@/screens/Profile/EditProfileScreen';
import { MyScheduleScreen } from '@/screens/Schedule/MyScheduleScreen';
import { EditScheduleScreen } from '@/screens/Schedule/EditScheduleScreen';
import {
  AuthStackParamList,
  TesterStackParamList,
  QuranStackParamList,
  LessonsStackParamList,
  MistakesStackParamList,
  AnalyticsStackParamList
} from './types';

const AuthStack = createNativeStackNavigator<AuthStackParamList>();
const TesterStack = createNativeStackNavigator<TesterStackParamList>();
const QuranStack = createNativeStackNavigator<QuranStackParamList>();
const LessonsStack = createNativeStackNavigator<LessonsStackParamList>();
const MistakesStack = createNativeStackNavigator<MistakesStackParamList>();
const AnalyticsStack = createNativeStackNavigator<AnalyticsStackParamList>();
const Tabs = createBottomTabNavigator();

const navigationTheme: Theme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: colors.background,
    card: colors.background,
    text: colors.textPrimary,
    primary: colors.accent,
    border: colors.border
  }
};

const defaultScreenOptions = {
  headerStyle: { backgroundColor: colors.background },
  headerTintColor: colors.textPrimary
};

const AuthNavigator = () => (
  <AuthStack.Navigator screenOptions={{ ...defaultScreenOptions, animation: 'fade' }}>
    <AuthStack.Screen name="Onboarding" component={OnboardingScreen} options={{ headerShown: false }} />
    <AuthStack.Screen name="Auth" component={AuthScreen} options={{ title: 'Sign In' }} />
  </AuthStack.Navigator>
);

const TesterNavigator = () => (
  <TesterStack.Navigator screenOptions={defaultScreenOptions}>
    <TesterStack.Screen name="TesterSetup" component={TesterSetupScreen} options={{ title: 'Tester' }} />
    <TesterStack.Screen name="TesterRunning" component={TesterRunningScreen} options={{ title: 'Running Test' }} />
    <TesterStack.Screen name="TesterResult" component={TesterResultScreen} options={{ title: 'Results' }} />
    <TesterStack.Screen name="ProfileOverview" component={ProfileOverviewScreen} options={{ title: 'My Profile' }} />
    <TesterStack.Screen name="EditProfile" component={EditProfileScreen} options={{ title: 'Edit Profile' }} />
  </TesterStack.Navigator>
);

const QuranNavigator = () => (
  <QuranStack.Navigator screenOptions={defaultScreenOptions}>
    <QuranStack.Screen name="QuranHome" component={QuranHomeScreen} options={{ title: 'My Qur\'an' }} />
    <QuranStack.Screen name="SurahView" component={SurahViewScreen} options={{ title: 'Surah' }} />
    <QuranStack.Screen name="JuzView" component={JuzViewScreen} options={{ title: 'Juz' }} />
    <QuranStack.Screen name="AyahView" component={AyahViewScreen} options={{ title: 'Ayah' }} />
  </QuranStack.Navigator>
);

const LessonsNavigator = () => (
  <LessonsStack.Navigator screenOptions={defaultScreenOptions}>
    <LessonsStack.Screen name="LessonsHome" component={LessonsHomeScreen} options={{ title: 'Lessons' }} />
    <LessonsStack.Screen name="AddBuddy" component={AddBuddyScreen} options={{ title: 'Add Buddy' }} />
    <LessonsStack.Screen name="BuddyProfile" component={BuddyProfileScreen} options={{ title: 'Buddy Profile' }} />
    <LessonsStack.Screen name="MySchedule" component={MyScheduleScreen} options={{ title: 'Schedule' }} />
    <LessonsStack.Screen name="EditSchedule" component={EditScheduleScreen} options={{ title: 'Edit Schedule' }} />
  </LessonsStack.Navigator>
);

const MistakesNavigator = () => (
  <MistakesStack.Navigator screenOptions={defaultScreenOptions}>
    <MistakesStack.Screen name="MistakesList" component={MistakesListScreen} options={{ title: 'Mistakes' }} />
    <MistakesStack.Screen name="MistakeDetails" component={MistakeDetailsScreen} options={{ title: 'Details' }} />
    <MistakesStack.Screen name="MistakeRetest" component={MistakeRetestScreen} options={{ title: 'Re-test' }} />
  </MistakesStack.Navigator>
);

const AnalyticsNavigator = () => (
  <AnalyticsStack.Navigator screenOptions={defaultScreenOptions}>
    <AnalyticsStack.Screen name="AnalyticsDashboard" component={AnalyticsDashboardScreen} options={{ title: 'Analytics' }} />
    <AnalyticsStack.Screen name="SetDailyGoal" component={SetDailyGoalScreen} options={{ title: 'Daily Goal' }} />
  </AnalyticsStack.Navigator>
);

const TabNavigator = () => (
  <Tabs.Navigator
    screenOptions={({ route }) => ({
      headerShown: false,
      tabBarStyle: { backgroundColor: colors.card, borderTopColor: colors.border },
      tabBarActiveTintColor: colors.accent,
      tabBarInactiveTintColor: colors.textSecondary,
      tabBarIcon: ({ color, size }) => {
        const icon =
          route.name === 'Tester'
            ? 'book-outline'
            : route.name === 'Quran'
            ? 'library-outline'
            : route.name === 'Lessons'
            ? 'people-outline'
            : route.name === 'Mistakes'
            ? 'alert-circle-outline'
            : 'stats-chart-outline';
        return <Ionicons name={icon as any} size={size} color={color} />;
      }
    })}
  >
    <Tabs.Screen name="Tester" component={TesterNavigator} />
    <Tabs.Screen name="Quran" component={QuranNavigator} />
    <Tabs.Screen name="Lessons" component={LessonsNavigator} />
    <Tabs.Screen name="Mistakes" component={MistakesNavigator} />
    <Tabs.Screen name="Analytics" component={AnalyticsNavigator} />
  </Tabs.Navigator>
);

const LoadingView = () => (
  <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background }}>
    <ActivityIndicator color={colors.accent} />
  </View>
);

export const AppNavigator = () => {
  useSupabaseSession();
  const { session, loading } = useAuthStore();

  return (
    <NavigationContainer theme={navigationTheme}>
      {loading ? <LoadingView /> : session ? <TabNavigator /> : <AuthNavigator />}
    </NavigationContainer>
  );
};
