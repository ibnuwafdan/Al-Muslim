import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import type { DoaItem } from '@/types';

interface DoaCardProps {
  doa: DoaItem;
}

export function DoaCard({ doa }: DoaCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const formatted = [
      doa.nama,
      '',
      doa.ar,
      doa.tr ? `\n${doa.tr}` : '',
      `\nArtinya: "${doa.idn}"`,
      doa.tentang ? `\n(${doa.tentang})` : '',
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <article className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-surface-cardDark">
      <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
        <div>
          <span className="inline-block rounded-full bg-primary/10 px-2.5 py-0.5 text-[11px] font-semibold text-primary dark:bg-primary/25 dark:text-primary-light">
            {doa.grup}
          </span>
          <h3 className="mt-1.5 text-base font-bold text-ink-light dark:text-ink-dark">
            {doa.nama}
          </h3>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:border-primary hover:text-primary dark:border-slate-700 dark:text-slate-300 dark:hover:border-primary-light dark:hover:text-primary-light"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4 text-emerald-500" />
              <span>Tersalin</span>
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" />
              <span>Salin Bacaan</span>
            </>
          )}
        </button>
      </div>

      <p className="arabic-text my-3 text-right text-2xl text-ink-light dark:text-ink-dark sm:text-[28px]">
        {doa.ar}
      </p>

      {doa.tr && (
        <p className="text-sm font-medium italic leading-relaxed text-primary dark:text-primary-light">
          {doa.tr}
        </p>
      )}

      <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        {doa.idn}
      </p>

      {doa.tentang && (
        <p className="mt-3 border-t border-slate-100 pt-2.5 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
          Riwayat / Keterangan: {doa.tentang}
        </p>
      )}
    </article>
  );
}
