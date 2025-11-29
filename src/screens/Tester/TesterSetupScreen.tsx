import React, { useMemo, useState } from 'react';
import { View, StyleSheet, TextInput, Alert } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { TesterStackParamList } from '@/navigation/types';
import { colors, spacing } from '@/theme';
import { AppText } from '@/components/AppText';
import { AppButton } from '@/components/AppButton';
import { useTesterStore } from '@/store/useTesterStore';
import { useQuran } from '@/hooks/useQuran';
import { QuranAyah } from '@/types';

const sharedInputProps = {
  style: {
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    color: colors.textPrimary,
    backgroundColor: colors.card,
    marginBottom: spacing.md,
    textAlign: 'center' as const
  },
  keyboardType: 'number-pad' as const
};

type Props = NativeStackScreenProps<TesterStackParamList, 'TesterSetup'>;

export const TesterSetupScreen: React.FC<Props> = ({ navigation }) => {
  const { ayat, chapters } = useQuran();
  const tester = useTesterStore();
  const [mode, setMode] = useState(tester.mode);
  const [startSurah, setStartSurah] = useState(String(tester.startSurah));
  const [endSurah, setEndSurah] = useState(String(tester.endSurah));
  const [startJuz, setStartJuz] = useState(String(tester.startJuz));
  const [endJuz, setEndJuz] = useState(String(tester.endJuz));

  const handleModeChange = (nextMode: 'surah' | 'juz') => {
    tester.setMode(nextMode);
    setMode(nextMode);
  };

  const filteredChapters = useMemo(
    () => chapters.slice(0).sort((a, b) => a.number - b.number),
    [chapters]
  );

  const buildPool = (): QuranAyah[] => {
    if (mode === 'surah') {
      const start = Number(startSurah);
      const end = Number(endSurah);
      tester.setSurahRange(start, end);
      return ayat.filter((ayah) => ayah.surah >= start && ayah.surah <= end);
    }
    const start = Number(startJuz);
    const end = Number(endJuz);
    tester.setJuzRange(start, end);
    return ayat.filter((ayah) => (ayah.juz ?? 0) >= start && (ayah.juz ?? 0) <= end);
  };

  const handleBegin = () => {
    const pool = buildPool();
    if (pool.length === 0) {
      return Alert.alert('No ayat', 'Adjust your range to include ayat.');
    }
    const sorted = pool.sort((a, b) => {
      if (a.surah === b.surah) return a.ayah - b.ayah;
      return a.surah - b.surah;
    });
    tester.setPool(sorted);
    tester.resetAnswers();
    tester.setCurrentAyah(pool[Math.floor(Math.random() * pool.length)]);
    navigation.navigate('TesterRunning');
  };

  const rangeLabel = mode === 'surah' ? 'Surah #' : 'Juz #';

  return (
    <View style={styles.container}>
      <AppText weight="bold" size="xl" style={{ marginBottom: spacing.lg }}>
        Configure Test Range
      </AppText>
      <View style={styles.segment}>
        <AppButton
          label="Surah"
          onPress={() => handleModeChange('surah')}
          variant={mode === 'surah' ? 'primary' : 'ghost'}
          style={styles.segmentButton}
        />
        <AppButton
          label="Juz"
          onPress={() => handleModeChange('juz')}
          variant={mode === 'juz' ? 'primary' : 'ghost'}
          style={styles.segmentButton}
        />
      </View>
      <AppText weight="bold" style={{ marginBottom: spacing.sm }}>
        {rangeLabel} Start
      </AppText>
      <TextInput
        value={mode === 'surah' ? startSurah : startJuz}
        onChangeText={mode === 'surah' ? setStartSurah : setStartJuz}
        placeholder="1"
        placeholderTextColor={colors.textSecondary}
        {...sharedInputProps}
      />
      <AppText weight="bold" style={{ marginBottom: spacing.sm }}>
        {rangeLabel} End
      </AppText>
      <TextInput
        value={mode === 'surah' ? endSurah : endJuz}
        onChangeText={mode === 'surah' ? setEndSurah : setEndJuz}
        placeholder="3"
        placeholderTextColor={colors.textSecondary}
        {...sharedInputProps}
      />
      <AppText muted style={{ marginBottom: spacing.xl }}>
        {mode === 'surah'
          ? 'Pick any two surah numbers between 1–114'
          : 'Pick juz numbers between 1–30'}
      </AppText>
      <AppButton label="Begin Test" onPress={handleBegin} />
      <AppButton label="Profile" variant="secondary" onPress={() => navigation.navigate('ProfileOverview')} style={{ marginTop: spacing.md }} />
      <AppText weight="bold" size="lg" style={{ marginVertical: spacing.xl }}>
        Surahs Reference
      </AppText>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
        {filteredChapters.map((chapter) => (
          <View key={chapter.number} style={styles.chip}>
            <AppText size="xs" weight="bold">
              {chapter.number}. {chapter.englishName || chapter.name}
            </AppText>
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.xl
  },
  segment: {
    flexDirection: 'row',
    marginBottom: spacing.xl
  },
  segmentButton: {
    flex: 1,
    marginRight: spacing.sm
  },
  chip: {
    padding: spacing.xs,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    margin: spacing.xs
  }
});
