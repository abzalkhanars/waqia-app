import React, { useState } from 'react';
import { View, StyleSheet, TextInput, Alert, ScrollView } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { TesterStackParamList } from '@/navigation/types';
import { colors, spacing } from '@/theme';
import { AppText } from '@/components/AppText';
import { AppButton } from '@/components/AppButton';
import { Avatar } from '@/components/Avatar';
import { useAuthStore } from '@/store/useAuthStore';
import { upsertProfile, uploadAvatar } from '@/services/profile';
import { Profile } from '@/types';

const textInputStyle = {
  borderRadius: 14,
  borderWidth: 1,
  borderColor: colors.border,
  padding: spacing.md,
  color: colors.textPrimary,
  marginBottom: spacing.md,
  backgroundColor: colors.card
};

const stringFields: { key: keyof Profile | 'preferred_surahs'; label: string; placeholder: string }[] = [
  { key: 'name', label: 'Name', placeholder: 'Enter your name' },
  { key: 'username', label: 'Username', placeholder: 'unique handle' },
  { key: 'phone', label: 'Phone', placeholder: '+1 555 555 5555' },
  { key: 'gender', label: 'Gender', placeholder: 'male/female' },
  { key: 'riwaya', label: 'Riwaya', placeholder: 'Hafs, Warsh...' },
  { key: 'preferred_surahs', label: 'Preferred Surahs (comma separated)', placeholder: 'Al-Baqarah, Yaseen' }
];

type Props = NativeStackScreenProps<TesterStackParamList, 'EditProfile'>;

export const EditProfileScreen: React.FC<Props> = ({ navigation }) => {
  const { profile, session, setProfile } = useAuthStore();
  const [form, setForm] = useState({ ...profile });
  const [avatarUri, setAvatarUri] = useState<string | undefined>(profile?.avatar_url);
  const [saving, setSaving] = useState(false);

  const handleChange = (key: string, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handlePickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ImagePicker.MediaTypeOptions.Images, quality: 0.7 });
    if (!result.canceled) {
      setAvatarUri(result.assets[0].uri);
    }
  };

  const handleSave = async () => {
    if (!session?.user?.id) return;
    setSaving(true);
    let avatar_url = avatarUri;
    if (avatarUri && !avatarUri.startsWith('http')) {
      avatar_url = await uploadAvatar(avatarUri, session.user.id);
    }
    const payload = {
      ...form,
      id: session.user.id,
      email: session.user.email,
      preferred_surahs: typeof form?.preferred_surahs === 'string'
        ? (form?.preferred_surahs as unknown as string)
        : form?.preferred_surahs,
      avatar_url
    } as any;
    if (typeof payload.preferred_surahs === 'string') {
      payload.preferred_surahs = payload.preferred_surahs
        .split(',')
        .map((entry: string) => entry.trim())
        .filter(Boolean);
    }
    try {
      const updated = await upsertProfile(payload);
      if (updated) setProfile(updated);
      Alert.alert('Saved', 'Profile updated successfully');
      navigation.goBack();
    } catch (error: any) {
      Alert.alert('Failed to update', error.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={{ alignItems: 'center', marginBottom: spacing.lg }}>
        <Avatar uri={avatarUri} fallback={form?.name} size={96} />
        <AppButton label="Change photo" onPress={handlePickImage} variant="secondary" style={{ marginTop: spacing.sm }} />
      </View>
      {stringFields.map((field) => (
        <View key={field.key as string} style={{ marginBottom: spacing.sm }}>
          <AppText muted style={{ marginBottom: spacing.xs }}>
            {field.label}
          </AppText>
          <TextInput
            value={
              Array.isArray((form as any)?.[field.key])
                ? (form as any)?.[field.key]?.join(', ')
                : ((form as any)?.[field.key] as string) ?? ''
            }
            placeholder={field.placeholder}
            placeholderTextColor={colors.textSecondary}
            onChangeText={(text) => handleChange(field.key as string, text)}
            style={textInputStyle}
          />
        </View>
      ))}
      <AppButton label="Save" onPress={handleSave} loading={saving} style={{ marginTop: spacing.lg }} />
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
