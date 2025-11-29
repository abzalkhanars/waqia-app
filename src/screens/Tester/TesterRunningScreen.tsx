import React, { useMemo, useState } from 'react';
import { View, StyleSheet, TextInput, Alert } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { TesterStackParamList } from '@/navigation/types';
import { AppText } from '@/components/AppText';
import { AppButton } from '@/components/AppButton';
import { colors, spacing } from '@/theme';
import { useTesterStore } from '@/store/useTesterStore';
import { useAuthStore } from '@/store/useAuthStore';
import { logMistake } from '@/services/mistakes';
import { incrementAnalytics } from '@/services/analytics';

const MAX_QUESTIONS = 5;

type Props = NativeStackScreenProps<TesterStackParamList, 'TesterRunning'>;

const normalize = (text?: string) => text?.replace(/[^\w]/g, '').toLowerCase().trim();

export const TesterRunningScreen: React.FC<Props> = ({ navigation }) => {
  const tester = useTesterStore();
  const { session } = useAuthStore();
  const [answer, setAnswer] = useState('');
  const [processing, setProcessing] = useState(false);

  const expectedAyah = useMemo(() => {
    if (!tester.currentAyah || !tester.pool?.length) return undefined;
    const index = tester.pool.findIndex(
      (ayah) => ayah.surah === tester.currentAyah?.surah && ayah.ayah === tester.currentAyah?.ayah
    );
    if (index === -1) return undefined;
    return tester.pool[index + 1];
  }, [tester.currentAyah, tester.pool]);

  const nextRandomAyah = () => {
    if (!tester.pool?.length) return;
    const random = tester.pool[Math.floor(Math.random() * tester.pool.length)];
    tester.setCurrentAyah(random);
    setAnswer('');
  };

  const handleSubmit = async () => {
    if (!tester.currentAyah || !expectedAyah) {
      Alert.alert('Range too short', 'Extend the range to include multiple ayat.');
      return;
    }
    setProcessing(true);
    const correct = normalize(answer) === normalize(expectedAyah.text);
    const answersCount = tester.answers.length + 1;
    tester.addAnswer({ ayah: tester.currentAyah, response: answer, correct });
    await incrementAnalytics(session?.user?.id || '', 1, correct ? 0 : 1);
    if (!correct && session?.user?.id) {
      await logMistake({
        user_id: session.user.id,
        surah: tester.currentAyah.surahName || `Surah ${tester.currentAyah.surah}`,
        ayah_number: tester.currentAyah.ayah,
        ayah_text: tester.currentAyah.text
      });
    }
    if (answersCount >= MAX_QUESTIONS) {
      navigation.navigate('TesterResult');
    } else {
      nextRandomAyah();
    }
    setProcessing(false);
  };

  if (!tester.currentAyah) {
    return (
      <View style={styles.container}>
        <AppText>Configure the tester first.</AppText>
        <AppButton label="Go to setup" onPress={() => navigation.navigate('TesterSetup')} style={{ marginTop: spacing.lg }} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <AppText muted>Ayah prompt</AppText>
      <AppText weight="bold" size="lg" style={{ marginTop: spacing.sm }}>
        Surah {tester.currentAyah.surah} • Ayah {tester.currentAyah.ayah}
      </AppText>
      <AppText style={{ marginTop: spacing.md }}>{tester.currentAyah.text}</AppText>
      <TextInput
        value={answer}
        onChangeText={setAnswer}
        placeholder="Type the next ayah text"
        placeholderTextColor={colors.textSecondary}
        style={styles.input}
        multiline
      />
      <AppButton label="Submit" onPress={handleSubmit} loading={processing} />
      <AppText muted style={{ marginTop: spacing.md }}>
        Remaining: {MAX_QUESTIONS - tester.answers.length}
      </AppText>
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
    minHeight: 140,
    marginVertical: spacing.lg,
    backgroundColor: colors.card
  }
});
