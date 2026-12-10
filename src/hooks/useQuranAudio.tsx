import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import type { SurahDetail } from '@/types';
import { getAyahAudioUrl } from '@/services/apiQuran';

interface ActiveSurahMeta {
  nomor: number;
  namaLatin: string;
  jumlahAyat: number;
  ayat: SurahDetail['ayat'];
}

interface QuranAudioContextValue {
  activeSurah: ActiveSurahMeta | null;
  playingAyah: number | null;
  isPlaying: boolean;
  progressPercent: number;
  playAyah: (surah: SurahDetail, ayahNumber: number, qariId: string) => void;
  playFullSurah: (surah: SurahDetail, qariId: string) => void;
  togglePlay: () => void;
  prevAyah: () => void;
  nextAyah: () => void;
  stopAudio: () => void;
}

const QuranAudioContext = createContext<QuranAudioContextValue | null>(null);

export function QuranAudioProvider({ children }: { children: React.ReactNode }) {
  const [activeSurah, setActiveSurah] = useState<ActiveSurahMeta | null>(null);
  const [playingAyah, setPlayingAyah] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progressPercent, setProgressPercent] = useState(0);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const qariRef = useRef<string>('05');
  const surahRef = useRef<ActiveSurahMeta | null>(null);

  const stopAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    setPlayingAyah(null);
    setIsPlaying(false);
    setProgressPercent(0);
  };

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const startUrl = (surah: ActiveSurahMeta, ayahNumber: number, qariId: string) => {
    const ayah = surah.ayat.find((a) => a.nomorAyat === ayahNumber);
    if (!ayah) return;
    const url = getAyahAudioUrl(ayah, surah.nomor, qariId);
    if (!url) return;

    if (audioRef.current) {
      audioRef.current.pause();
    }

    const audio = new Audio(url);
    audioRef.current = audio;
    surahRef.current = surah;
    qariRef.current = qariId;

    setActiveSurah(surah);
    setPlayingAyah(ayahNumber);
    setIsPlaying(true);
    setProgressPercent(0);

    audio.ontimeupdate = () => {
      if (audio.duration > 0) {
        setProgressPercent((audio.currentTime / audio.duration) * 100);
      }
    };

    audio.onended = () => {
      const currentSurah = surahRef.current;
      if (currentSurah && ayahNumber < currentSurah.jumlahAyat) {
        startUrl(currentSurah, ayahNumber + 1, qariRef.current);
        return;
      }
      setIsPlaying(false);
      setProgressPercent(100);
    };

    audio.play().catch(() => {
      setIsPlaying(false);
    });
  };

  const playAyah = (surah: SurahDetail, ayahNumber: number, qariId: string) => {
    const meta: ActiveSurahMeta = {
      nomor: surah.nomor,
      namaLatin: surah.namaLatin,
      jumlahAyat: surah.jumlahAyat,
      ayat: surah.ayat,
    };

    if (
      activeSurah?.nomor === surah.nomor &&
      playingAyah === ayahNumber &&
      audioRef.current &&
      qariRef.current === qariId
    ) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current.play().catch(() => {});
        setIsPlaying(true);
      }
      return;
    }

    startUrl(meta, ayahNumber, qariId);
  };

  const playFullSurah = (surah: SurahDetail, qariId: string) => {
    if (surah.ayat.length === 0) return;
    const meta: ActiveSurahMeta = {
      nomor: surah.nomor,
      namaLatin: surah.namaLatin,
      jumlahAyat: surah.jumlahAyat,
      ayat: surah.ayat,
    };
    startUrl(meta, surah.ayat[0].nomorAyat, qariId);
  };

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  const prevAyah = () => {
    if (!activeSurah || !playingAyah || playingAyah <= 1) return;
    startUrl(activeSurah, playingAyah - 1, qariRef.current);
  };

  const nextAyah = () => {
    if (!activeSurah || !playingAyah || playingAyah >= activeSurah.jumlahAyat) return;
    startUrl(activeSurah, playingAyah + 1, qariRef.current);
  };

  return (
    <QuranAudioContext.Provider
      value={{
        activeSurah,
        playingAyah,
        isPlaying,
        progressPercent,
        playAyah,
        playFullSurah,
        togglePlay,
        prevAyah,
        nextAyah,
        stopAudio,
      }}
    >
      {children}
    </QuranAudioContext.Provider>
  );
}

export function useQuranAudio(): QuranAudioContextValue {
  const ctx = useContext(QuranAudioContext);
  if (!ctx) {
    throw new Error('useQuranAudio must be used inside QuranAudioProvider');
  }
  return ctx;
}
