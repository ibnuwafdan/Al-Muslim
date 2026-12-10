import { useQuery } from '@tanstack/react-query';
import { BookOpen } from 'lucide-react';
import { fetchAllSurahs } from '@/services/apiQuran';
import { SurahList } from '@/components/quran/SurahList';
import { LastReadBanner } from '@/components/home/LastReadBanner';
import { ErrorState } from '@/components/common/ErrorState';
import { SkeletonBlock } from '@/components/common/Skeleton';

export function QuranPage() {
  const surahsQuery = useQuery({
    queryKey: ['surahs'],
    queryFn: fetchAllSurahs,
    staleTime: 1000 * 60 * 60 * 24, // 24 jam cache sesuai PRD
  });

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-white shadow-sm">
          <BookOpen className="h-5 w-5" />
        </div>
        <div>
          <h1 className="text-xl font-extrabold tracking-tight text-ink-light dark:text-ink-dark">
            Al-Qur&apos;an Digital 30 Juz
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            114 Surat &bull; Teks Arab, Latin, Terjemahan Kemenag, Tafsir &amp; Murottal
          </p>
        </div>
      </div>

      <LastReadBanner />

      {surahsQuery.isLoading ? (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {Array.from({ length: 10 }).map((_, idx) => (
            <SkeletonBlock key={idx} className="h-24 w-full" />
          ))}
        </div>
      ) : surahsQuery.isError ? (
        <ErrorState
          title="Daftar Surat Gagal Dimuat"
          message="Tidak dapat terhubung ke API EQuran.id. Pastikan koneksi internet aktif lalu coba muat ulang."
          onRetry={() => surahsQuery.refetch()}
        />
      ) : (
        <SurahList surahs={surahsQuery.data ?? []} />
      )}
    </div>
  );
}
