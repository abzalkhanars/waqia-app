import React, { useMemo } from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { QuranStackParamList } from '@/navigation/types';
import { colors, spacing } from '@/theme';
import { AppText } from '@/components/AppText';
import { useQuran } from '@/hooks/useQuran';

type Props = NativeStackScreenProps<QuranStackParamList, 'SurahView'>;

export const SurahViewScreen: React.FC<Props> = ({ route, navigation }) => {
  const { surahNumber } = route.params;
  const { bySurah, chapters } = useQuran();
  const ayat = bySurah[surahNumber] || [];
  const surahName = useMemo(() => chapters.find((chapter) => chapter.number === surahNumber)?.englishName, [chapters, surahNumber]);

  return (
    <View style={styles.container}>
      <AppText weight="bold" size="xl">
        {surahNumber}. {surahName}
      </AppText>
      <FlatList
        data={ayat}
        keyExtractor={(item) => `${item.surah}-${item.ayah}`}
        renderItem={({ item }) => (
          <View style={styles.ayahRow}>
            <AppText weight="bold">{item.ayah}</AppText>
            <AppText style={{ marginLeft: spacing.md }}>{item.text}</AppText>
          </View>
        )}
        style={{ marginTop: spacing.lg }}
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
  ayahRow: {
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderColor: colors.border
  }
});
