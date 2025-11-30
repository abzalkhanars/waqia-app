import React from "react";
import { View, StyleSheet } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { LinearGradient } from "expo-linear-gradient";
import { TesterStackParamList } from "@/navigation/types";
import { AppText } from "@/components/AppText";
import { AppButton } from "@/components/AppButton";
import { colors, spacing } from "@/theme";
import { useTesterStore } from "@/store/useTesterStore";

type Props = NativeStackScreenProps<TesterStackParamList, "TesterRunning">;

export const TesterRunningScreen: React.FC<Props> = ({ navigation }) => {
  const tester = useTesterStore();

  const nextRandomAyah = () => {
    if (!tester.pool?.length) return;
    const random = tester.pool[Math.floor(Math.random() * tester.pool.length)];
    tester.setCurrentAyah(random);
  };

  const handleOpenSurah = () => {
    if (!tester.currentAyah) return;
    const parentNav = navigation.getParent();
    parentNav?.navigate(
      "Quran" as never,
      {
        screen: "SurahView",
        params: { surahNumber: tester.currentAyah.surah, initialAyah: tester.currentAyah.ayah, fromTester: true },
      } as never
    );
  };

  if (!tester.currentAyah) {
    return (
      <View style={styles.container}>
        <AppText>Configure the tester first.</AppText>
        <AppButton
          label="Go to setup"
          onPress={() => navigation.navigate("TesterSetup")}
          style={{ marginTop: spacing.lg }}
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <LinearGradient colors={["#111d17", "#0b0f0e"]} style={styles.promptCard}>
        <View style={styles.metaRow}>
          <View style={styles.metaPill}>
            <AppText size="sm" weight="bold">
              Surah {tester.currentAyah.surah}
            </AppText>
          </View>
          <View style={styles.metaPill}>
            <AppText size="sm" weight="bold">
              Ayah {tester.currentAyah.ayah}
            </AppText>
          </View>
        </View>
        <AppText muted size="sm">
          Прочитайте и произнесите следующий аят
        </AppText>
        <AppText style={styles.ayahText}>{tester.currentAyah.text}</AppText>
      </LinearGradient>
      <AppText
        muted
        style={{ marginBottom: spacing.lg, marginTop: spacing.md }}
      >
        Сверьтесь с эталонным аятом или перескочите на новый.
      </AppText>
      <View style={styles.buttonRow}>
        <AppButton
          label="Открыть аят"
          onPress={handleOpenSurah}
          style={{ flex: 1, marginRight: spacing.sm }}
        />
        <AppButton
          label="Следующий аят"
          onPress={nextRandomAyah}
          variant="secondary"
          style={{ flex: 1 }}
        />
      </View>
      <AppButton
        label="Прочитать"
        variant="ghost"
        onPress={() => {
          // Placeholder for future mic-based validation
        }}
        style={{ marginTop: spacing.lg, borderColor: colors.border, borderWidth: 1 }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.xl,
    justifyContent: 'center'
  },
  promptCard: {
    borderRadius: 24,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    marginTop: spacing.lg,
  },
  metaRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: spacing.sm,
  },
  metaPill: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
    borderRadius: 999,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  ayahText: {
    fontSize: 32,
    marginTop: spacing.md,
    lineHeight: 42,
    textAlign: "right",
  },
  buttonRow: {
    flexDirection: "row",
    alignItems: "center",
  },
});
