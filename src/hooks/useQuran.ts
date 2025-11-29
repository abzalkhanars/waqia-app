import { useMemo } from 'react';
import quranData from '@/data/quran.json';
import quranInfo from '@/data/info.json';
import { QuranAyah } from '@/types';

type QuranRaw = {
  quran: {
    chapter: number;
    verse: number;
    text: string;
  }[];
};

type InfoRaw = {
  chapters: {
    chapter: number;
    name: string;
    englishname: string;
    verses: {
      verse: number;
      juz: number;
    }[];
  }[];
};

const raw = quranData as QuranRaw;
const info = quranInfo as InfoRaw;

export const useQuran = () => {
  return useMemo(() => {
    const ayat: QuranAyah[] = raw.quran.map((ayah) => {
      const chapterInfo = info.chapters.find((chapter) => chapter.chapter === ayah.chapter);
      const verseInfo = chapterInfo?.verses.find((verse) => verse.verse === ayah.verse);
      return {
        surah: ayah.chapter,
        ayah: ayah.verse,
        text: ayah.text,
        juz: verseInfo?.juz,
        surahName: chapterInfo?.englishname || chapterInfo?.name
      };
    });

    const bySurah = ayat.reduce<Record<number, QuranAyah[]>>((acc, ayah) => {
      acc[ayah.surah] = acc[ayah.surah] ? [...acc[ayah.surah], ayah] : [ayah];
      return acc;
    }, {});

    const byJuz = ayat.reduce<Record<number, QuranAyah[]>>((acc, ayah) => {
      if (!ayah.juz) return acc;
      acc[ayah.juz] = acc[ayah.juz] ? [...acc[ayah.juz], ayah] : [ayah];
      return acc;
    }, {});

    const chapters = info.chapters.map((chapter) => ({
      number: chapter.chapter,
      name: chapter.name,
      englishName: chapter.englishname,
      ayahCount: chapter.verses.length
    }));

    return { ayat, bySurah, byJuz, chapters };
  }, []);
};
