import React from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { TesterStackParamList } from '@/navigation/types';
import { AppText } from '@/components/AppText';
import { AppButton } from '@/components/AppButton';
import { colors, spacing } from '@/theme';
import { useTesterStore } from '@/store/useTesterStore';

 type Props = NativeStackScreenProps<TesterStackParamList, 'TesterResult'>;

export const TesterResultScreen: React.FC<Props> = ({ navigation }) => {
  const tester = useTesterStore();
  const total = tester.answers.length;
  const correct = tester.answers.filter((answer) => answer.correct).length;
  const accuracy = total === 0 ? 0 : Math.round((correct / total) * 100);

  return (
    <View style={styles.container}>
      <AppText weight="bold" size="xl">
        Test Summary
      </AppText>
      <AppText size="lg" style={{ marginVertical: spacing.md }}>
        Accuracy {accuracy}% ({correct}/{total})
      </AppText>
      <FlatList
        data={tester.answers}
        keyExtractor={(_, index) => `${index}`}
        renderItem={({ item }) => (
          <View style={styles.answerRow}>
            <AppText weight="bold">
              Surah {item.ayah.surah}:{item.ayah.ayah}
            </AppText>
            <AppText style={{ color: item.correct ? colors.accent : colors.danger }}>
              {item.correct ? 'Correct' : 'Review'}
            </AppText>
          </View>
        )}
        style={{ marginVertical: spacing.lg }}
      />
      <AppButton label="Retake" onPress={() => navigation.navigate('TesterSetup')} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.xl
  },
  answerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderColor: colors.border
  }
});
