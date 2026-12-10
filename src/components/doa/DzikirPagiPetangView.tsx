import { useState } from 'react';
import { CheckCircle2, Moon, RotateCcw, Sun } from 'lucide-react';
import { DZIKIR_PAGI_PETANG } from '@/data/dzikirPagiPetangData';

export function DzikirPagiPetangView() {
  const [period, setPeriod] = useState<'pagi' | 'petang'>(() =>
    new Date().getHours() < 15 ? 'pagi' : 'petang'
  );
  const [counts, setCounts] = useState<Record<string, number>>({});

  const items = DZIKIR_PAGI_PETANG.filter(
    (d) => d.timeOfDay === 'keduanya' || d.timeOfDay === period
  );

  const handleTap = (id: string, target: number) => {
    setCounts((prev) => {
      const current = prev[id] ?? 0;
      const next = current >= target ? target : current + 1;
      return { ...prev, [id]: next };
    });
    if ('vibrate' in navigator) {
      navigator.vibrate(15);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-2xl border border-slate-200 bg-white p-1 dark:border-slate-700 dark:bg-surface-cardDark">
          <button
            type="button"
            onClick={() => setPeriod('pagi')}
            className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-4 text-xs font-bold transition ${
              period === 'pagi'
                ? 'bg-primary text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <Sun className="h-4 w-4" />
            <span>Dzikir Pagi</span>
          </button>
          <button
            type="button"
            onClick={() => setPeriod('petang')}
            className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-4 text-xs font-bold transition ${
              period === 'petang'
                ? 'bg-primary text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <Moon className="h-4 w-4" />
            <span>Dzikir Petang</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => setCounts({})}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 text-xs font-semibold text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-surface-cardDark dark:text-slate-300"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset Semua Hitungan</span>
        </button>
      </div>

      <div className="space-y-3.5">
        {items.map((item) => {
          const current = counts[item.id] ?? 0;
          const isDone = current >= item.targetCount;
          return (
            <article
              key={item.id}
              className={`rounded-2xl border p-5 shadow-sm transition ${
                isDone
                  ? 'border-primary/50 bg-emerald-50/70 dark:border-primary-light/40 dark:bg-emerald-950/30'
                  : 'border-slate-200/80 bg-white dark:border-slate-800 dark:bg-surface-cardDark'
              }`}
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-ink-light dark:text-ink-dark">
                    {item.title}
                  </h3>
                  <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    {item.source}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleTap(item.id, item.targetCount)}
                  className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-4 text-xs font-bold shadow-sm transition active:scale-95 ${
                    isDone
                      ? 'bg-primary text-white'
                      : 'bg-accent text-white hover:brightness-105'
                  }`}
                >
                  {isDone && <CheckCircle2 className="h-4 w-4" />}
                  <span>
                    {current} / {item.targetCount}x
                  </span>
                </button>
              </div>

              <p className="arabic-text my-3 text-right text-2xl text-ink-light dark:text-ink-dark sm:text-[28px]">
                {item.arabic}
              </p>
              <p className="text-sm font-medium italic leading-relaxed text-primary dark:text-primary-light">
                {item.latin}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {item.translation}
              </p>
            </article>
          );
        })}
      </div>
    </div>
  );
}
