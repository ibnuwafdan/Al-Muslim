import { useState } from 'react';
import { Check, Copy, Search } from 'lucide-react';
import { ARBAIN_NAWAWI } from '@/data/arbainData';

export function ArbainView() {
  const [query, setQuery] = useState('');
  const [copiedNum, setCopiedNum] = useState<number | null>(null);

  const filtered = ARBAIN_NAWAWI.filter((h) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      h.title.toLowerCase().includes(q) ||
      h.translation.toLowerCase().includes(q) ||
      h.narrator.toLowerCase().includes(q) ||
      String(h.number) === q
    );
  });

  const handleCopy = async (num: number, title: string, arabic: string, translation: string, narrator: string) => {
    const text = `Hadits Arbain #${num}: ${title}\n\n${arabic}\n\nArtinya: "${translation}"\n(${narrator})`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedNum(num);
      setTimeout(() => setCopiedNum(null), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari Hadits Arbain Nawawi (judul, isi, atau nomor 1–42)..."
          className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm text-ink-light outline-none transition focus:border-primary dark:border-slate-700 dark:bg-surface-cardDark dark:text-ink-dark"
        />
      </div>

      {filtered.length === 0 ? (
        <p className="py-10 text-center text-sm text-slate-500 dark:text-slate-400">
          Hadits tidak ditemukan untuk kata kunci &ldquo;{query}&rdquo;.
        </p>
      ) : (
        <div className="space-y-3.5">
          {filtered.map((h) => (
            <article
              key={h.number}
              className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-surface-cardDark"
            >
              <div className="mb-3 flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-accent/40 bg-accent/10 text-xs font-extrabold text-accent">
                    #{h.number}
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-ink-light dark:text-ink-dark">
                      {h.title}
                    </h3>
                    <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      {h.narrator}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    handleCopy(h.number, h.title, h.arabic, h.translation, h.narrator)
                  }
                  className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-xl border border-slate-200 px-3 text-xs font-semibold text-slate-600 transition hover:border-primary hover:text-primary dark:border-slate-700 dark:text-slate-300"
                >
                  {copiedNum === h.number ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                      <span>Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Salin</span>
                    </>
                  )}
                </button>
              </div>

              <p className="arabic-text my-3 text-right text-2xl text-ink-light dark:text-ink-dark sm:text-[26px]">
                {h.arabic}
              </p>
              <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                &ldquo;{h.translation}&rdquo;
              </p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
