import { Link } from 'react-router-dom';
import { BookOpenCheck, ChevronRight } from 'lucide-react';
import { useAppState } from '@/hooks/usePrefs';

export function LastReadBanner() {
  const { lastRead } = useAppState();
  if (!lastRead) return null;

  return (
    <Link
      to={`/quran/${lastRead.surahNumber}#ayat-${lastRead.ayahNumber}`}
      className="group flex items-center justify-between gap-3 rounded-2xl border border-primary/20 bg-primary/5 p-4 transition hover:border-primary/40 hover:bg-primary/10 dark:border-primary-light/25 dark:bg-primary/15 dark:hover:bg-primary/20"
    >
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary text-white shadow-sm">
          <BookOpenCheck className="h-5 w-5" />
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-primary dark:text-primary-light">
            Lanjutkan Membaca
          </p>
          <p className="text-sm font-bold text-ink-light dark:text-ink-dark sm:text-base">
            {lastRead.surahName} &bull; Ayat {lastRead.ayahNumber}
          </p>
        </div>
      </div>
      <ChevronRight className="h-5 w-5 shrink-0 text-primary transition group-hover:translate-x-0.5 dark:text-primary-light" />
    </Link>
  );
}
