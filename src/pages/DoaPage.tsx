import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import {
  BookMarked,
  HandHeart,
  Heart,
  ScrollText,
  Sparkles,
  Star,
  SunMoon,
} from 'lucide-react';
import { fetchAllDoa } from '@/services/apiDoa';
import { EXTRA_DOA_LIST } from '@/data/extraDoaData';
import { CategoryFilter } from '@/components/doa/CategoryFilter';
import { DoaCard } from '@/components/doa/DoaCard';
import { DigitalTasbih } from '@/components/doa/DigitalTasbih';
import { AsmaulHusnaView } from '@/components/doa/AsmaulHusnaView';
import { YasinTahlilView } from '@/components/doa/YasinTahlilView';
import { DzikirPagiPetangView } from '@/components/doa/DzikirPagiPetangView';
import { SholawatView } from '@/components/doa/SholawatView';
import { ArbainView } from '@/components/doa/ArbainView';
import { ErrorState } from '@/components/common/ErrorState';
import { SkeletonBlock } from '@/components/common/Skeleton';

type DoaTab = 'doa' | 'dzikir' | 'sholawat' | 'yasin' | 'arbain' | 'asmaul' | 'tasbih';

export function DoaPage() {
  const [activeTab, setActiveTab] = useState<DoaTab>('doa');
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');

  const doaQuery = useQuery({
    queryKey: ['doa-all'],
    queryFn: () => fetchAllDoa(),
    enabled: activeTab === 'doa',
    staleTime: 1000 * 60 * 60 * 24,
  });

  const allDoa = useMemo(() => {
    const apiItems = doaQuery.data ?? [];
    const seenNames = new Set(apiItems.map((d) => (d.nama ?? '').trim().toLowerCase()));
    const extras = EXTRA_DOA_LIST.filter(
      (e) => !seenNames.has(e.nama.trim().toLowerCase())
    );
    return [...apiItems, ...extras];
  }, [doaQuery.data]);

  const categories = useMemo(() => {
    return Array.from(new Set(allDoa.map((d) => d.grup).filter(Boolean)));
  }, [allDoa]);

  const filteredDoa = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allDoa.filter((d) => {
      const matchesCat = selectedCategory === 'Semua' || d.grup === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        (d.nama ?? '').toLowerCase().includes(q) ||
        (d.grup ?? '').toLowerCase().includes(q) ||
        (d.idn ?? '').toLowerCase().includes(q) ||
        (d.tr ?? '').toLowerCase().includes(q) ||
        (Array.isArray(d.tag) && d.tag.some((t) => String(t).toLowerCase().includes(q)))
      );
    });
  }, [allDoa, search, selectedCategory]);

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-white shadow-sm">
          <HandHeart className="h-5 w-5" />
        </div>
        <div>
          <h1 className="text-xl font-extrabold tracking-tight text-ink-light dark:text-ink-dark">
            Doa, Yasin, Asmaul Husna &amp; Tasbih
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Bacaan harian, Yasin &amp; Tahlil, 99 Asmaul Husna, dan tasbih digital interaktif
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5 rounded-2xl border border-slate-200/80 bg-white p-1.5 dark:border-slate-800 dark:bg-surface-cardDark">
        {[
          { id: 'doa', label: 'Kumpulan Doa', icon: HandHeart },
          { id: 'dzikir', label: 'Dzikir Pagi/Petang', icon: SunMoon },
          { id: 'sholawat', label: 'Sholawat', icon: Heart },
          { id: 'yasin', label: 'Yasin & Tahlil', icon: BookMarked },
          { id: 'arbain', label: 'Hadits Arbain', icon: ScrollText },
          { id: 'asmaul', label: '99 Asmaul Husna', icon: Star },
          { id: 'tasbih', label: 'Tasbih Digital', icon: Sparkles },
        ].map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setActiveTab(id as DoaTab)}
            className={`inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition sm:flex-initial ${
              activeTab === id
                ? 'bg-primary text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            <Icon className="h-4 w-4 shrink-0" />
            <span>{label}</span>
          </button>
        ))}
      </div>

      {activeTab === 'tasbih' && <DigitalTasbih />}
      {activeTab === 'dzikir' && <DzikirPagiPetangView />}
      {activeTab === 'sholawat' && <SholawatView />}
      {activeTab === 'yasin' && <YasinTahlilView />}
      {activeTab === 'arbain' && <ArbainView />}
      {activeTab === 'asmaul' && <AsmaulHusnaView />}

      {activeTab === 'doa' && (
        <div className="space-y-4">
          <CategoryFilter
            search={search}
            onSearchChange={setSearch}
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />

          {search.trim() !== '' && (
            <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-300">
              <span>
                Menampilkan <strong>{filteredDoa.length}</strong> doa untuk kata kunci &ldquo;{search.trim()}&rdquo;
              </span>
              <button
                type="button"
                onClick={() => setSearch('')}
                className="font-semibold text-primary hover:underline dark:text-primary-light"
              >
                Hapus pencarian
              </button>
            </div>
          )}

          {doaQuery.isLoading ? (
            <div className="space-y-3">
              {Array.from({ length: 5 }).map((_, idx) => (
                <SkeletonBlock key={idx} className="h-44 w-full" />
              ))}
            </div>
          ) : doaQuery.isError ? (
            <ErrorState
              title="Kumpulan Doa Gagal Dimuat"
              message="Tidak dapat terhubung ke API Doa EQuran.id."
              onRetry={() => doaQuery.refetch()}
            />
          ) : filteredDoa.length === 0 ? (
            <p className="py-10 text-center text-sm text-slate-500 dark:text-slate-400">
              Tidak ada doa yang sesuai dengan pencarian Anda.
            </p>
          ) : (
            <div className="space-y-3.5">
              {filteredDoa.map((doa) => (
                <DoaCard key={doa.id} doa={doa} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
