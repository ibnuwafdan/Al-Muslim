import { useState } from 'react';
import { Search } from 'lucide-react';
import { ASMAUL_HUSNA } from '@/data/asmaulHusna';

export function AsmaulHusnaView() {
  const [query, setQuery] = useState('');

  const filtered = ASMAUL_HUSNA.filter((item) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      item.latin.toLowerCase().includes(q) ||
      item.meaning.toLowerCase().includes(q) ||
      String(item.number) === q
    );
  });

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari Asmaul Husna (nama, arti, atau nomor 1–99)..."
          className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm text-ink-light outline-none transition focus:border-primary dark:border-slate-700 dark:bg-surface-cardDark dark:text-ink-dark"
        />
      </div>

      {filtered.length === 0 ? (
        <p className="py-10 text-center text-sm text-slate-500 dark:text-slate-400">
          Tidak ditemukan Asmaul Husna untuk kata kunci &ldquo;{query}&rdquo;.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <div
              key={item.number}
              className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm transition hover:border-primary/40 dark:border-slate-800 dark:bg-surface-cardDark"
            >
              <div className="flex items-start justify-between gap-2">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-accent/30 bg-accent/10 text-xs font-bold text-accent">
                  {item.number}
                </span>
                <span className="arabic-text text-right text-2xl font-bold text-primary dark:text-primary-light">
                  {item.arabic}
                </span>
              </div>
              <div className="mt-3">
                <h3 className="text-sm font-bold text-ink-light dark:text-ink-dark">
                  {item.latin}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">{item.meaning}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
