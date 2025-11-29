import React, { useEffect, useState } from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MistakesStackParamList } from '@/navigation/types';
import { colors, spacing } from '@/theme';
import { AppText } from '@/components/AppText';
import { AppButton } from '@/components/AppButton';
import { useAuthStore } from '@/store/useAuthStore';
import { fetchMistakes } from '@/services/mistakes';
import { Mistake } from '@/types';

 type Props = NativeStackScreenProps<MistakesStackParamList, 'MistakeDetails'>;

export const MistakeDetailsScreen: React.FC<Props> = ({ route, navigation }) => {
  const { surah } = route.params;
  const { session } = useAuthStore();
  const [mistakes, setMistakes] = useState<Mistake[]>([]);

  useEffect(() => {
    const load = async () => {
      if (!session?.user?.id) return;
      const data = await fetchMistakes(session.user.id);
      setMistakes(data.filter((mistake) => mistake.surah === surah));
    };
    load();
  }, [session?.user?.id, surah]);

  return (
    <View style={styles.container}>
      <AppText weight="bold" size="xl">
        {surah}
      </AppText>
      <FlatList
        data={mistakes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.mistakeRow}>
            <AppText weight="bold">Ayah {item.ayah_number}</AppText>
            <AppText muted>{item.ayah_text}</AppText>
          </View>
        )}
        style={{ marginVertical: spacing.lg }}
      />
      <AppButton label="Re-test Surah" onPress={() => navigation.navigate('MistakeRetest', { surah })} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.xl
  },
  mistakeRow: {
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderColor: colors.border
  }
});
