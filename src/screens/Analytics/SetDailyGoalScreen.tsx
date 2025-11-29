import React, { useState } from 'react';
import { View, StyleSheet, TextInput, Alert } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AnalyticsStackParamList } from '@/navigation/types';
import { colors, spacing } from '@/theme';
import { AppText } from '@/components/AppText';
import { AppButton } from '@/components/AppButton';
import { useAuthStore } from '@/store/useAuthStore';
import { useAnalyticsStore } from '@/store/useAnalyticsStore';
import { upsertAnalytics } from '@/services/analytics';

 type Props = NativeStackScreenProps<AnalyticsStackParamList, 'SetDailyGoal'>;

export const SetDailyGoalScreen: React.FC<Props> = ({ navigation }) => {
  const { session } = useAuthStore();
  const { analytics, setAnalytics } = useAnalyticsStore();
  const [goal, setGoal] = useState(String(analytics?.daily_goal ?? 10));
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    if (!session?.user?.id) return;
    setSaving(true);
    const payload = {
      user_id: session.user.id,
      daily_goal: Number(goal),
      streak: analytics?.streak ?? 0,
      tested_today: analytics?.tested_today ?? 0,
      mistakes_today: analytics?.mistakes_today ?? 0,
      correct_percentage: analytics?.correct_percentage ?? 0,
      surahs_completed: analytics?.surahs_completed ?? 0,
      history: analytics?.history ?? []
    };
    await upsertAnalytics(payload);
    setAnalytics({ ...(analytics || {}), ...payload });
    setSaving(false);
    Alert.alert('Saved', 'Daily goal updated');
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <AppText muted>How many ayat per day?</AppText>
      <TextInput
        value={goal}
        onChangeText={setGoal}
        keyboardType="number-pad"
        style={styles.input}
        placeholder="20"
        placeholderTextColor={colors.textSecondary}
      />
      <AppButton label="Save Goal" onPress={handleSave} loading={saving} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.xl
  },
  input: {
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    color: colors.textPrimary,
    marginVertical: spacing.lg,
    backgroundColor: colors.card
  }
});
