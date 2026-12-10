import React from 'react';
import { Sidebar } from './Sidebar';
import { BottomNav } from './BottomNav';
import { AudioPlayerSticky } from '@/components/quran/AudioPlayerSticky';
import { useQuranAudio } from '@/hooks/useQuranAudio';

interface LayoutProps {
  children: React.ReactNode;
  hideChrome?: boolean;
}

export function Layout({ children, hideChrome = false }: LayoutProps) {
  const {
    activeSurah,
    playingAyah,
    isPlaying,
    progressPercent,
    togglePlay,
    prevAyah,
    nextAyah,
    stopAudio,
  } = useQuranAudio();

  return (
    <div className="min-h-screen overflow-x-clip bg-surface-light text-ink-light transition-colors dark:bg-surface-dark dark:text-ink-dark md:flex">
      {!hideChrome && <Sidebar />}
      <main className="min-w-0 flex-1 px-4 pb-24 pt-5 md:px-8 md:pb-12 md:pt-7">
        <div className="mx-auto max-w-[960px]">
          {children}
          {activeSurah && (
            <AudioPlayerSticky
              surahNumber={activeSurah.nomor}
              surahName={activeSurah.namaLatin}
              currentAyah={playingAyah}
              totalAyahs={activeSurah.jumlahAyat}
              isPlaying={isPlaying}
              progressPercent={progressPercent}
              onTogglePlay={togglePlay}
              onPrevAyah={prevAyah}
              onNextAyah={nextAyah}
              onClose={stopAudio}
            />
          )}
        </div>
      </main>
      {!hideChrome && <BottomNav />}
    </div>
  );
}
