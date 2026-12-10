import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import type { TasbihState } from '@/types';

const TARGET_OPTIONS = [
  { value: 33, label: '33x' },
  { value: 99, label: '99x' },
  { value: 100, label: '100x' },
  { value: 0, label: '∞' },
];

const DZIKIR_LABELS = [
  'Subhanallah',
  'Alhamdulillah',
  'Allahu Akbar',
  'Astaghfirullah',
  'La ilaha illallah',
];

export function DigitalTasbih() {
  const [tasbih, setTasbih] = useLocalStorage<TasbihState>('al_muslim_tasbih', {
    count: 0,
    target: 33,
    label: 'Subhanallah',
  });
  const [confirmReset, setConfirmReset] = useState(false);

  const progress =
    tasbih.target > 0 ? Math.min(1, (tasbih.count % tasbih.target || (tasbih.count > 0 && tasbih.count % tasbih.target === 0 ? tasbih.target : 0)) / tasbih.target) : 0;

  const isTargetReached =
    tasbih.target > 0 && tasbih.count > 0 && tasbih.count % tasbih.target === 0;

  const radius = 104;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - (isTargetReached ? 1 : progress));

  const handleTap = () => {
    const nextCount = tasbih.count + 1;
    setTasbih((prev) => ({ ...prev, count: nextCount }));

    if ('vibrate' in navigator) {
      if (tasbih.target > 0 && nextCount % tasbih.target === 0) {
        navigator.vibrate([40, 40, 80]);
      } else {
        navigator.vibrate(20);
      }
    }
  };

  const handleReset = () => {
    setTasbih((prev) => ({ ...prev, count: 0 }));
    setConfirmReset(false);
  };

  return (
    <section className="flex flex-col items-center rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-surface-cardDark">
      {/* Dzikir & Target selectors */}
      <div className="mb-6 flex w-full flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap justify-center gap-1.5 sm:justify-start">
          {DZIKIR_LABELS.map((label) => (
            <button
              key={label}
              type="button"
              onClick={() => setTasbih((prev) => ({ ...prev, label }))}
              className={`min-h-[38px] rounded-xl px-3 text-xs font-semibold transition ${
                tasbih.label === label
                  ? 'bg-primary text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-center gap-1.5">
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Target:</span>
          {TARGET_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setTasbih((prev) => ({ ...prev, target: opt.value }))}
              className={`min-h-[38px] min-w-[44px] rounded-xl px-2.5 text-xs font-bold transition ${
                tasbih.target === opt.value
                  ? 'bg-accent text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Large Tap Area */}
      <button
        type="button"
        onClick={handleTap}
        aria-label={`Tambah hitungan tasbih ${tasbih.label}`}
        className="group relative flex h-60 w-60 select-none items-center justify-center rounded-full transition active:scale-95"
      >
        <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 240 240">
          <circle
            cx="120"
            cy="120"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth="12"
            className="text-slate-100 dark:text-slate-800"
          />
          {tasbih.target > 0 && (
            <circle
              cx="120"
              cy="120"
              r={radius}
              fill="none"
              stroke="#D97706"
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className="transition-all duration-200"
            />
          )}
        </svg>

        <div className="flex h-48 w-48 flex-col items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary-dark text-white shadow-xl transition group-hover:brightness-105">
          <span className="text-xs font-semibold uppercase tracking-wider text-emerald-100">
            {tasbih.label}
          </span>
          <span className="my-1 font-mono text-5xl font-extrabold tracking-tight">
            {tasbih.count}
          </span>
          <span className="text-xs text-emerald-100/90">
            {tasbih.target > 0 ? `Target ${tasbih.target}` : 'Tak Terbatas'}
          </span>
        </div>
      </button>

      {isTargetReached && (
        <p className="mt-4 rounded-full bg-accent/15 px-4 py-1 text-xs font-bold text-accent">
          Alhamdulillah, target {tasbih.target}x tercapai!
        </p>
      )}

      <div className="mt-6">
        <button
          type="button"
          onClick={() => setConfirmReset(true)}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 transition hover:border-rose-300 hover:bg-rose-50 hover:text-rose-600 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-rose-950/30"
        >
          <RotateCcw className="h-4 w-4" />
          <span>Reset Hitungan</span>
        </button>
      </div>

      {confirmReset && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Konfirmasi Reset Tasbih"
        >
          <div className="w-full max-w-sm rounded-3xl bg-white p-5 shadow-2xl dark:bg-surface-cardDark">
            <h3 className="text-base font-bold text-ink-light dark:text-ink-dark">
              Reset Hitungan Tasbih?
            </h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Hitungan dzikir saat ini ({tasbih.count}) akan dikembalikan ke 0.
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="min-h-[44px] rounded-xl px-4 text-xs font-semibold text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="min-h-[44px] rounded-xl bg-rose-600 px-4 text-xs font-bold text-white hover:bg-rose-700"
              >
                Ya, Reset
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
