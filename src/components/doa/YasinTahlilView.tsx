import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Check, Copy } from 'lucide-react';
import { fetchSurahDetail } from '@/services/apiQuran';
import { DOA_TAHLIL, DOA_YASIN, TAHLIL_ITEMS, type BacaanItem } from '@/data/yasinTahlilData';
import { ErrorState } from '@/components/common/ErrorState';
import { SkeletonBlock } from '@/components/common/Skeleton';

function BacaanCard({ item }: { item: BacaanItem }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const text = `${item.title}\n\n${item.arabic}\n\n${item.latin}\n\nArtinya: ${item.translation}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <article className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-surface-cardDark">
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <h3 className="text-sm font-bold text-ink-light dark:text-ink-dark sm:text-base">
            {item.title}
          </h3>
          {item.repeat && (
            <span className="rounded-full bg-accent/15 px-2.5 py-0.5 text-[11px] font-bold text-accent">
              {item.repeat}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-slate-200 px-3 text-xs font-semibold text-slate-600 transition hover:border-primary hover:text-primary dark:border-slate-700 dark:text-slate-300"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
          <span>{copied ? 'Tersalin' : 'Salin'}</span>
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
}

export function YasinTahlilView() {
  const [subTab, setSubTab] = useState<'yasin' | 'tahlil'>('yasin');

  const yasinQuery = useQuery({
    queryKey: ['surah-detail', 36],
    queryFn: () => fetchSurahDetail(36),
    enabled: subTab === 'yasin',
    staleTime: 1000 * 60 * 60 * 24,
  });

  return (
    <div className="space-y-4">
      <div className="inline-flex rounded-2xl border border-slate-200 bg-white p-1 dark:border-slate-700 dark:bg-surface-cardDark">
        <button
          type="button"
          onClick={() => setSubTab('yasin')}
          className={`min-h-[40px] rounded-xl px-4 text-xs font-bold transition ${
            subTab === 'yasin'
              ? 'bg-primary text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-300'
          }`}
        >
          Surat Yasin &amp; Doa Yasin
        </button>
        <button
          type="button"
          onClick={() => setSubTab('tahlil')}
          className={`min-h-[40px] rounded-xl px-4 text-xs font-bold transition ${
            subTab === 'tahlil'
              ? 'bg-primary text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-300'
          }`}
        >
          Tahlil &amp; Doa Tahlil
        </button>
      </div>

      {subTab === 'yasin' ? (
        <div className="space-y-4">
          <div className="rounded-2xl bg-gradient-to-r from-primary to-primary-dark p-5 text-white shadow-sm">
            <h2 className="text-lg font-extrabold">Surat Yasin (83 Ayat) &amp; Doa Yasin</h2>
            <p className="text-xs text-emerald-100">
              Lengkap dengan teks Arab, transliterasi Latin, terjemahan Kemenag, dan Doa setelah membaca Yasin.
            </p>
          </div>

          {yasinQuery.isLoading ? (
            <div className="space-y-3">
              {Array.from({ length: 4 }).map((_, i) => (
                <SkeletonBlock key={i} className="h-36 w-full" />
              ))}
            </div>
          ) : yasinQuery.isError ? (
            <ErrorState
              title="Surat Yasin Gagal Dimuat"
              onRetry={() => yasinQuery.refetch()}
            />
          ) : (
            <>
              <div className="space-y-3">
                {yasinQuery.data?.ayat.map((ayah) => (
                  <article
                    key={ayah.nomorAyat}
                    className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-surface-cardDark"
                  >
                    <span className="mb-2 inline-flex h-8 min-w-[32px] items-center justify-center rounded-lg border border-accent/40 bg-accent/10 px-2 text-xs font-bold text-accent">
                      {ayah.nomorAyat}
                    </span>
                    <p className="arabic-text text-right text-2xl text-ink-light dark:text-ink-dark sm:text-[28px]">
                      {ayah.teksArab}
                    </p>
                    <p className="mt-2.5 text-sm font-medium italic text-primary dark:text-primary-light">
                      {ayah.teksLatin}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                      {ayah.teksIndonesia}
                    </p>
                  </article>
                ))}
              </div>

              <div className="pt-2">
                <BacaanCard item={DOA_YASIN} />
              </div>
            </>
          )}
        </div>
      ) : (
        <div className="space-y-3.5">
          <div className="rounded-2xl bg-gradient-to-r from-primary to-primary-dark p-5 text-white shadow-sm">
            <h2 className="text-lg font-extrabold">Susunan Bacaan Tahlil &amp; Doa Arwah</h2>
            <p className="text-xs text-emerald-100">
              Bacaan tahlil ringkas dan lengkap beserta Doa Tahlil.
            </p>
          </div>
          {TAHLIL_ITEMS.map((item) => (
            <BacaanCard key={item.id} item={item} />
          ))}
          <BacaanCard item={DOA_TAHLIL} />
        </div>
      )}
    </div>
  );
}
