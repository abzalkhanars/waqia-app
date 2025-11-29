import React, { useMemo, useState } from 'react';
import { View, StyleSheet, FlatList, TextInput, TouchableOpacity } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { QuranStackParamList } from '@/navigation/types';
import { colors, spacing } from '@/theme';
import { AppText } from '@/components/AppText';
import { useQuran } from '@/hooks/useQuran';

const juzNumbers = Array.from({ length: 30 }, (_, index) => index + 1);

type Props = NativeStackScreenProps<QuranStackParamList, 'QuranHome'>;

export const QuranHomeScreen: React.FC<Props> = ({ navigation }) => {
  const { chapters } = useQuran();
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    if (!query) return chapters;
    return chapters.filter((chapter) => chapter.englishName.toLowerCase().includes(query.toLowerCase()));
  }, [chapters, query]);

  return (
    <View style={styles.container}>
      <AppText weight="bold" size="xl" style={{ marginBottom: spacing.lg }}>
        My Qur'an
      </AppText>
      <TextInput
        value={query}
        onChangeText={setQuery}
        placeholder="Search surah"
        placeholderTextColor={colors.textSecondary}
        style={styles.input}
      />
      <FlatList
        data={filtered}
        keyExtractor={(item) => String(item.number)}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('SurahView', { surahNumber: item.number })}
          >
            <AppText weight="bold">{item.number}. {item.englishName}</AppText>
            <AppText muted>{item.ayahCount} ayat</AppText>
          </TouchableOpacity>
        )}
        ListHeaderComponent={
          <View>
            <AppText weight="bold" size="lg" style={{ marginTop: spacing.xl }}>
              Browse Juz
            </AppText>
            <View style={styles.juzGrid}>
              {juzNumbers.map((juz) => (
                <TouchableOpacity
                  key={juz}
                  style={styles.juzChip}
                  onPress={() => navigation.navigate('JuzView', { juzNumber: juz })}
                >
                  <AppText weight="bold">{juz}</AppText>
                </TouchableOpacity>
              ))}
            </View>
            <AppText weight="bold" size="lg" style={{ marginTop: spacing.xl }}>
              Browse Surahs
            </AppText>
          </View>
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
    marginBottom: spacing.md
  },
  card: {
    padding: spacing.lg,
    borderRadius: 18,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.sm
  },
  juzGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginVertical: spacing.lg
  },
  juzChip: {
    width: 48,
    height: 48,
    borderRadius: 12,
    margin: spacing.xs,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center'
  }
});
