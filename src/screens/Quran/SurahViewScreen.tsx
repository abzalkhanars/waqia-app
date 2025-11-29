import React, { useMemo, useState } from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import Slider from '@react-native-community/slider';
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
  const [fontSize, setFontSize] = useState(22);

  return (
    <View style={styles.container}>
      <AppText weight="bold" size="xl">
        {surahNumber}. {surahName}
      </AppText>
      <View style={styles.sliderRow}>
        <AppText muted size="sm">
          Размер текста
        </AppText>
        <AppText weight="bold" size="md">
          {Math.round(fontSize)}px
        </AppText>
      </View>
      <Slider
        style={{ width: '100%', height: 40 }}
        minimumValue={18}
        maximumValue={102}
        step={1}
        minimumTrackTintColor={colors.accent}
        maximumTrackTintColor={colors.border}
        thumbTintColor={colors.accent}
        value={fontSize}
        onValueChange={setFontSize}
      />
      <FlatList
        data={ayat}
        keyExtractor={(item) => `${item.surah}-${item.ayah}`}
        renderItem={({ item }) => (
          <View style={styles.ayahRow}>
            <AppText weight="bold">{item.ayah}</AppText>
            <AppText style={{ marginLeft: spacing.md, fontSize, fontFamily: 'Amiri_400Regular' }}>
              {item.text}
            </AppText>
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
  sliderRow: {
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  ayahRow: {
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderColor: colors.border
  }
});
