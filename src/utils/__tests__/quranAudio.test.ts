import { describe, expect, it } from 'vitest';
import type { AyahItem } from '@/types';
import { getAyahAudioUrl } from '@/services/apiQuran';

const SAMPLE_AYAH: AyahItem = {
  nomorAyat: 1,
  teksArab: 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ',
  teksLatin: 'Bismillahirrahmanirrahim',
  teksIndonesia: 'Dengan nama Allah Yang Maha Pengasih, Maha Penyayang.',
  audio: {
    '01': 'https://equran.nos.wjv-1.neo.id/audio-partial/Abdullah-Al-Juhany/001001.mp3',
    '05': 'https://equran.nos.wjv-1.neo.id/audio-partial/Misyari-Rasyid-Al-Afasi/001001.mp3',
  },
};

describe('getAyahAudioUrl', () => {
  it('returns EQuran URL for built-in numeric qari IDs', () => {
    expect(getAyahAudioUrl(SAMPLE_AYAH, 1, '05')).toBe(SAMPLE_AYAH.audio['05']);
  });

  it('builds zero-padded EveryAyah URL for international world Imams', () => {
    expect(getAyahAudioUrl(SAMPLE_AYAH, 1, 'maher')).toBe(
      'https://everyayah.com/data/MaherAlMuaiqly128kbps/001001.mp3'
    );
    expect(getAyahAudioUrl({ ...SAMPLE_AYAH, nomorAyat: 255 }, 2, 'abdulbasit')).toBe(
      'https://everyayah.com/data/Abdul_Basit_Murattal_192kbps/002255.mp3'
    );
  });
});
