export interface JuzInfo {
  juz: number;
  startSurah: number;
  startSurahName: string;
  startAyah: number;
  endSurah: number;
  endSurahName: string;
  endAyah: number;
}

export const JUZ_LIST: JuzInfo[] = [
  { juz: 1, startSurah: 1, startSurahName: 'Al-Fatihah', startAyah: 1, endSurah: 2, endSurahName: 'Al-Baqarah', endAyah: 141 },
  { juz: 2, startSurah: 2, startSurahName: 'Al-Baqarah', startAyah: 142, endSurah: 2, endSurahName: 'Al-Baqarah', endAyah: 252 },
  { juz: 3, startSurah: 2, startSurahName: 'Al-Baqarah', startAyah: 253, endSurah: 3, endSurahName: 'Ali Imran', endAyah: 92 },
  { juz: 4, startSurah: 3, startSurahName: 'Ali Imran', startAyah: 93, endSurah: 4, endSurahName: 'An-Nisa', endAyah: 23 },
  { juz: 5, startSurah: 4, startSurahName: 'An-Nisa', startAyah: 24, endSurah: 4, endSurahName: 'An-Nisa', endAyah: 147 },
  { juz: 6, startSurah: 4, startSurahName: 'An-Nisa', startAyah: 148, endSurah: 5, endSurahName: "Al-Ma'idah", endAyah: 81 },
  { juz: 7, startSurah: 5, startSurahName: "Al-Ma'idah", startAyah: 82, endSurah: 6, endSurahName: "Al-An'am", endAyah: 110 },
  { juz: 8, startSurah: 6, startSurahName: "Al-An'am", startAyah: 111, endSurah: 7, endSurahName: "Al-A'raf", endAyah: 87 },
  { juz: 9, startSurah: 7, startSurahName: "Al-A'raf", startAyah: 88, endSurah: 8, endSurahName: 'Al-Anfal', endAyah: 40 },
  { juz: 10, startSurah: 8, startSurahName: 'Al-Anfal', startAyah: 41, endSurah: 9, endSurahName: 'At-Taubah', endAyah: 92 },
  { juz: 11, startSurah: 9, startSurahName: 'At-Taubah', startAyah: 93, endSurah: 11, endSurahName: 'Hud', endAyah: 5 },
  { juz: 12, startSurah: 11, startSurahName: 'Hud', startAyah: 6, endSurah: 12, endSurahName: 'Yusuf', endAyah: 52 },
  { juz: 13, startSurah: 12, startSurahName: 'Yusuf', startAyah: 53, endSurah: 14, endSurahName: 'Ibrahim', endAyah: 52 },
  { juz: 14, startSurah: 15, startSurahName: 'Al-Hijr', startAyah: 1, endSurah: 16, endSurahName: 'An-Nahl', endAyah: 128 },
  { juz: 15, startSurah: 17, startSurahName: "Al-Isra'", startAyah: 1, endSurah: 18, endSurahName: 'Al-Kahf', endAyah: 74 },
  { juz: 16, startSurah: 18, startSurahName: 'Al-Kahf', startAyah: 75, endSurah: 20, endSurahName: 'Taha', endAyah: 135 },
  { juz: 17, startSurah: 21, startSurahName: "Al-Anbiya'", startAyah: 1, endSurah: 22, endSurahName: 'Al-Hajj', endAyah: 78 },
  { juz: 18, startSurah: 23, startSurahName: "Al-Mu'minun", startAyah: 1, endSurah: 25, endSurahName: 'Al-Furqan', endAyah: 20 },
  { juz: 19, startSurah: 25, startSurahName: 'Al-Furqan', startAyah: 21, endSurah: 27, endSurahName: 'An-Naml', endAyah: 55 },
  { juz: 20, startSurah: 27, startSurahName: 'An-Naml', startAyah: 56, endSurah: 29, endSurahName: 'Al-Ankabut', endAyah: 45 },
  { juz: 21, startSurah: 29, startSurahName: 'Al-Ankabut', startAyah: 46, endSurah: 33, endSurahName: 'Al-Ahzab', endAyah: 30 },
  { juz: 22, startSurah: 33, startSurahName: 'Al-Ahzab', startAyah: 31, endSurah: 36, endSurahName: 'Yasin', endAyah: 27 },
  { juz: 23, startSurah: 36, startSurahName: 'Yasin', startAyah: 28, endSurah: 39, endSurahName: 'Az-Zumar', endAyah: 31 },
  { juz: 24, startSurah: 39, startSurahName: 'Az-Zumar', startAyah: 32, endSurah: 41, endSurahName: 'Fussilat', endAyah: 46 },
  { juz: 25, startSurah: 41, startSurahName: 'Fussilat', startAyah: 47, endSurah: 45, endSurahName: 'Al-Jasiyah', endAyah: 37 },
  { juz: 26, startSurah: 46, startSurahName: 'Al-Ahqaf', startAyah: 1, endSurah: 51, endSurahName: 'Az-Zariyat', endAyah: 30 },
  { juz: 27, startSurah: 51, startSurahName: 'Az-Zariyat', startAyah: 31, endSurah: 57, endSurahName: 'Al-Hadid', endAyah: 29 },
  { juz: 28, startSurah: 58, startSurahName: 'Al-Mujadalah', startAyah: 1, endSurah: 66, endSurahName: 'At-Tahrim', endAyah: 12 },
  { juz: 29, startSurah: 67, startSurahName: 'Al-Mulk', startAyah: 1, endSurah: 77, endSurahName: 'Al-Mursalat', endAyah: 50 },
  { juz: 30, startSurah: 78, startSurahName: "An-Naba'", startAyah: 1, endSurah: 114, endSurahName: 'An-Nas', endAyah: 6 },
];
