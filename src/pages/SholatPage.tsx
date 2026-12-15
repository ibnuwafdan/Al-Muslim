import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import {
  Bell,
  BellOff,
  BookOpenCheck,
  CalendarDays,
  Clock,
  Compass,
  MapPin,
  Settings2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  fetchAllCities,
  fetchMonthlyPrayerSchedule,
  fetchTodayPrayerSchedule,
} from '@/services/apiSholat';
import { useAppState } from '@/hooks/usePrefs';
import { useGeolocation } from '@/hooks/useGeolocation';
import { CountdownTimer } from '@/components/home/CountdownTimer';
import { PrayerCard } from '@/components/home/PrayerCard';
import { QiblaCompass } from '@/components/tools/QiblaCompass';
import { PanduanIbadahView } from '@/components/sholat/PanduanIbadahView';
import { ErrorState } from '@/components/common/ErrorState';
import { SkeletonBlock } from '@/components/common/Skeleton';
import { ADZAN_VOICES, playAdzanSound, stopAdzanSound, unlockAudioPlayback } from '@/utils/audio';

type SholatTab = 'today' | 'monthly' | 'qibla' | 'panduan' | 'settings';

const MONTH_NAMES = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
];

export function SholatPage() {
  const { prefs, updatePrefs } = useAppState();
  const { requestLocation, loading: geoLoading, error: geoError } = useGeolocation();
  const [activeTab, setActiveTab] = useState<SholatTab>('today');
  const [geoMessage, setGeoMessage] = useState<string | null>(null);
  const [isPlayingTest, setIsPlayingTest] = useState(false);

  const now = new Date();
  const [selectedMonth, setSelectedMonth] = useState(now.getMonth() + 1);
  const [selectedYear, setSelectedYear] = useState(now.getFullYear());

  const citiesQuery = useQuery({
    queryKey: ['cities'],
    queryFn: fetchAllCities,
    staleTime: 1000 * 60 * 60 * 24,
  });

  const scheduleQuery = useQuery({
    queryKey: ['prayer-schedule', prefs.cityId, prefs.cityName],
    queryFn: () => fetchTodayPrayerSchedule(prefs.cityId, prefs.cityName),
    staleTime: 1000 * 60 * 30,
  });

  const monthlyQuery = useQuery({
    queryKey: ['prayer-monthly', prefs.cityId, prefs.cityName, selectedYear, selectedMonth],
    queryFn: () =>
      fetchMonthlyPrayerSchedule(prefs.cityId, selectedYear, selectedMonth, prefs.cityName),
    enabled: activeTab === 'monthly',
    staleTime: 1000 * 60 * 60 * 12,
  });

  const handleDetectLocation = async () => {
    setGeoMessage(null);
    const coords = await requestLocation();
    if (!coords) return;

    try {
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

        const matched = (citiesQuery.data ?? []).find((c) => c.lokasi.includes(cleaned));
        if (matched) {
          updatePrefs({ cityId: matched.id, cityName: matched.lokasi });
          setGeoMessage(`Lokasi terdeteksi: ${matched.lokasi}`);
          return;
        }
      }
      setGeoMessage('Koordinat GPS aktif. Pilih kota terdekat secara manual jika belum sesuai.');
    } catch {
      setGeoMessage('Gagal mencocokkan nama kota otomatis.');
    }
  };

  const handleToggleReminder = async () => {
    const nextState = !prefs.adzanReminder;
    if (nextState) {
      unlockAudioPlayback();
      if ('Notification' in window && Notification.permission === 'default') {
        await Notification.requestPermission();
      }
    }
    updatePrefs({ adzanReminder: nextState });
  };

  const handleTestAdzan = () => {
    if (isPlayingTest) {
      stopAdzanSound();
      setIsPlayingTest(false);
      return;
    }
    setIsPlayingTest(true);
    playAdzanSound(prefs.adzanVoiceId ?? 'makkah', () => setIsPlayingTest(false));
  };

  const todayDateStr = String(now.getDate()).padStart(2, '0');

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-white shadow-sm">
            <Clock className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold tracking-tight text-ink-light dark:text-ink-dark">
              Jadwal Sholat &amp; Arah Kiblat
            </h1>
            <p className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
              <MapPin className="h-3.5 w-3.5 text-primary" />
              <span>{prefs.cityName} &bull; Standar Kemenag RI</span>
            </p>
          </div>
        </div>
      </div>

      {/* Sub-navigation tabs */}
      <div className="flex flex-wrap gap-1.5 rounded-2xl border border-slate-200/80 bg-white p-1.5 dark:border-slate-800 dark:bg-surface-cardDark">
        {[
          { id: 'today', label: 'Jadwal Hari Ini', icon: Clock },
          { id: 'monthly', label: 'Jadwal Bulanan', icon: CalendarDays },
          { id: 'qibla', label: 'Arah Kiblat', icon: Compass },
          { id: 'panduan', label: 'Panduan Wudhu & Sholat', icon: BookOpenCheck },
          { id: 'settings', label: 'Metode & Notifikasi', icon: Settings2 },
        ].map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setActiveTab(id as SholatTab)}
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

      {activeTab === 'today' && (
        <div className="space-y-5">
          <CountdownTimer
            cityName={prefs.cityName}
            jadwal={scheduleQuery.data?.jadwal}
            cities={citiesQuery.data ?? []}
            onSelectCity={(city) => updatePrefs({ cityId: city.id, cityName: city.lokasi })}
            onDetectLocation={handleDetectLocation}
            detectingLocation={geoLoading}
            locationError={geoError || geoMessage}
            adzanReminder={prefs.adzanReminder}
            onToggleReminder={handleToggleReminder}
            adzanVoiceId={prefs.adzanVoiceId ?? 'makkah'}
            onSelectAdzanVoice={(adzanVoiceId) => updatePrefs({ adzanVoiceId })}
          />

          {scheduleQuery.isLoading ? (
            <SkeletonBlock className="h-56 w-full rounded-3xl" />
          ) : scheduleQuery.isError ? (
            <ErrorState
              title="Jadwal Sholat Gagal Dimuat"
              onRetry={() => scheduleQuery.refetch()}
            />
          ) : (
            scheduleQuery.data && <PrayerCard jadwal={scheduleQuery.data.jadwal} />
          )}
        </div>
      )}

      {activeTab === 'monthly' && (
        <section className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-surface-cardDark">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-ink-light dark:text-ink-dark">
                Jadwal Sholat Bulanan — {prefs.cityName}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Menampilkan jadwal Imsakiyah &amp; 5 waktu sholat satu bulan penuh
              </p>
            </div>

            <div className="flex items-center gap-2">
              <select
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(Number(e.target.value))}
                aria-label="Pilih Bulan"
                className="min-h-[40px] rounded-xl border border-slate-200 bg-surface-light px-3 text-xs font-semibold outline-none dark:border-slate-700 dark:bg-surface-dark"
              >
                {MONTH_NAMES.map((name, i) => (
                  <option key={name} value={i + 1}>
                    {name}
                  </option>
                ))}
              </select>

              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(Number(e.target.value))}
                aria-label="Pilih Tahun"
                className="min-h-[40px] rounded-xl border border-slate-200 bg-surface-light px-3 text-xs font-semibold outline-none dark:border-slate-700 dark:bg-surface-dark"
              >
                {[now.getFullYear() - 1, now.getFullYear(), now.getFullYear() + 1].map((yr) => (
                  <option key={yr} value={yr}>
                    {yr}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {monthlyQuery.isLoading ? (
            <div className="space-y-2">
              {Array.from({ length: 8 }).map((_, i) => (
                <SkeletonBlock key={i} className="h-10 w-full" />
              ))}
            </div>
          ) : monthlyQuery.isError ? (
            <ErrorState
              title="Jadwal Bulanan Tidak Tersedia"
              onRetry={() => monthlyQuery.refetch()}
            />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500 dark:border-slate-700 dark:text-slate-400">
                    <th className="py-2.5 pr-3 font-semibold">Tanggal</th>
                    <th className="px-2 py-2.5 font-semibold">Imsak</th>
                    <th className="px-2 py-2.5 font-semibold">Subuh</th>
                    <th className="px-2 py-2.5 font-semibold">Dzuhur</th>
                    <th className="px-2 py-2.5 font-semibold">Ashar</th>
                    <th className="px-2 py-2.5 font-semibold">Maghrib</th>
                    <th className="py-2.5 pl-2 font-semibold">Isya</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {(monthlyQuery.data ?? []).map((row, idx) => {
                    const isToday =
                      selectedMonth === now.getMonth() + 1 &&
                      selectedYear === now.getFullYear() &&
                      row.tanggal?.includes(todayDateStr);
                    return (
                      <tr
                        key={idx}
                        className={
                          isToday
                            ? 'bg-primary/10 font-bold text-primary dark:bg-primary/20 dark:text-primary-light'
                            : 'text-slate-700 dark:text-slate-300'
                        }
                      >
                        <td className="py-2.5 pr-3">{row.tanggal}</td>
                        <td className="px-2 py-2.5 font-mono">{row.imsak}</td>
                        <td className="px-2 py-2.5 font-mono">{row.subuh}</td>
                        <td className="px-2 py-2.5 font-mono">{row.dzuhur}</td>
                        <td className="px-2 py-2.5 font-mono">{row.ashar}</td>
                        <td className="px-2 py-2.5 font-mono">{row.maghrib}</td>
                        <td className="py-2.5 pl-2 font-mono">{row.isya}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}

      {activeTab === 'qibla' && <QiblaCompass />}

      {activeTab === 'panduan' && <PanduanIbadahView />}

      {activeTab === 'settings' && (
        <section className="space-y-4 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-surface-cardDark sm:p-6">
          <div>
            <h2 className="text-base font-bold text-ink-light dark:text-ink-dark">
              Metode Perhitungan &amp; Pengingat Adzan
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Jadwal sholat bersumber dari Kementerian Agama Republik Indonesia (via MyQuran API v3).
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-200/80 bg-surface-light/70 p-4 dark:border-slate-700 dark:bg-surface-dark/60">
              <p className="text-xs text-slate-500 dark:text-slate-400">Kriteria Sudut Subuh</p>
              <p className="mt-1 text-lg font-bold text-primary dark:text-primary-light">20°</p>
            </div>
            <div className="rounded-2xl border border-slate-200/80 bg-surface-light/70 p-4 dark:border-slate-700 dark:bg-surface-dark/60">
              <p className="text-xs text-slate-500 dark:text-slate-400">Kriteria Sudut Isya</p>
              <p className="mt-1 text-lg font-bold text-primary dark:text-primary-light">18°</p>
            </div>
            <div className="rounded-2xl border border-slate-200/80 bg-surface-light/70 p-4 dark:border-slate-700 dark:bg-surface-dark/60">
              <p className="text-xs text-slate-500 dark:text-slate-400">Ihtiyat (Pengaman)</p>
              <p className="mt-1 text-lg font-bold text-primary dark:text-primary-light">
                ± 2 Menit
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 p-4 dark:border-slate-700">
            <div>
              <p className="text-sm font-bold text-ink-light dark:text-ink-dark">
                Notifikasi &amp; Suara Pengingat Adzan
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Aktifkan pengingat otomatis saat masuk waktu sholat wajib ketika browser terbuka.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <select
                value={prefs.adzanVoiceId ?? 'makkah'}
                onChange={(e) => {
                  updatePrefs({ adzanVoiceId: e.target.value });
                  if (isPlayingTest) {
                    stopAdzanSound();
                    setIsPlayingTest(false);
                  }
                }}
                aria-label="Pilih Suara Adzan"
                className="min-h-[44px] rounded-xl border border-slate-200 bg-surface-light px-3 text-xs font-semibold outline-none dark:border-slate-700 dark:bg-surface-dark"
              >
                {ADZAN_VOICES.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.label} ({v.origin})
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={handleToggleReminder}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition ${
                  prefs.adzanReminder
                    ? 'bg-primary text-white'
                    : 'border border-slate-200 bg-surface-light text-slate-700 dark:border-slate-700 dark:bg-surface-dark dark:text-slate-200'
                }`}
              >
                {prefs.adzanReminder ? (
                  <Bell className="h-4 w-4" />
                ) : (
                  <BellOff className="h-4 w-4" />
                )}
                <span>{prefs.adzanReminder ? 'Pengingat Aktif' : 'Aktifkan Pengingat'}</span>
              </button>

              <button
                type="button"
                onClick={handleTestAdzan}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-primary/30 bg-primary/10 px-4 py-2 text-xs font-bold text-primary transition hover:bg-primary/20 dark:text-primary-light"
              >
                {isPlayingTest ? (
                  <>
                    <VolumeX className="h-4 w-4 text-rose-600" />
                    <span>Hentikan Suara</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="h-4 w-4" />
                    <span>Tes Suara Adzan</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
