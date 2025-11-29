import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ScrollView, RefreshControl } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { colors, spacing } from '@/theme';
import { AppText } from '@/components/AppText';
import { AppButton } from '@/components/AppButton';
import { ScheduleGrid } from '@/components/ScheduleGrid';
import { useScheduleStore } from '@/store/useScheduleStore';
import { fetchSchedule } from '@/services/schedule';
import { useAuthStore } from '@/store/useAuthStore';
import { LessonsStackParamList } from '@/navigation/types';

 type Props = NativeStackScreenProps<LessonsStackParamList, 'MySchedule'>;

export const MyScheduleScreen: React.FC<Props> = ({ navigation }) => {
  const { session } = useAuthStore();
  const { schedule, setSchedule } = useScheduleStore();
  const [loading, setLoading] = useState(false);

  const load = async () => {
    if (!session?.user?.id) return;
    setLoading(true);
    const data = await fetchSchedule(session.user.id);
    setSchedule(data);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, [session?.user?.id]);

  return (
    <ScrollView style={styles.container} refreshControl={<RefreshControl refreshing={loading} onRefresh={load} tintColor={colors.accent} />}>
      <AppText weight="bold" size="xl" style={{ marginBottom: spacing.lg }}>
        Weekly Availability
      </AppText>
      <ScheduleGrid schedule={schedule} />
      <AppButton label="Edit Schedule" onPress={() => navigation.navigate('EditSchedule')} style={{ marginTop: spacing.xl }} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.xl
  }
});
