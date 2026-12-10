export type ThemeMode = 'light' | 'dark';

export type ArabicFontSize = 22 | 28 | 34 | 40;

export interface UserPrefs {
  cityId: string;
  cityName: string;
  theme: ThemeMode;
  arabicFontSize: ArabicFontSize;
  showLatin: boolean;
  qariId: string;
  adzanReminder: boolean;
  adzanVoiceId?: string;
}

export interface LastRead {
  surahNumber: number;
  surahName: string;
  ayahNumber: number;
  updatedAt: string;
}

export interface TasbihState {
  count: number;
  target: number; // 0 means unlimited
  label: string;
}

export interface BookmarkItem {
  surahNumber: number;
  surahName: string;
  ayahNumber: number;
}

export interface SurahSummary {
  nomor: number;
  nama: string;
  namaLatin: string;
  jumlahAyat: number;
  tempatTurun: 'Mekah' | 'Madinah' | string;
  arti: string;
  deskripsi: string;
  audioFull: Record<string, string>;
}

export interface AyahItem {
  nomorAyat: number;
  teksArab: string;
  teksLatin: string;
  teksIndonesia: string;
  audio: Record<string, string>;
}

export interface SurahLink {
  nomor: number;
  nama: string;
  namaLatin: string;
  jumlahAyat: number;
}

export interface SurahDetail extends SurahSummary {
  ayat: AyahItem[];
  suratSelanjutnya: SurahLink | false;
  suratSebelumnya: SurahLink | false;
}

export interface TafsirAyah {
  ayat: number;
  teks: string;
}

export interface TafsirDetail {
  nomor: number;
  nama: string;
  namaLatin: string;
  tafsir: TafsirAyah[];
}

export interface DoaItem {
  id: number | string;
  grup: string;
  nama: string;
  ar: string;
  tr: string;
  idn: string;
  tentang: string;
  tag: string[];
}

export interface CityItem {
  id: string;
  lokasi: string;
}

export interface PrayerSchedule {
  tanggal: string;
  imsak: string;
  subuh: string;
  terbit: string;
  dhuha: string;
  dzuhur: string;
  ashar: string;
  maghrib: string;
  isya: string;
}

export interface PrayerTodayResponse {
  id: string;
  lokasi: string;
  daerah: string;
  jadwal: PrayerSchedule;
}
