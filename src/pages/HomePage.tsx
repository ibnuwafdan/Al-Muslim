import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import {
  BookOpen,
  Bookmark,
  Calculator,
  CalendarDays,
  Compass,
  HandHeart,
  MapPin,
  Quote,
  Sparkles,
} from 'lucide-react';
import { fetchAllCities, fetchTodayPrayerSchedule } from '@/services/apiSholat';
import { useAppState } from '@/hooks/usePrefs';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { useGeolocation } from '@/hooks/useGeolocation';
import { DAILY_QUOTES } from '@/data/dailyQuotes';
import type { TasbihState } from '@/types';
import { CountdownTimer } from '@/components/home/CountdownTimer';
import { PrayerCard } from '@/components/home/PrayerCard';
import { LastReadBanner } from '@/components/home/LastReadBanner';
import { ErrorState } from '@/components/common/ErrorState';
import { SkeletonBlock } from '@/components/common/Skeleton';
import { playAdzanSound } from '@/utils/audio';

const QUICK_FEATURES = [
  {
    to: '/quran',
    title: "Al-Qur'an 30 Juz",
    desc: '114 surat & 30 juz, terjemahan Kemenag, tafsir & murottal',
    icon: BookOpen,
    color: 'bg-emerald-500/10 text-primary dark:text-primary-light',
  },
  {
    to: '/doa',
    title: 'Doa, Yasin & Tasbih',
    desc: 'Doa harian, Yasin, Tahlil, 99 Asmaul Husna & tasbih digital',
    icon: HandHeart,
    color: 'bg-amber-500/10 text-accent',
  },
  {
    to: '/alat?tab=kiblat',
    title: 'Kompas Kiblat',
    desc: 'Penunjuk arah Ka’bah akurat berbasis GPS & sensor',
    icon: Compass,
    color: 'bg-teal-500/10 text-primary dark:text-primary-light',
  },
  {
    to: '/alat?tab=zakat',
    title: 'Kalkulator Zakat',
    desc: 'Hitung Zakat Penghasilan & Zakat Maal sesuai nisab',
    icon: Calculator,
    color: 'bg-amber-500/10 text-accent',
  },
  {
    to: '/alat?tab=kalender',
    title: 'Kalender Hijriah',
    desc: 'Pantau tanggal Hijriah, puasa sunnah & hari besar Islam',
    icon: CalendarDays,
    color: 'bg-emerald-500/10 text-primary dark:text-primary-light',
  },
  {
    to: '/alat?tab=masjid',
    title: 'Masjid Terdekat',
    desc: 'Cari masjid dan musholla dalam radius 5 km dari lokasi Anda',
    icon: MapPin,
    color: 'bg-amber-500/10 text-accent',
  },
];

export function HomePage() {
  const { prefs, updatePrefs, bookmarks } = useAppState();
  const [tasbih] = useLocalStorage<TasbihState>('al_muslim_tasbih', {
    count: 0,
    target: 33,
    label: 'Subhanallah',
  });
  const now = new Date();
  const startOfYear = new Date(now.getFullYear(), 0, 0);
  const dayOfYear = Math.floor((now.getTime() - startOfYear.getTime()) / 86_400_000);
  const dailyQuote = DAILY_QUOTES[dayOfYear % DAILY_QUOTES.length];
  const { requestLocation, loading: geoLoading, error: geoError } = useGeolocation();
  const [geoStatusMessage, setGeoStatusMessage] = useState<string | null>(null);

  const citiesQuery = useQuery({
    queryKey: ['cities'],
    queryFn: fetchAllCities,
    staleTime: 1000 * 60 * 60 * 24, // 24 jam cache sesuai PRD
  });

  const scheduleQuery = useQuery({
    queryKey: ['prayer-schedule', prefs.cityId, prefs.cityName],
    queryFn: () => fetchTodayPrayerSchedule(prefs.cityId, prefs.cityName),
    staleTime: 1000 * 60 * 30,
  });

  const handleDetectLocation = async () => {
    setGeoStatusMessage(null);
    const coords = await requestLocation();
    if (!coords) return;

    try {
      // Reverse geocoding ringan berbasis Nominatim untuk mencocokkan nama kabupaten/kota di daftar MyQuran
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${coords.latitude}&lon=${coords.longitude}&zoom=10`
      );
      if (res.ok) {
        const data = await res.json();
        const rawCity: string =
          data.address?.city ||
          data.address?.county ||
          data.address?.town ||
          data.address?.state_district ||
          '';
        const cleaned = rawCity
          .toUpperCase()
          .replace(/^(KOTA|KABUPATEN|KAB\.?)\s+/i, '')
          .trim();

        const cities = citiesQuery.data ?? [];
        const matched = cities.find((c) => c.lokasi.includes(cleaned));
        if (matched) {
          updatePrefs({ cityId: matched.id, cityName: matched.lokasi });
          setGeoStatusMessage(`Lokasi terdeteksi: ${matched.lokasi}`);
          return;
        }
      }
      setGeoStatusMessage('Koordinat GPS aktif. Silakan pilih kota terdekat secara manual jika belum sesuai.');
    } catch {
      setGeoStatusMessage('Gagal mencocokkan nama kota otomatis. Pilih kota dari daftar.');
    }
  };

  const handleToggleReminder = async () => {
    const nextState = !prefs.adzanReminder;
    if (nextState && 'Notification' in window && Notification.permission === 'default') {
      await Notification.requestPermission();
    }
    updatePrefs({ adzanReminder: nextState });
  };

  // Monitor exact minute match for adzan notification when reminder is active
  useEffect(() => {
    if (!prefs.adzanReminder || !scheduleQuery.data?.jadwal) return;
    const jadwal = scheduleQuery.data.jadwal;
    const checkList = [
      { label: 'Subuh', time: jadwal.subuh },
      { label: 'Dzuhur', time: jadwal.dzuhur },
      { label: 'Ashar', time: jadwal.ashar },
      { label: 'Maghrib', time: jadwal.maghrib },
      { label: 'Isya', time: jadwal.isya },
    ];

    let lastNotified = '';
    const timer = window.setInterval(() => {
      const now = new Date();
      const hhmm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      const match = checkList.find((p) => p.time.startsWith(hhmm));
      if (match && lastNotified !== `${match.label}-${hhmm}`) {
        lastNotified = `${match.label}-${hhmm}`;
        playAdzanSound(prefs.adzanVoiceId ?? 'makkah');
        if ('Notification' in window && Notification.permission === 'granted') {
          new Notification(`Waktu Sholat ${match.label}`, {
            body: `Telah masuk waktu sholat ${match.label} untuk wilayah ${prefs.cityName}.`,
            icon: '/icons/icon-192x192.svg',
          });
        }
      }
    }, 15000);

    return () => window.clearInterval(timer);
  }, [prefs.adzanReminder, prefs.cityName, scheduleQuery.data]);

  return (
    <div className="space-y-5">
      <LastReadBanner />

      <CountdownTimer
        cityName={prefs.cityName}
        jadwal={scheduleQuery.data?.jadwal}
        cities={citiesQuery.data ?? []}
        onSelectCity={(city) => updatePrefs({ cityId: city.id, cityName: city.lokasi })}
        onDetectLocation={handleDetectLocation}
        detectingLocation={geoLoading}
        locationError={geoError || geoStatusMessage}
        adzanReminder={prefs.adzanReminder}
        onToggleReminder={handleToggleReminder}
        adzanVoiceId={prefs.adzanVoiceId ?? 'makkah'}
        onSelectAdzanVoice={(adzanVoiceId) => updatePrefs({ adzanVoiceId })}
      />

      {scheduleQuery.isLoading ? (
        <div className="rounded-3xl border border-slate-200/80 bg-white p-5 dark:border-slate-800 dark:bg-surface-cardDark">
          <SkeletonBlock className="mb-4 h-6 w-48" />
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {Array.from({ length: 8 }).map((_, idx) => (
              <SkeletonBlock key={idx} className="h-20 w-full" />
            ))}
          </div>
        </div>
      ) : scheduleQuery.isError ? (
        <ErrorState
          title="Jadwal Sholat Tidak Dapat Dimuat"
          message="Terjadi kendala saat mengambil jadwal sholat dari server MyQuran."
          onRetry={() => scheduleQuery.refetch()}
        />
      ) : (
        scheduleQuery.data && <PrayerCard jadwal={scheduleQuery.data.jadwal} />
      )}

      <section>
        <h2 className="mb-3 text-base font-bold text-ink-light dark:text-ink-dark">
          Layanan Ibadah
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {QUICK_FEATURES.map(({ to, title, desc, icon: Icon, color }) => (
            <Link
              key={to}
              to={to}
              className="flex items-start gap-3.5 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md dark:border-slate-800 dark:bg-surface-cardDark"
            >
              <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${color}`}>
                <Icon className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-ink-light dark:text-ink-dark">{title}</h3>
                <p className="mt-0.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  {desc}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Ayat / Hadits Mutiara Hari Ini */}
      <section className="rounded-3xl border border-primary/20 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-surface-cardDark sm:p-6">
        <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary dark:text-primary-light">
          <Quote className="h-4 w-4 text-accent" />
          <span>Hikmah &amp; Pengingat Hari Ini</span>
        </div>
        <p className="arabic-text text-right text-2xl font-bold text-ink-light dark:text-ink-dark">
          {dailyQuote.arabic}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          &ldquo;{dailyQuote.translation}&rdquo;
        </p>
        <p className="mt-2 text-xs font-semibold text-accent">{dailyQuote.source}</p>
      </section>

      {/* Ringkasan Aktivitas Ibadah */}
      <section className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Link
          to="/quran"
          className="flex items-center justify-between rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm transition hover:border-primary/40 dark:border-slate-800 dark:bg-surface-cardDark"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/15 text-accent">
              <Bookmark className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Ayat Tersimpan
              </p>
              <p className="text-base font-extrabold text-ink-light dark:text-ink-dark">
                {bookmarks.length} Bookmark
              </p>
            </div>
          </div>
          <span className="text-xs font-bold text-primary dark:text-primary-light">
            Lihat &rarr;
          </span>
        </Link>

        <Link
          to="/doa"
          className="flex items-center justify-between rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm transition hover:border-primary/40 dark:border-slate-800 dark:bg-surface-cardDark"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary dark:text-primary-light">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Tasbih Terakhir ({tasbih.label})
              </p>
              <p className="text-base font-extrabold text-ink-light dark:text-ink-dark">
                {tasbih.count} Hitungan
              </p>
            </div>
          </div>
          <span className="text-xs font-bold text-primary dark:text-primary-light">
            Lanjut &rarr;
          </span>
        </Link>
      </section>
    </div>
  );
}
