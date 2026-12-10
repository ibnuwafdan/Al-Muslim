import { X } from 'lucide-react';
import { SkeletonBlock } from '@/components/common/Skeleton';

interface TafsirModalProps {
  isOpen: boolean;
  surahName: string;
  ayahNumber: number | null;
  tafsirText: string | null;
  isLoading: boolean;
  isError: boolean;
  onClose: () => void;
}

export function TafsirModal({
  isOpen,
  surahName,
  ayahNumber,
  tafsirText,
  isLoading,
  isError,
  onClose,
}: TafsirModalProps) {
  if (!isOpen || ayahNumber === null) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/60 backdrop-blur-sm sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Tafsir QS. ${surahName} Ayat ${ayahNumber}`}
    >
      <div className="flex max-h-[85vh] w-full max-w-2xl flex-col rounded-t-3xl bg-white p-5 shadow-2xl dark:bg-surface-cardDark sm:rounded-3xl">
        <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3 dark:border-slate-800">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-primary dark:text-primary-light">
              Tafsir Kemenag RI
            </p>
            <h2 className="text-lg font-bold text-ink-light dark:text-ink-dark">
              QS. {surahName} &bull; Ayat {ayahNumber}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup tafsir"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto pr-1 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
          {isLoading ? (
            <div className="space-y-3">
              <SkeletonBlock className="h-4 w-full" />
              <SkeletonBlock className="h-4 w-5/6" />
              <SkeletonBlock className="h-4 w-full" />
              <SkeletonBlock className="h-4 w-4/6" />
            </div>
          ) : isError ? (
            <p className="text-rose-600 dark:text-rose-400">
              Gagal memuat tafsir untuk ayat ini. Silakan coba lagi.
            </p>
          ) : tafsirText ? (
            <p className="whitespace-pre-line">{tafsirText}</p>
          ) : (
            <p className="text-slate-500 dark:text-slate-400">
              Tafsir untuk ayat ini tidak tersedia.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
