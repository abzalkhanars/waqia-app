import React, { useEffect, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { LessonsStackParamList } from '@/navigation/types';
import { colors, spacing } from '@/theme';
import { AppText } from '@/components/AppText';
import { AppButton } from '@/components/AppButton';
import { Buddy } from '@/types';
import { fetchBuddy } from '@/services/buddies';
import { useAuthStore } from '@/store/useAuthStore';

 type Props = NativeStackScreenProps<LessonsStackParamList, 'LessonsHome'>;

export const LessonsHomeScreen: React.FC<Props> = ({ navigation }) => {
  const { session } = useAuthStore();
  const [buddy, setBuddy] = useState<Buddy | null>(null);

  useEffect(() => {
    const load = async () => {
      if (!session?.user?.id) return;
      const data = await fetchBuddy(session.user.id);
      setBuddy(data);
    };
    load();
  }, [session?.user?.id]);

  if (!buddy) {
    return (
      <View style={styles.container}>
        <AppText weight="bold" size="xl">
          No Buddy Linked
        </AppText>
        <AppText muted style={{ marginVertical: spacing.md }}>
          Invite a recitation partner to unlock shared lessons and accountability.
        </AppText>
        <AppButton label="Add Buddy" onPress={() => navigation.navigate('AddBuddy')} />
        <AppButton label="My Schedule" variant="secondary" onPress={() => navigation.navigate('MySchedule')} style={{ marginTop: spacing.md }} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <AppText weight="bold" size="xl">
        Buddy Sessions
      </AppText>
      <AppText style={{ marginVertical: spacing.md }}>
        {buddy.buddy_profile?.name || 'Partner'} ({buddy.buddy_profile?.username})
      </AppText>
      <AppButton label="View Buddy" onPress={() => navigation.navigate('BuddyProfile', { buddyId: buddy.buddy_id })} />
      <AppButton label="My Schedule" variant="secondary" onPress={() => navigation.navigate('MySchedule')} style={{ marginTop: spacing.md }} />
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
