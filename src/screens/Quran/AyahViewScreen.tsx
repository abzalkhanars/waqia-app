import React from 'react';
import { View, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { QuranStackParamList } from '@/navigation/types';
import { colors, spacing } from '@/theme';
import { AppText } from '@/components/AppText';
import { useQuran } from '@/hooks/useQuran';

type Props = NativeStackScreenProps<QuranStackParamList, 'AyahView'>;

export const AyahViewScreen: React.FC<Props> = ({ route }) => {
  const { surahNumber, ayahNumber } = route.params;
  const { bySurah } = useQuran();
  const ayah = bySurah[surahNumber]?.find((entry) => entry.ayah === ayahNumber);

  if (!ayah) {
    return (
      <View style={styles.container}>
        <AppText>Ayah not found.</AppText>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <AppText weight="bold" size="xl">
        Surah {surahNumber} • Ayah {ayahNumber}
      </AppText>
      <AppText style={{ marginTop: spacing.lg, fontFamily: 'Amiri_400Regular', fontSize: 22 }}>
        {ayah.text}
      </AppText>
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
