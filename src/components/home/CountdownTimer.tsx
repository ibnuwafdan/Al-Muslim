import { useState } from 'react';
import { Bell, BellOff, Compass, MapPin, Search, Volume2, VolumeX, X } from 'lucide-react';
import type { CityItem, PrayerSchedule } from '@/types';
import { useCountdown } from '@/hooks/useCountdown';
import { formatGregorianDate, formatHijriDate } from '@/utils/date';
import { ADZAN_VOICES, playAdzanSound, stopAdzanSound } from '@/utils/audio';

interface CountdownTimerProps {
  cityName: string;
  jadwal?: PrayerSchedule;
  cities: CityItem[];
  onSelectCity: (city: CityItem) => void;
  onDetectLocation: () => void;
  detectingLocation: boolean;
  locationError: string | null;
  adzanReminder: boolean;
  onToggleReminder: () => void;
  adzanVoiceId?: string;
  onSelectAdzanVoice?: (voiceId: string) => void;
}

export function CountdownTimer({
  cityName,
  jadwal,
  cities,
  onSelectCity,
  onDetectLocation,
  detectingLocation,
  locationError,
  adzanReminder,
  onToggleReminder,
  adzanVoiceId = 'makkah',
  onSelectAdzanVoice,
}: CountdownTimerProps) {
  const { nextPrayer, countdownText } = useCountdown(jadwal);
  const [cityModalOpen, setCityModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isPlayingTest, setIsPlayingTest] = useState(false);

  const filteredCities = cities.filter((c) =>
    c.lokasi.toLowerCase().includes(searchQuery.trim().toLowerCase())
  );

  const handleTestAdzan = () => {
    if (isPlayingTest) {
      stopAdzanSound();
      setIsPlayingTest(false);
      return;
    }
    setIsPlayingTest(true);
    playAdzanSound(adzanVoiceId, () => setIsPlayingTest(false));
  };

  return (
    <>
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-primary to-primary-dark p-5 text-white shadow-lg sm:p-7">
        <div
          className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-white/10 blur-2xl"
          aria-hidden="true"
        />
        <div className="relative grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
          {/* Left: Date, Countdown & Location */}
          <div className="space-y-4 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center rounded-full bg-accent px-3.5 py-1 text-xs font-bold text-white shadow-sm">
                {formatHijriDate()}
              </span>
              <span className="text-xs font-medium text-emerald-100">
                {formatGregorianDate()}
              </span>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-emerald-100/90">
                Menuju Waktu {nextPrayer?.label ?? 'Sholat Berikutnya'}
              </p>
              <div className="mt-1.5 flex flex-wrap items-baseline gap-3">
                <span className="font-mono text-3xl font-extrabold tracking-tight sm:text-5xl">
                  {countdownText}
                </span>
                {nextPrayer && (
                  <span className="rounded-xl bg-white/15 px-3 py-1 text-xs font-bold backdrop-blur-sm">
                    Pukul {nextPrayer.time}
                  </span>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setCityModalOpen(true)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-white/15 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-sm transition hover:bg-white/25"
              >
                <MapPin className="h-4 w-4 text-amber-300" />
                <span>{cityName}</span>
              </button>

              <button
                type="button"
                onClick={onDetectLocation}
                disabled={detectingLocation}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-white/10 px-3.5 py-2 text-xs font-medium text-emerald-50 transition hover:bg-white/20 disabled:opacity-60"
              >
                <Compass className="h-4 w-4" />
                <span>{detectingLocation ? 'Mendeteksi...' : 'Gunakan Lokasi Saya'}</span>
              </button>
            </div>
            {locationError && (
              <p className="text-xs text-amber-200">{locationError}</p>
            )}
          </div>

          {/* Right: Adzan Controls Panel */}
          <div className="flex flex-col gap-2.5 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm lg:col-span-5">
            <button
              type="button"
              onClick={onToggleReminder}
              className={`inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition ${
                adzanReminder
                  ? 'bg-accent text-white shadow-sm'
                  : 'bg-white/15 text-white hover:bg-white/25'
              }`}
            >
              {adzanReminder ? <Bell className="h-4 w-4" /> : <BellOff className="h-4 w-4" />}
              <span>Pengingat Adzan: {adzanReminder ? 'Aktif' : 'Nonaktif'}</span>
            </button>

            {onSelectAdzanVoice && (
              <label className="flex min-h-[44px] w-full items-center rounded-xl bg-white/15 px-3 py-1.5 text-xs font-semibold text-white">
                <span className="sr-only">Pilih Suara Adzan Imam Internasional</span>
                <select
                  value={adzanVoiceId}
                  onChange={(e) => {
                    onSelectAdzanVoice(e.target.value);
                    if (isPlayingTest) {
                      stopAdzanSound();
                      setIsPlayingTest(false);
                    }
                  }}
                  aria-label="Pilih Suara Adzan"
                  className="w-full bg-transparent text-xs font-semibold text-white outline-none [&>option]:bg-primary-dark [&>option]:text-white"
                >
                  {ADZAN_VOICES.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.label} ({v.origin})
                    </option>
                  ))}
                </select>
              </label>
            )}

            <button
              type="button"
              onClick={handleTestAdzan}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-2 text-xs font-bold text-primary shadow-sm transition hover:bg-emerald-50"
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

      {cityModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/60 p-0 backdrop-blur-sm sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Pilih Kota atau Kabupaten"
        >
          <div className="flex max-h-[85vh] w-full max-w-lg flex-col rounded-t-3xl bg-white p-5 shadow-2xl dark:bg-surface-cardDark sm:rounded-3xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-bold text-ink-light dark:text-ink-dark">
                Pilih Kota / Kabupaten
              </h2>
              <button
                type="button"
                onClick={() => setCityModalOpen(false)}
                aria-label="Tutup pilihan kota"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative mb-3">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari kota atau kabupaten (misal: Surabaya, Bandung)..."
                className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-surface-light pl-10 pr-4 text-sm text-ink-light outline-none focus:border-primary dark:border-slate-700 dark:bg-surface-dark dark:text-ink-dark"
                autoFocus
              />
            </div>

            <div className="flex-1 space-y-1 overflow-y-auto pr-1">
              {filteredCities.length === 0 ? (
                <p className="py-8 text-center text-sm text-slate-500 dark:text-slate-400">
                  {cities.length === 0
                    ? 'Daftar kota belum tersedia.'
                    : 'Kota tidak ditemukan.'}
                </p>
              ) : (
                filteredCities.slice(0, 80).map((city) => (
                  <button
                    key={city.id}
                    type="button"
                    onClick={() => {
                      onSelectCity(city);
                      setCityModalOpen(false);
                      setSearchQuery('');
                    }}
                    className={`flex min-h-[44px] w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition ${
                      city.lokasi === cityName
                        ? 'bg-primary text-white'
                        : 'text-ink-light hover:bg-slate-100 dark:text-ink-dark dark:hover:bg-slate-800'
                    }`}
                  >
                    <span>{city.lokasi}</span>
                    {city.lokasi === cityName && (
                      <span className="text-xs font-semibold opacity-90">Aktif</span>
                    )}
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
