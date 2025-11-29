import React, { useEffect, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { LessonsStackParamList } from '@/navigation/types';
import { colors, spacing } from '@/theme';
import { AppText } from '@/components/AppText';
import { supabase } from '@/services/supabase';
import { Profile } from '@/types';

 type Props = NativeStackScreenProps<LessonsStackParamList, 'BuddyProfile'>;

export const BuddyProfileScreen: React.FC<Props> = ({ route }) => {
  const { buddyId } = route.params;
  const [profile, setProfile] = useState<Profile | null>(null);

  useEffect(() => {
    const load = async () => {
      const { data } = await supabase.from('profiles').select('*').eq('id', buddyId).single();
      setProfile(data as Profile);
    };
    load();
  }, [buddyId]);

  if (!profile) {
    return (
      <View style={styles.container}>
        <AppText>Loading...</AppText>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <AppText weight="bold" size="xl">
        {profile.name}
      </AppText>
      <AppText muted>{profile.username}</AppText>
      <AppText style={{ marginTop: spacing.lg }}>Riwaya: {profile.riwaya}</AppText>
      <AppText style={{ marginTop: spacing.sm }}>Preferred Surahs: {profile.preferred_surahs?.join(', ')}</AppText>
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
