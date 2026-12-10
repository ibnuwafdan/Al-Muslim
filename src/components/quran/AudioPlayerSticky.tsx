import { Link } from 'react-router-dom';
import { Pause, Play, SkipBack, SkipForward, X } from 'lucide-react';

interface AudioPlayerStickyProps {
  surahNumber?: number;
  surahName: string;
  currentAyah: number | null;
  totalAyahs: number;
  isPlaying: boolean;
  progressPercent: number;
  onTogglePlay: () => void;
  onPrevAyah: () => void;
  onNextAyah: () => void;
  onClose: () => void;
}

export function AudioPlayerSticky({
  surahNumber,
  surahName,
  currentAyah,
  totalAyahs,
  isPlaying,
  progressPercent,
  onTogglePlay,
  onPrevAyah,
  onNextAyah,
  onClose,
}: AudioPlayerStickyProps) {
  if (currentAyah === null) return null;

  return (
    <div className="sticky bottom-20 z-40 mx-auto mt-4 w-full max-w-md px-1 md:bottom-4">
      <div className="overflow-hidden rounded-2xl border border-primary/25 bg-white/95 shadow-lg backdrop-blur-md dark:border-slate-700 dark:bg-surface-cardDark/95">
        <div className="h-1 w-full bg-slate-200 dark:bg-slate-700">
          <div
            className="h-full bg-primary transition-all duration-200"
            style={{ width: `${Math.min(100, Math.max(0, progressPercent))}%` }}
          />
        </div>

        <div className="flex items-center justify-between gap-2 px-3.5 py-2">
          <Link
            to={
              surahNumber
                ? `/quran/${surahNumber}${currentAyah > 0 ? `#ayat-${currentAyah}` : ''}`
                : '/quran'
            }
            className="min-w-0 hover:opacity-80"
          >
            <p className="truncate text-xs font-bold text-ink-light dark:text-ink-dark sm:text-sm">
              QS. {surahName}
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              {currentAyah === 0
                ? 'Memutar Surat Penuh'
                : `Ayat ${currentAyah} dari ${totalAyahs}`}
            </p>
          </Link>

          <div className="flex items-center gap-0.5">
            {currentAyah > 0 && (
              <button
                type="button"
                onClick={onPrevAyah}
                disabled={currentAyah <= 1}
                aria-label="Ayat sebelumnya"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-700 transition hover:bg-slate-100 disabled:opacity-40 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <SkipBack className="h-4 w-4" />
              </button>
            )}

            <button
              type="button"
              onClick={onTogglePlay}
              aria-label={isPlaying ? 'Jeda audio' : 'Putar audio'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white shadow-sm transition hover:bg-primary-dark"
            >
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </button>

            {currentAyah > 0 && (
              <button
                type="button"
                onClick={onNextAyah}
                disabled={currentAyah >= totalAyahs}
                aria-label="Ayat berikutnya"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-700 transition hover:bg-slate-100 disabled:opacity-40 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <SkipForward className="h-4 w-4" />
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup pemutar audio"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 transition hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
