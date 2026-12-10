import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, Layers, Search } from 'lucide-react';
import type { SurahSummary } from '@/types';
import { useAppState } from '@/hooks/usePrefs';
import { JUZ_LIST } from '@/data/juzData';

interface SurahListProps {
  surahs: SurahSummary[];
}

export function SurahList({ surahs }: SurahListProps) {
  const [query, setQuery] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'juz' | 'Mekah' | 'Madinah' | 'bookmarks'>('all');
  const { bookmarks } = useAppState();

  const filtered = surahs.filter((s) => {
    const q = query.trim().toLowerCase();
    const matchesSearch =
      !q ||
      s.namaLatin.toLowerCase().includes(q) ||
      s.arti.toLowerCase().includes(q) ||
      String(s.nomor) === q;

    if (!matchesSearch) return false;
    if (filterType === 'Mekah') return s.tempatTurun === 'Mekah';
    if (filterType === 'Madinah') return s.tempatTurun === 'Madinah';
    return true;
  });

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari surat (nama, arti, atau nomor 1–114)..."
            className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm text-ink-light outline-none transition focus:border-primary dark:border-slate-700 dark:bg-surface-cardDark dark:text-ink-dark"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { id: 'all', label: 'Semua (114)' },
            { id: 'juz', label: 'Per Juz (30)' },
            { id: 'Mekah', label: 'Makkiyah' },
            { id: 'Madinah', label: 'Madaniyah' },
            { id: 'bookmarks', label: `Bookmark (${bookmarks.length})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilterType(tab.id as typeof filterType)}
              className={`min-h-[40px] rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                filterType === tab.id
                  ? 'bg-primary text-white shadow-sm'
                  : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-surface-cardDark dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {filterType === 'juz' ? (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {JUZ_LIST.filter((j) => {
            const q = query.trim().toLowerCase();
            if (!q) return true;
            return (
              `juz ${j.juz}`.includes(q) ||
              String(j.juz) === q ||
              j.startSurahName.toLowerCase().includes(q) ||
              j.endSurahName.toLowerCase().includes(q)
            );
          }).map((juz) => (
            <Link
              key={juz.juz}
              to={`/quran/${juz.startSurah}#ayat-${juz.startAyah}`}
              className="group flex items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md dark:border-slate-800 dark:bg-surface-cardDark"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 text-sm font-extrabold text-accent">
                  {juz.juz}
                </div>
                <div>
                  <h3 className="text-sm font-bold text-ink-light group-hover:text-primary dark:text-ink-dark dark:group-hover:text-primary-light">
                    Juz {juz.juz}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {juz.startSurahName} ({juz.startAyah}) &ndash; {juz.endSurahName} ({juz.endAyah})
                  </p>
                </div>
              </div>
              <Layers className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-primary" />
            </Link>
          ))}
        </div>
      ) : filterType === 'bookmarks' ? (
        bookmarks.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center dark:border-slate-700">
            <Bookmark className="mx-auto mb-2 h-8 w-8 text-slate-400" />
            <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
              Belum ada ayat yang disimpan ke bookmark.
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Buka surat lalu tekan ikon bookmark pada ayat pilihan Anda.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {bookmarks.map((bm) => (
              <Link
                key={`${bm.surahNumber}-${bm.ayahNumber}`}
                to={`/quran/${bm.surahNumber}#ayat-${bm.ayahNumber}`}
                className="flex items-center justify-between rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm transition hover:border-primary/40 dark:border-slate-800 dark:bg-surface-cardDark"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/15 text-accent">
                    <Bookmark className="h-5 w-5 fill-current" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-ink-light dark:text-ink-dark">
                      QS. {bm.surahName}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Ayat {bm.ayahNumber}
                    </p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-primary dark:text-primary-light">
                  Buka &rarr;
                </span>
              </Link>
            ))}
          </div>
        )
      ) : filtered.length === 0 ? (
        <p className="py-10 text-center text-sm text-slate-500 dark:text-slate-400">
          Surat tidak ditemukan untuk kata kunci &ldquo;{query}&rdquo;.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {filtered.map((surah) => (
            <Link
              key={surah.nomor}
              to={`/quran/${surah.nomor}`}
              className="group flex items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md dark:border-slate-800 dark:bg-surface-cardDark"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 text-sm font-bold text-accent">
                  {surah.nomor}
                </div>
                <div>
                  <h3 className="text-sm font-bold text-ink-light group-hover:text-primary dark:text-ink-dark dark:group-hover:text-primary-light">
                    {surah.namaLatin}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {surah.arti} &bull; {surah.jumlahAyat} Ayat
                  </p>
                  <span className="mt-1 inline-block rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                    {surah.tempatTurun === 'Mekah' ? 'Makkiyah' : 'Madaniyah'}
                  </span>
                </div>
              </div>

              <span className="arabic-text text-xl font-bold text-primary dark:text-primary-light">
                {surah.nama}
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
