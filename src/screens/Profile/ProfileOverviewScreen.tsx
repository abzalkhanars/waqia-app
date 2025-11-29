import React, { useCallback } from 'react';
import { View, StyleSheet, ScrollView, RefreshControl, Alert } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useFocusEffect } from '@react-navigation/native';
import { TesterStackParamList } from '@/navigation/types';
import { colors, spacing } from '@/theme';
import { AppText } from '@/components/AppText';
import { AppButton } from '@/components/AppButton';
import { Avatar } from '@/components/Avatar';
import { useAuthStore } from '@/store/useAuthStore';
import { fetchProfile } from '@/services/profile';
import { supabase } from '@/services/supabase';
import { Profile } from '@/types';

const fieldPairs: { key: keyof Profile; label: string }[] = [
  { key: 'username', label: 'Username' },
  { key: 'phone', label: 'Phone' },
  { key: 'gender', label: 'Gender' },
  { key: 'riwaya', label: 'Riwaya' }
];

type Props = NativeStackScreenProps<TesterStackParamList, 'ProfileOverview'>;

export const ProfileOverviewScreen: React.FC<Props> = ({ navigation }) => {
  const { profile, session, setProfile } = useAuthStore();
  const [refreshing, setRefreshing] = React.useState(false);

  const reload = useCallback(async () => {
    if (!session?.user?.id) return;
    setRefreshing(true);
    const latest = await fetchProfile(session.user.id);
    if (latest) setProfile(latest);
    setRefreshing(false);
  }, [session?.user?.id, setProfile]);

  useFocusEffect(
    useCallback(() => {
      reload();
    }, [reload])
  );

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  const formattedSurahs = profile?.preferred_surahs?.join(', ') || '---';

  return (
    <ScrollView style={styles.container} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={reload} tintColor={colors.accent} />}>
      <View style={{ alignItems: 'center', marginBottom: spacing.xl }}>
        <Avatar uri={profile?.avatar_url} fallback={profile?.name || profile?.username || 'User'} size={96} />
        <AppText weight="bold" size="xl" style={{ marginTop: spacing.md }}>
          {profile?.name || 'New Hafidh'}
        </AppText>
        <AppText muted>{profile?.email}</AppText>
      </View>
      {fieldPairs.map((field) => (
        <View key={field.key as string} style={styles.fieldRow}>
          <AppText muted>{field.label}</AppText>
          <AppText weight="bold">{(profile as any)?.[field.key] || '---'}</AppText>
        </View>
      ))}
      <View style={styles.fieldRow}>
        <AppText muted>Preferred Surahs</AppText>
        <AppText weight="bold">{formattedSurahs}</AppText>
      </View>
      <AppButton label="Edit Profile" onPress={() => navigation.navigate('EditProfile')} style={{ marginTop: spacing.lg }} />
      <AppButton label="Sign out" onPress={handleLogout} variant="secondary" style={{ marginTop: spacing.md }} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.xl
  },
  fieldRow: {
    marginBottom: spacing.lg
  }
});
