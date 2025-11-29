import React, { useEffect, useState } from 'react';
import { View, StyleSheet, TextInput } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MistakesStackParamList } from '@/navigation/types';
import { colors, spacing } from '@/theme';
import { AppText } from '@/components/AppText';
import { AppButton } from '@/components/AppButton';
import { fetchMistakes } from '@/services/mistakes';
import { useAuthStore } from '@/store/useAuthStore';
import { Mistake } from '@/types';

const normalize = (text?: string) => text?.replace(/[^\w]/g, '').toLowerCase().trim();

type Props = NativeStackScreenProps<MistakesStackParamList, 'MistakeRetest'>;

export const MistakeRetestScreen: React.FC<Props> = ({ route, navigation }) => {
  const { surah } = route.params;
  const { session } = useAuthStore();
  const [mistakes, setMistakes] = useState<Mistake[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answer, setAnswer] = useState('');
  const [results, setResults] = useState<{ id: string; correct: boolean }[]>([]);

  useEffect(() => {
    const load = async () => {
      if (!session?.user?.id) return;
      const data = await fetchMistakes(session.user.id);
      setMistakes(data.filter((mistake) => mistake.surah === surah));
    };
    load();
  }, [session?.user?.id, surah]);

  const current = mistakes[currentIndex];

  const handleSubmit = () => {
    if (!current) return;
    const correct = normalize(answer) === normalize(current.ayah_text);
    setResults((prev) => [...prev, { id: current.id, correct }]);
    setAnswer('');
    if (currentIndex + 1 >= mistakes.length) {
      // Completed retest
    } else {
      setCurrentIndex((idx) => idx + 1);
    }
  };

  if (!current) {
    return (
      <View style={styles.container}>
        <AppText>No mistakes to re-test.</AppText>
      </View>
    );
  }

  const completed = results.length === mistakes.length;
  const accuracy = completed
    ? Math.round((results.filter((result) => result.correct).length / results.length) * 100)
    : undefined;

  return (
    <View style={styles.container}>
      <AppText weight="bold" size="xl">
        {surah}
      </AppText>
      {!completed ? (
        <>
          <AppText muted style={{ marginVertical: spacing.sm }}>
            Ayah {current.ayah_number}
          </AppText>
          <AppText style={{ marginBottom: spacing.md }}>{current.ayah_text}</AppText>
          <TextInput
            value={answer}
            onChangeText={setAnswer}
            style={styles.input}
            placeholder="Type the ayah text"
            placeholderTextColor={colors.textSecondary}
            multiline
          />
          <AppButton label="Submit" onPress={handleSubmit} />
          <AppText muted style={{ marginTop: spacing.md }}>
            {currentIndex + 1} / {mistakes.length}
          </AppText>
        </>
      ) : (
        <View style={{ marginTop: spacing.xl }}>
          <AppText weight="bold" size="lg">
            Accuracy {accuracy}%
          </AppText>
          <AppButton label="Back to Mistakes" onPress={() => navigation.goBack()} style={{ marginTop: spacing.lg }} />
        </View>
      )}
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
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    color: colors.textPrimary,
    minHeight: 120,
    marginVertical: spacing.lg,
    backgroundColor: colors.card
  }
});
