import { Bookmark, BookOpenText, CheckCircle2, Pause, Play } from 'lucide-react';
import type { ArabicFontSize, AyahItem as AyahType } from '@/types';

interface AyahItemProps {
  ayah: AyahType;
  arabicFontSize: ArabicFontSize;
  showLatin: boolean;
  memorizeMode?: boolean;
  isRevealed?: boolean;
  onToggleReveal?: () => void;
  isActive?: boolean;
  isPlaying: boolean;
  isBookmarked: boolean;
  isLastRead: boolean;
  onTogglePlay: () => void;
  onOpenTafsir: () => void;
  onToggleBookmark: () => void;
  onMarkLastRead: () => void;
}

export function AyahItem({
  ayah,
  arabicFontSize,
  showLatin,
  memorizeMode = false,
  isRevealed = false,
  onToggleReveal,
  isActive = false,
  isPlaying,
  isBookmarked,
  isLastRead,
  onTogglePlay,
  onOpenTafsir,
  onToggleBookmark,
  onMarkLastRead,
}: AyahItemProps) {
  const isHidden = memorizeMode && !isRevealed;
  return (
    <article
      id={`ayat-${ayah.nomorAyat}`}
      className={`scroll-mt-24 rounded-2xl border p-4 transition-all duration-300 sm:p-5 ${
        isActive
          ? 'border-l-4 border-primary border-l-primary bg-emerald-50/90 shadow-md ring-1 ring-primary/30 dark:border-primary-light dark:border-l-primary-light dark:bg-emerald-950/40'
          : 'border-slate-200/80 bg-white dark:border-slate-800 dark:bg-surface-cardDark'
      }`}
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <span
            className={`inline-flex h-9 min-w-[36px] items-center justify-center rounded-xl border px-2.5 text-xs font-bold ${
              isActive
                ? 'border-primary bg-primary text-white'
                : 'border-accent/40 bg-accent/10 text-accent'
            }`}
          >
            {ayah.nomorAyat}
          </span>
          {isPlaying && (
            <span className="inline-flex animate-pulse items-center gap-1 rounded-full bg-primary px-2.5 py-1 text-[11px] font-bold text-white">
              Sedang Diputar
            </span>
          )}
          {isLastRead && (
            <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-semibold text-primary dark:bg-primary/25 dark:text-primary-light">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Terakhir Baca
            </span>
          )}
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onTogglePlay}
            aria-label={isPlaying ? `Jeda ayat ${ayah.nomorAyat}` : `Putar ayat ${ayah.nomorAyat}`}
            className={`inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl px-2.5 text-xs font-semibold transition ${
              isPlaying
                ? 'bg-primary text-white'
                : 'text-slate-600 hover:bg-slate-100 hover:text-primary dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={onOpenTafsir}
            aria-label={`Lihat tafsir ayat ${ayah.nomorAyat}`}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-2.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-primary dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <BookOpenText className="h-4 w-4" />
            <span className="hidden sm:inline">Tafsir</span>
          </button>

          <button
            type="button"
            onClick={onMarkLastRead}
            aria-label={`Tandai ayat ${ayah.nomorAyat} sebagai terakhir baca`}
            title="Tandai Terakhir Baca"
            className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-2.5 text-xs font-semibold transition ${
              isLastRead
                ? 'bg-primary/10 text-primary dark:bg-primary/25 dark:text-primary-light'
                : 'text-slate-600 hover:bg-slate-100 hover:text-primary dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            <CheckCircle2 className="h-4 w-4" />
            <span className="hidden sm:inline">Tandai Baca</span>
          </button>

          <button
            type="button"
            onClick={onToggleBookmark}
            aria-label={
              isBookmarked
                ? `Hapus bookmark ayat ${ayah.nomorAyat}`
                : `Simpan bookmark ayat ${ayah.nomorAyat}`
            }
            className={`inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl transition ${
              isBookmarked
                ? 'bg-accent/15 text-accent'
                : 'text-slate-500 hover:bg-slate-100 hover:text-accent dark:text-slate-400 dark:hover:bg-slate-800'
            }`}
          >
            <Bookmark className={`h-4 w-4 ${isBookmarked ? 'fill-current' : ''}`} />
          </button>
        </div>
      </div>

      <div
        onClick={memorizeMode ? onToggleReveal : undefined}
        className={memorizeMode ? 'cursor-pointer select-none' : undefined}
        title={
          memorizeMode
            ? isHidden
              ? 'Klik untuk mengintip ayat'
              : 'Klik untuk menyembunyikan kembali'
            : undefined
        }
      >
        <p
          className={`arabic-text text-right text-ink-light transition duration-200 dark:text-ink-dark ${
            isHidden ? 'blur-md opacity-40' : ''
          }`}
          style={{ fontSize: `${arabicFontSize}px` }}
        >
          {ayah.teksArab}
        </p>

        {isHidden && (
          <p className="mt-1 text-center text-[11px] font-semibold text-primary dark:text-primary-light">
            Ketuk ayat untuk membuka hafalan
          </p>
        )}

        {showLatin && (
          <p
            className={`mt-3 text-sm font-medium italic leading-relaxed text-primary transition duration-200 dark:text-primary-light ${
              isHidden ? 'blur-sm opacity-40' : ''
            }`}
          >
            {ayah.teksLatin}
          </p>
        )}

        <p className="mt-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          {ayah.teksIndonesia}
        </p>
      </div>
    </article>
  );
}
