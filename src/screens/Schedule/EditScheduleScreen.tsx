import React, { useState } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { colors, spacing } from '@/theme';
import { AppText } from '@/components/AppText';
import { ScheduleGrid } from '@/components/ScheduleGrid';
import { AppButton } from '@/components/AppButton';
import { useScheduleStore } from '@/store/useScheduleStore';
import { useAuthStore } from '@/store/useAuthStore';
import { upsertSchedule } from '@/services/schedule';
import { LessonsStackParamList } from '@/navigation/types';

 type Props = NativeStackScreenProps<LessonsStackParamList, 'EditSchedule'>;

export const EditScheduleScreen: React.FC<Props> = ({ navigation }) => {
  const { schedule, setSchedule } = useScheduleStore();
  const { session } = useAuthStore();
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    if (!session?.user?.id) return;
    setSaving(true);
    try {
      await upsertSchedule(session.user.id, schedule);
      Alert.alert('Saved', 'Schedule updated');
      navigation.goBack();
    } catch (error: any) {
      Alert.alert('Error', error.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <View style={styles.container}>
      <AppText weight="bold" size="lg" style={{ marginBottom: spacing.lg }}>
        Tap slots to toggle availability
      </AppText>
      <ScheduleGrid schedule={schedule} editable onChange={setSchedule} />
      <AppButton label="Save" onPress={handleSave} loading={saving} style={{ marginTop: spacing.xl }} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.xl
  }
});
