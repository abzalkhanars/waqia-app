import React, { useEffect, useMemo, useState } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity, RefreshControl } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MistakesStackParamList } from '@/navigation/types';
import { colors, spacing } from '@/theme';
import { AppText } from '@/components/AppText';
import { useAuthStore } from '@/store/useAuthStore';
import { fetchMistakes } from '@/services/mistakes';
import { Mistake } from '@/types';

 type Props = NativeStackScreenProps<MistakesStackParamList, 'MistakesList'>;

export const MistakesListScreen: React.FC<Props> = ({ navigation }) => {
  const { session } = useAuthStore();
  const [mistakes, setMistakes] = useState<Mistake[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const load = async () => {
    if (!session?.user?.id) return;
    setRefreshing(true);
    const data = await fetchMistakes(session.user.id);
    setMistakes(data);
    setRefreshing(false);
  };

  useEffect(() => {
    load();
  }, []);

  const grouped = useMemo(() => {
    return mistakes.reduce<Record<string, Mistake[]>>((acc, mistake) => {
      const surah = mistake.surah;
      acc[surah] = acc[surah] ? [...acc[surah], mistake] : [mistake];
      return acc;
    }, {});
  }, [mistakes]);

  const data = Object.keys(grouped).map((surah) => ({ surah, count: grouped[surah].length }));

  return (
    <FlatList
      style={styles.container}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={load} tintColor={colors.accent} />}
      data={data}
      keyExtractor={(item) => item.surah}
      renderItem={({ item }) => (
        <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('MistakeDetails', { surah: item.surah })}>
          <AppText weight="bold">{item.surah}</AppText>
          <AppText muted>{item.count} ayat</AppText>
        </TouchableOpacity>
      )}
      ListEmptyComponent={<AppText style={{ padding: spacing.xl }}>All clear! No mistakes logged.</AppText>}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background
  },
  card: {
    marginHorizontal: spacing.xl,
    marginVertical: spacing.sm,
    padding: spacing.lg,
    borderRadius: 18,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border
  }
});
