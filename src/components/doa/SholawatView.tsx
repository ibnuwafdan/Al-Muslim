import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { SHOLAWAT_LIST } from '@/data/sholawatData';

export function SholawatView() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, title: string, arabic: string, latin: string, translation: string) => {
    const text = `${title}\n\n${arabic}\n\n${latin}\n\nArtinya: ${translation}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div className="space-y-3.5">
      {SHOLAWAT_LIST.map((item) => {
        const isCopied = copiedId === item.id;
        return (
          <article
            key={item.id}
            className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-surface-cardDark"
          >
            <div className="mb-3 flex items-start justify-between gap-2">
              <div>
                <h3 className="text-base font-bold text-ink-light dark:text-ink-dark">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">{item.benefit}</p>
              </div>
              <button
                type="button"
                onClick={() =>
                  handleCopy(item.id, item.title, item.arabic, item.latin, item.translation)
                }
                className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-xl border border-slate-200 px-3 text-xs font-semibold text-slate-600 transition hover:border-primary hover:text-primary dark:border-slate-700 dark:text-slate-300"
              >
                {isCopied ? (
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
  );
}
