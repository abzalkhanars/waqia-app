import React, { useState } from 'react';
import { View, StyleSheet, TextInput, FlatList, TouchableOpacity, Alert } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { LessonsStackParamList } from '@/navigation/types';
import { colors, spacing } from '@/theme';
import { AppText } from '@/components/AppText';
import { searchProfiles, addBuddy } from '@/services/buddies';
import { Profile } from '@/types';
import { useAuthStore } from '@/store/useAuthStore';
import { AppButton } from '@/components/AppButton';

 type Props = NativeStackScreenProps<LessonsStackParamList, 'AddBuddy'>;

export const AddBuddyScreen: React.FC<Props> = ({ navigation }) => {
  const { session } = useAuthStore();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!query.trim()) return;
    setLoading(true);
    const data = await searchProfiles(query);
    setResults(data.filter((profile) => profile.id !== session?.user?.id));
    setLoading(false);
  };

  const handleAdd = async (buddyId: string) => {
    if (!session?.user?.id) return;
    await addBuddy(session.user.id, buddyId);
    Alert.alert('Buddy added');
    navigation.navigate('LessonsHome');
  };

  return (
    <View style={styles.container}>
      <TextInput
        value={query}
        onChangeText={setQuery}
        placeholder="Search username"
        placeholderTextColor={colors.textSecondary}
        style={styles.input}
        onSubmitEditing={handleSearch}
      />
      <AppButton label="Search" onPress={handleSearch} loading={loading} />
      <FlatList
        data={results}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card} onPress={() => handleAdd(item.id)}>
            <AppText weight="bold">{item.username || item.name}</AppText>
            <AppText muted>{item.email}</AppText>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          !loading && (
            <AppText muted style={{ marginTop: spacing.xl }}>
              Start searching to find a partner.
            </AppText>
          )
        }
      />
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
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    color: colors.textPrimary,
    backgroundColor: colors.card,
    marginBottom: spacing.lg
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
