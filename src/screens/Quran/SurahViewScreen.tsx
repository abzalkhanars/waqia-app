import React, { useMemo, useState, useEffect, useRef } from "react";
import { View, StyleSheet, FlatList } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import Slider from "@react-native-community/slider";
import { QuranStackParamList } from "@/navigation/types";
import { colors, spacing } from "@/theme";
import { AppText } from "@/components/AppText";
import { useQuran } from "@/hooks/useQuran";

type Props = NativeStackScreenProps<QuranStackParamList, "SurahView">;

const ROW_HEIGHT = 84;

export const SurahViewScreen: React.FC<Props> = ({ route, navigation }) => {
  const { surahNumber, initialAyah, fromTester } = route.params;
  const { bySurah, chapters } = useQuran();
  const ayat = bySurah[surahNumber] || [];
  const surahName = useMemo(
    () =>
      chapters.find((chapter) => chapter.number === surahNumber)?.englishName,
    [chapters, surahNumber]
  );
  const [fontSize, setFontSize] = useState(22);
  const listRef = useRef<FlatList<any>>(null);

  useEffect(() => {
    if (!initialAyah || !ayat.length) return;
    const index = ayat.findIndex((item) => item.ayah === initialAyah);
    if (index >= 0) {
      const timeout = setTimeout(() => {
        listRef.current?.scrollToIndex({ index, animated: true });
      }, 150);
      return () => clearTimeout(timeout);
    }
  }, [initialAyah, ayat]);

  useEffect(() => {
    if (!fromTester) return;
    const parentTab = navigation.getParent();
    const unsubscribe = navigation.addListener("beforeRemove", (e) => {
      if (!fromTester) return;
      e.preventDefault();
      navigation.dispatch(e.data.action);
      parentTab?.navigate("Tester" as never);
    });
    navigation.setOptions({
      headerBackTitle: "Tester",
      headerTintColor: colors.accent,
    });
    return unsubscribe;
  }, [fromTester, navigation]);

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
        style={{ width: "100%", height: 40 }}
        minimumValue={18}
        maximumValue={72}
        step={1}
        minimumTrackTintColor={colors.accent}
        maximumTrackTintColor={colors.border}
        thumbTintColor={colors.accent}
        value={fontSize}
        onValueChange={setFontSize}
      />
      <FlatList
        ref={listRef}
        data={ayat}
        keyExtractor={(item) => `${item.surah}-${item.ayah}`}
        renderItem={({ item }) => (
          <View
            style={[
              styles.ayahRow,
              initialAyah === item.ayah && styles.highlightRow,
            ]}
          >
            <AppText weight="bold">{item.ayah}</AppText>
            <AppText
              style={{
                marginLeft: spacing.md,
                fontSize,
                fontFamily: "Amiri_400Regular",
              }}
            >
              {item.text}
            </AppText>
          </View>
        )}
        getItemLayout={(_, index) => ({
          length: ROW_HEIGHT,
          offset: ROW_HEIGHT * index,
          index,
        })}
        onScrollToIndexFailed={(info) => {
          const wait = new Promise((resolve) => setTimeout(resolve, 250));
          wait.then(() =>
            listRef.current?.scrollToIndex({
              index: info.index,
              animated: true,
            })
          );
        }}
        style={{ marginTop: spacing.lg }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.xl,
  },
  sliderRow: {
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  ayahRow: {
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderColor: colors.border,
  },
  highlightRow: {
    backgroundColor: "#111d17",
    borderRadius: 18,
    paddingHorizontal: spacing.md,
  },
});
