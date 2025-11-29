import React from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { QuranStackParamList } from '@/navigation/types';
import { colors, spacing } from '@/theme';
import { AppText } from '@/components/AppText';
import { useQuran } from '@/hooks/useQuran';

type Props = NativeStackScreenProps<QuranStackParamList, 'JuzView'>;

export const JuzViewScreen: React.FC<Props> = ({ route }) => {
  const { juzNumber } = route.params;
  const { byJuz } = useQuran();
  const ayat = byJuz[juzNumber] || [];

  return (
    <View style={styles.container}>
      <AppText weight="bold" size="xl">
        Juz {juzNumber}
      </AppText>
      <FlatList
        data={ayat}
        keyExtractor={(item) => `${item.surah}-${item.ayah}`}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <AppText weight="bold">
              {item.surah}:{item.ayah}
            </AppText>
            <AppText style={{ marginLeft: spacing.md, fontFamily: 'Amiri_400Regular', fontSize: 20 }}>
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
  row: {
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderColor: colors.border
  }
});
