import { useEffect, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import {
  ArrowLeft,
  Brain,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Eye,
  EyeOff,
  Info,
  Maximize2,
  Minimize2,
  PlayCircle,
  Search,
  Volume2,
  X,
} from 'lucide-react';
import { QARI_OPTIONS, fetchSurahDetail, fetchSurahTafsir } from '@/services/apiQuran';
import { useAppState } from '@/hooks/usePrefs';
import { useQuranAudio } from '@/hooks/useQuranAudio';
import type { ArabicFontSize } from '@/types';
import { AyahItem } from '@/components/quran/AyahItem';
import { TafsirModal } from '@/components/quran/TafsirModal';
import { ErrorState } from '@/components/common/ErrorState';
import { SkeletonBlock } from '@/components/common/Skeleton';

const FONT_SIZE_OPTIONS: Array<{ value: ArabicFontSize; label: string }> = [
  { value: 22, label: 'Kecil' },
  { value: 28, label: 'Sedang' },
  { value: 34, label: 'Besar' },
  { value: 40, label: 'Ekstra' },
];

interface SurahDetailPageProps {
  focusMode: boolean;
  onFocusModeChange: (active: boolean) => void;
}

export function SurahDetailPage({ focusMode, onFocusModeChange }: SurahDetailPageProps) {
  const { nomor } = useParams<{ nomor: string }>();
  const surahNumber = Math.min(114, Math.max(1, Number(nomor) || 1));
  const location = useLocation();

  const { prefs, updatePrefs, lastRead, setLastRead, isBookmarked, toggleBookmark } = useAppState();
  const {
    activeSurah,
    playingAyah,
    isPlaying: isAudioPlaying,
    playAyah,
    playFullSurah,
  } = useQuranAudio();

  const [tafsirAyah, setTafsirAyah] = useState<number | null>(null);
  const [muqaddimahOpen, setMuqaddimahOpen] = useState(false);
  const [memorizeMode, setMemorizeMode] = useState(false);
  const [revealedAyahs, setRevealedAyahs] = useState<Record<number, boolean>>({});
  const [ayahSearch, setAyahSearch] = useState('');

  const detailQuery = useQuery({
    queryKey: ['surah-detail', surahNumber],
    queryFn: () => fetchSurahDetail(surahNumber),
    staleTime: 1000 * 60 * 60 * 24,
  });

  const tafsirQuery = useQuery({
    queryKey: ['surah-tafsir', surahNumber],
    queryFn: () => fetchSurahTafsir(surahNumber),
    enabled: tafsirAyah !== null,
    staleTime: 1000 * 60 * 60 * 24,
  });

  // Scroll to hash #ayat-N when loaded
  useEffect(() => {
    if (!detailQuery.data || !location.hash) return;
    const targetId = location.hash.replace('#', '');
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [detailQuery.data, location.hash]);

  // Auto-scroll smoothly to currently playing ayah
  useEffect(() => {
    if (activeSurah?.nomor !== surahNumber || playingAyah === null || playingAyah <= 0) return;
    const el = document.getElementById(`ayat-${playingAyah}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [activeSurah?.nomor, playingAyah, surahNumber]);

  // Reset focus mode & search when leaving surah (audio persists!)
  useEffect(() => {
    setAyahSearch('');
    return () => {
      onFocusModeChange(false);
    };
  }, [onFocusModeChange, surahNumber]);

  const selectedTafsirText =
    tafsirAyah !== null
      ? tafsirQuery.data?.tafsir.find((t) => t.ayat === tafsirAyah)?.teks ?? null
      : null;

  if (detailQuery.isLoading) {
    return (
      <div className="space-y-4">
        <SkeletonBlock className="h-36 w-full rounded-3xl" />
        <SkeletonBlock className="h-44 w-full" />
        <SkeletonBlock className="h-44 w-full" />
      </div>
    );
  }

  if (detailQuery.isError || !detailQuery.data) {
    return (
      <div className="space-y-4">
        <Link
          to="/quran"
          className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-primary dark:text-primary-light"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Kembali ke Daftar Surat</span>
        </Link>
        <ErrorState
          title="Surat Tidak Dapat Dimuat"
          message="Gagal mengambil detail surat dari EQuran.id."
          onRetry={() => detailQuery.refetch()}
        />
      </div>
    );
  }

  const surah = detailQuery.data;

  return (
    <div className="space-y-5 pb-20">
      <div className="flex items-center justify-between gap-2">
        <Link
          to="/quran"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl px-2 text-sm font-semibold text-primary hover:bg-primary/10 dark:text-primary-light"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Daftar Surat</span>
        </Link>

        <button
          type="button"
          onClick={() => onFocusModeChange(!focusMode)}
          className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
            focusMode
              ? 'border-primary bg-primary text-white'
              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-surface-cardDark dark:text-slate-200'
          }`}
        >
          {focusMode ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
          <span>{focusMode ? 'Keluar Mode Fokus' : 'Mode Fokus Baca'}</span>
        </button>
      </div>

      {/* Surah Header Banner */}
      <section className="rounded-3xl bg-gradient-to-br from-primary to-primary-dark p-6 text-white shadow-md">
        <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <div>
            <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
              Surat ke-{surah.nomor} &bull;{' '}
              {surah.tempatTurun === 'Mekah' ? 'Makkiyah' : 'Madaniyah'} &bull; {surah.jumlahAyat}{' '}
              Ayat
            </span>
            <h1 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
              {surah.namaLatin}
            </h1>
            <p className="text-sm text-emerald-100">{surah.arti}</p>
          </div>

          <div className="flex flex-col items-center gap-2 sm:items-end">
            <span className="arabic-text text-4xl font-bold text-amber-200">{surah.nama}</span>
            <button
              type="button"
              onClick={() => playFullSurah(surah, prefs.qariId)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-white px-4 py-2 text-xs font-bold text-primary shadow-sm transition hover:bg-emerald-50"
            >
              <PlayCircle className="h-4 w-4" />
              <span>Putar Surat Penuh</span>
            </button>
          </div>
        </div>
      </section>

      {/* Info & Keutamaan Surat (Muqaddimah) */}
      {surah.deskripsi && (
        <section className="rounded-2xl border border-slate-200/80 bg-white shadow-sm dark:border-slate-800 dark:bg-surface-cardDark">
          <button
            type="button"
            onClick={() => setMuqaddimahOpen((v) => !v)}
            className="flex min-h-[48px] w-full items-center justify-between gap-3 px-4 py-3 text-left"
          >
            <span className="flex items-center gap-2 text-xs font-bold text-primary dark:text-primary-light sm:text-sm">
              <Info className="h-4 w-4 shrink-0 text-accent" />
              <span>Info &amp; Keutamaan Surat ({surah.namaLatin})</span>
            </span>
            {muqaddimahOpen ? (
              <ChevronUp className="h-4 w-4 shrink-0 text-slate-400" />
            ) : (
              <ChevronDown className="h-4 w-4 shrink-0 text-slate-400" />
            )}
          </button>

          {muqaddimahOpen && (
            <div className="border-t border-slate-100 px-4 py-3.5 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:text-slate-300 sm:text-sm">
              {surah.deskripsi.replace(/<[^>]+>/g, '')}
            </div>
          )}
        </section>
      )}

      {/* Typography & Audio Controls */}
      <section className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-sm dark:border-slate-800 dark:bg-surface-cardDark">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            Ukuran Arab:
          </span>
          {FONT_SIZE_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => updatePrefs({ arabicFontSize: opt.value })}
              className={`min-h-[36px] rounded-lg px-2.5 text-xs font-semibold transition ${
                prefs.arabicFontSize === opt.value
                  ? 'bg-primary text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setMemorizeMode((v) => !v);
              setRevealedAyahs({});
            }}
            className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold transition ${
              memorizeMode
                ? 'border-accent bg-accent text-white shadow-sm'
                : 'border-slate-200 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800'
            }`}
          >
            <Brain className="h-4 w-4" />
            <span>{memorizeMode ? 'Mode Hafalan: Aktif' : 'Mode Hafalan'}</span>
          </button>

          <button
            type="button"
            onClick={() => updatePrefs({ showLatin: !prefs.showLatin })}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-200 px-3 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {prefs.showLatin ? <Eye className="h-4 w-4 text-primary" /> : <EyeOff className="h-4 w-4" />}
            <span>Latin: {prefs.showLatin ? 'Tampil' : 'Sembunyi'}</span>
          </button>

          <label className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-200 px-2.5 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-200">
            <Volume2 className="h-4 w-4 text-primary" />
            <select
              value={prefs.qariId}
              onChange={(e) => updatePrefs({ qariId: e.target.value })}
              aria-label="Pilih Qari"
              className="max-w-[185px] truncate bg-transparent text-xs font-semibold outline-none dark:bg-surface-cardDark sm:max-w-none"
            >
              {QARI_OPTIONS.map((q) => (
                <option key={q.id} value={q.id}>
                  {q.name} ({q.origin})
                </option>
              ))}
            </select>
          </label>
        </div>
      </section>

      {/* Pencarian Ayat di Dalam Surat */}
      <div className="relative">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={ayahSearch}
          onChange={(e) => setAyahSearch(e.target.value)}
          placeholder="Cari nomor ayat atau kata dalam terjemahan (misal: 5, sabar, rahmat)..."
          className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-white pl-10 pr-10 text-sm text-ink-light outline-none transition focus:border-primary dark:border-slate-700 dark:bg-surface-cardDark dark:text-ink-dark"
        />
        {ayahSearch && (
          <button
            type="button"
            onClick={() => setAyahSearch('')}
            aria-label="Hapus pencarian ayat"
            className="absolute right-2 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Bismillah header for surahs except Al-Fatihah (1) & At-Taubah (9) */}
      {surah.nomor !== 1 && surah.nomor !== 9 && !ayahSearch.trim() && (
        <div className="rounded-2xl border border-slate-200/70 bg-white py-5 text-center dark:border-slate-800 dark:bg-surface-cardDark">
          <p className="arabic-text text-3xl font-bold text-primary dark:text-primary-light">
            بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ
          </p>
        </div>
      )}

      {/* Ayah List */}
      <div className="space-y-3.5">
        {surah.ayat
          .filter((ayah) => {
            const q = ayahSearch.trim().toLowerCase();
            if (!q) return true;
            return (
              String(ayah.nomorAyat) === q ||
              ayah.teksIndonesia.toLowerCase().includes(q) ||
              ayah.teksLatin.toLowerCase().includes(q)
            );
          })
          .map((ayah) => {
            const isThisSurahPlaying = activeSurah?.nomor === surah.nomor;
            return (
              <AyahItem
                key={ayah.nomorAyat}
                ayah={ayah}
                arabicFontSize={prefs.arabicFontSize}
                showLatin={prefs.showLatin}
                memorizeMode={memorizeMode}
                isRevealed={Boolean(revealedAyahs[ayah.nomorAyat])}
                onToggleReveal={() =>
                  setRevealedAyahs((prev) => ({
                    ...prev,
                    [ayah.nomorAyat]: !prev[ayah.nomorAyat],
                  }))
                }
                isActive={isThisSurahPlaying && playingAyah === ayah.nomorAyat}
                isPlaying={isThisSurahPlaying && playingAyah === ayah.nomorAyat && isAudioPlaying}
                isBookmarked={isBookmarked(surah.nomor, ayah.nomorAyat)}
                isLastRead={
                  lastRead?.surahNumber === surah.nomor && lastRead?.ayahNumber === ayah.nomorAyat
                }
                onTogglePlay={() => playAyah(surah, ayah.nomorAyat, prefs.qariId)}
                onOpenTafsir={() => setTafsirAyah(ayah.nomorAyat)}
                onToggleBookmark={() =>
                  toggleBookmark({
                    surahNumber: surah.nomor,
                    surahName: surah.namaLatin,
                    ayahNumber: ayah.nomorAyat,
                  })
                }
                onMarkLastRead={() =>
                  setLastRead({
                    surahNumber: surah.nomor,
                    surahName: surah.namaLatin,
                    ayahNumber: ayah.nomorAyat,
                    updatedAt: new Date().toISOString(),
                  })
                }
              />
            );
          })}
      </div>

      {/* Prev / Next Surah Footer */}
      <div className="flex items-center justify-between gap-3 pt-2">
        {surah.suratSebelumnya ? (
          <Link
            to={`/quran/${surah.suratSebelumnya.nomor}`}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-ink-light hover:border-primary dark:border-slate-700 dark:bg-surface-cardDark dark:text-ink-dark"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>{surah.suratSebelumnya.namaLatin}</span>
          </Link>
        ) : (
          <span />
        )}

        {surah.suratSelanjutnya && (
          <Link
            to={`/quran/${surah.suratSelanjutnya.nomor}`}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-primary px-4 py-2 text-xs font-bold text-white hover:bg-primary-dark"
          >
            <span>{surah.suratSelanjutnya.namaLatin}</span>
            <ChevronRight className="h-4 w-4" />
          </Link>
        )}
      </div>

      <TafsirModal
        isOpen={tafsirAyah !== null}
        surahName={surah.namaLatin}
        ayahNumber={tafsirAyah}
        tafsirText={selectedTafsirText}
        isLoading={tafsirQuery.isLoading}
        isError={tafsirQuery.isError}
        onClose={() => setTafsirAyah(null)}
      />
    </div>
  );
}
