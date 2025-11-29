import React, { useEffect, useState } from 'react';
import { View, StyleSheet, FlatList, RefreshControl } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AnalyticsStackParamList } from '@/navigation/types';
import { colors, spacing } from '@/theme';
import { AppText } from '@/components/AppText';
import { AppButton } from '@/components/AppButton';
import { fetchAnalytics } from '@/services/analytics';
import { useAuthStore } from '@/store/useAuthStore';
import { useAnalyticsStore } from '@/store/useAnalyticsStore';

 type Props = NativeStackScreenProps<AnalyticsStackParamList, 'AnalyticsDashboard'>;

const statKeys = [
  { key: 'daily_goal', label: 'Daily Goal' },
  { key: 'streak', label: 'Streak' },
  { key: 'tested_today', label: 'Ayat Tested' },
  { key: 'mistakes_today', label: 'Mistakes' },
  { key: 'correct_percentage', label: 'Accuracy %' }
] as const;

export const AnalyticsDashboardScreen: React.FC<Props> = ({ navigation }) => {
  const { session } = useAuthStore();
  const { analytics, setAnalytics } = useAnalyticsStore();
  const [refreshing, setRefreshing] = useState(false);

  const load = async () => {
    if (!session?.user?.id) return;
    setRefreshing(true);
    const data = await fetchAnalytics(session.user.id);
    if (data) setAnalytics(data);
    setRefreshing(false);
  };

  useEffect(() => {
    load();
  }, []);

  const stats = statKeys.map((item) => ({ label: item.label, value: (analytics as any)?.[item.key] ?? 0 }));

  return (
    <FlatList
      style={styles.container}
      data={stats}
      keyExtractor={(item) => item.label}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={load} tintColor={colors.accent} />}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <AppText muted>{item.label}</AppText>
          <AppText weight="bold" size="lg">
            {item.value}
          </AppText>
        </View>
      )}
      ListHeaderComponent={
        <View>
          <AppText weight="bold" size="xl" style={{ marginBottom: spacing.md }}>
            Performance Snapshot
          </AppText>
          <AppButton label="Set Daily Goal" onPress={() => navigation.navigate('SetDailyGoal')} style={{ marginBottom: spacing.lg }} />
        </View>
      }
    />
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.xl
  },
  card: {
    padding: spacing.lg,
    borderRadius: 18,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.sm
  }
});
