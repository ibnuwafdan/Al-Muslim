import { Clock } from 'lucide-react';
import type { PrayerSchedule } from '@/types';
import { PRAYER_SEQUENCE, getNextWajibPrayer } from '@/utils/date';

interface PrayerCardProps {
  jadwal: PrayerSchedule;
}

export function PrayerCard({ jadwal }: PrayerCardProps) {
  const nextPrayer = getNextWajibPrayer(jadwal);

  return (
    <section className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-surface-cardDark">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Clock className="h-5 w-5 text-primary dark:text-primary-light" />
          <h2 className="text-base font-bold text-ink-light dark:text-ink-dark">
            Jadwal Sholat Hari Ini
          </h2>
        </div>
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
          {jadwal.tanggal}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {PRAYER_SEQUENCE.map(({ key, label }) => {
          const isNext = nextPrayer?.key === key;
          return (
            <div
              key={key}
              className={`flex flex-col justify-between rounded-2xl border p-3.5 transition ${
                isNext
                  ? 'border-primary bg-primary/10 ring-1 ring-primary/30 dark:border-primary-light dark:bg-primary/20'
                  : 'border-slate-200/80 bg-surface-light/60 dark:border-slate-700/70 dark:bg-surface-dark/60'
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`text-xs font-semibold ${
                    isNext
                      ? 'text-primary dark:text-primary-light'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {label}
                </span>
                {isNext && (
                  <span className="rounded-full bg-primary px-2 py-0.5 text-[10px] font-bold text-white">
                    Berikutnya
                  </span>
                )}
              </div>
              <p className="mt-1.5 font-mono text-lg font-bold text-ink-light dark:text-ink-dark">
                {jadwal[key]}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
