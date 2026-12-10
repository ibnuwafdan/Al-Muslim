import { useState } from 'react';
import {
  PANDUAN_SHOLAT,
  PANDUAN_TAYAMUM,
  PANDUAN_WUDHU,
  type PanduanStep,
} from '@/data/panduanIbadahData';

export function PanduanIbadahView() {
  const [section, setSection] = useState<'wudhu' | 'tayamum' | 'sholat'>('wudhu');

  const steps: PanduanStep[] =
    section === 'wudhu'
      ? PANDUAN_WUDHU
      : section === 'tayamum'
        ? PANDUAN_TAYAMUM
        : PANDUAN_SHOLAT;

  return (
    <div className="space-y-4">
      <div className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-slate-200 bg-white p-1 dark:border-slate-700 dark:bg-surface-cardDark">
        {[
          { id: 'wudhu', label: 'Tata Cara Wudhu' },
          { id: 'tayamum', label: 'Tata Cara Tayamum' },
          { id: 'sholat', label: 'Panduan Sholat Lengkap' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setSection(tab.id as typeof section)}
            className={`min-h-[40px] rounded-xl px-4 text-xs font-bold transition ${
              section === tab.id
                ? 'bg-primary text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="space-y-3.5">
        {steps.map((step, i) => (
          <article
            key={i}
            className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-surface-cardDark"
          >
            <h3 className="text-base font-bold text-ink-light dark:text-ink-dark">
              {step.title}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {step.description}
            </p>
            {step.arabic && (
              <p className="arabic-text mt-3 rounded-xl bg-surface-light/80 p-3.5 text-right text-2xl text-ink-light dark:bg-surface-dark/60 dark:text-ink-dark">
                {step.arabic}
              </p>
            )}
            {step.latin && (
              <p className="mt-2.5 text-sm font-medium italic text-primary dark:text-primary-light">
                {step.latin}
              </p>
            )}
            {step.translation && (
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                Artinya: &ldquo;{step.translation}&rdquo;
              </p>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
