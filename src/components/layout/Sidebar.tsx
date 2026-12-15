import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Capacitor } from '@capacitor/core';
import { useQuery } from '@tanstack/react-query';
import {
  BookOpen,
  ChevronsLeft,
  ChevronsRight,
  Clock,
  Compass,
  Download,
  HandHeart,
  Home,
  MapPin,
  Thermometer,
  X,
} from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { useAppState } from '@/hooks/usePrefs';
import { usePWAInstall } from '@/hooks/usePWAInstall';
import { fetchCityWeather } from '@/services/apiWeather';

function BrandLogo({ size = 'md' }: { size?: 'sm' | 'md' }) {
  const sizeClass = size === 'sm' ? 'h-10 w-10' : 'h-12 w-12';
  return (
    <div
      className={`flex ${sizeClass} shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-[#F6F5F0] shadow-sm ring-1 ring-slate-200/80 dark:ring-slate-700`}
    >
      <img
        src="/icons/al-muslim-logo.jpg"
        alt="Logo Al-Muslim"
        className="h-full w-full scale-125 object-cover"
      />
    </div>
  );
}

export const NAV_ITEMS = [
  { to: '/', label: 'Beranda', icon: Home, end: true },
  { to: '/sholat', label: 'Sholat', icon: Clock, end: false },
  { to: '/quran', label: "Al-Qur'an", icon: BookOpen, end: false },
  { to: '/doa', label: 'Doa & Tasbih', icon: HandHeart, end: false },
  { to: '/alat', label: 'Alat Bantu', icon: Compass, end: false },
];

export function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useLocalStorage<boolean>(
    'al_muslim_sidebar_collapsed',
    false
  );
  const { prefs } = useAppState();
  const { canPrompt, isInstalled, isIOS, installApp } = usePWAInstall();
  const showInstallButton = !isInstalled && !Capacitor.isNativePlatform();
  const isAndroidBrowser =
    typeof navigator !== 'undefined' && /Android/i.test(navigator.userAgent);
  const [installHelpOpen, setInstallHelpOpen] = useState(false);
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const weatherQuery = useQuery({
    queryKey: ['city-weather', prefs.cityName],
    queryFn: () => fetchCityWeather(prefs.cityName),
    staleTime: 1000 * 60 * 5,
    refetchInterval: 1000 * 60 * 5,
  });

  const liveClockText = (() => {
    try {
      return new Intl.DateTimeFormat('en-GB', {
        timeZone: weatherQuery.data?.timeZone || undefined,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      }).format(now);
    } catch {
      return [now.getHours(), now.getMinutes(), now.getSeconds()]
        .map((n) => String(n).padStart(2, '0'))
        .join(':');
    }
  })();

  return (
    <>
      {/* Mobile Top Bar */}
      <header className="sticky top-0 z-40 flex items-center justify-between border-b border-slate-200/80 bg-white/90 px-4 py-2.5 backdrop-blur-md dark:border-slate-800 dark:bg-surface-dark/90 md:hidden">
        <NavLink to="/" className="flex items-center gap-2.5">
          <BrandLogo size="sm" />
          <div>
            <span className="block text-sm font-bold leading-tight text-ink-light dark:text-ink-dark">
              Al-Muslim
            </span>
            <span className="block text-[10px] font-medium text-slate-500 dark:text-slate-400">
              Pendamping Ibadah Harian
            </span>
          </div>
        </NavLink>

        <div className="flex items-center gap-2">
          {showInstallButton && (
            <button
              type="button"
              onClick={() => {
                if (isAndroidBrowser || !canPrompt) {
                  setInstallHelpOpen(true);
                } else {
                  installApp();
                }
              }}
              aria-label="Unduh Aplikasi"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-primary px-3 py-1.5 text-xs font-bold text-white shadow-sm transition hover:bg-primary-dark"
            >
              <Download className="h-3.5 w-3.5 shrink-0" />
              <span>Unduh</span>
            </button>
          )}
          <ThemeToggle />
        </div>
      </header>

      {/* Desktop Left Sidebar */}
      <aside
        className={`hidden transition-all duration-200 md:sticky md:top-0 md:flex md:h-screen md:shrink-0 md:flex-col md:justify-between md:border-r md:border-[#C8C2B4] md:bg-white md:p-3 md:shadow-[2px_0_12px_rgba(30,41,59,0.05)] dark:md:border-slate-700 dark:md:bg-surface-cardDark/95 ${
          isCollapsed ? 'md:w-20' : 'md:w-72 md:p-4'
        }`}
      >
        <div className="space-y-5">
          <div
            className={`flex items-center ${
              isCollapsed ? 'justify-center' : 'justify-between gap-2 px-1'
            } pt-1`}
          >
            {!isCollapsed && (
              <NavLink
                to="/"
                title="Al-Muslim"
                className="flex min-w-0 items-center gap-3"
              >
                <BrandLogo />
                <div className="min-w-0">
                  <span className="block text-base font-extrabold leading-tight tracking-tight text-ink-light dark:text-ink-dark">
                    Al-Muslim
                  </span>
                  <span className="block whitespace-nowrap text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    Pendamping Ibadah Harian
                  </span>
                </div>
              </NavLink>
            )}

            <button
              type="button"
              onClick={() => setIsCollapsed((prev) => !prev)}
              aria-label={isCollapsed ? 'Buka sidebar navigasi' : 'Tutup sidebar navigasi'}
              title={isCollapsed ? 'Buka Sidebar' : 'Tutup Sidebar'}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:bg-slate-100 hover:text-primary dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              {isCollapsed ? (
                <ChevronsRight className="h-5 w-5" />
              ) : (
                <ChevronsLeft className="h-5 w-5" />
              )}
            </button>
          </div>

          <nav className="space-y-1.5" aria-label="Navigasi Utama">
            {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                title={label}
                aria-label={label}
                className={({ isActive }) =>
                  `flex min-h-[44px] items-center rounded-xl text-sm font-semibold transition ${
                    isCollapsed ? 'justify-center px-2 py-2.5' : 'gap-3 px-3.5 py-2.5'
                  } ${
                    isActive
                      ? 'bg-primary text-white shadow-sm'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-primary dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-primary-light'
                  }`
                }
              >
                <Icon className="h-5 w-5 shrink-0" />
                {!isCollapsed && <span className="truncate">{label}</span>}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="space-y-3 pt-2">
          {!isCollapsed && (
            <>
              <div className="flex items-center gap-2 px-0.5">
                <ThemeToggle />

                {showInstallButton && (
                  <button
                    type="button"
                    onClick={() => {
                      if (isAndroidBrowser || !canPrompt) {
                        setInstallHelpOpen(true);
                      } else {
                        installApp();
                      }
                    }}
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-3 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-primary-dark"
                  >
                    <Download className="h-4 w-4 shrink-0" />
                    <span>Unduh Aplikasi</span>
                  </button>
                )}
              </div>

              <div className="rounded-2xl border border-primary/25 bg-gradient-to-br from-emerald-50/90 to-white p-3.5 shadow-sm dark:border-primary-light/25 dark:from-emerald-950/40 dark:to-surface-dark">
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="rounded-md bg-primary px-2 py-0.5 font-bold text-white">
                    Waktu Lokal
                  </span>
                  {weatherQuery.data?.zoneLabel && (
                    <span className="rounded-md bg-accent/15 px-2 py-0.5 font-bold text-accent">
                      {weatherQuery.data.zoneLabel}
                    </span>
                  )}
                </div>

                <div className="mt-2.5 flex items-center justify-between gap-2">
                  <span className="font-mono text-2xl font-extrabold tracking-tight text-ink-light dark:text-ink-dark">
                    {liveClockText}
                  </span>
                  {weatherQuery.data ? (
                    <div className="inline-flex items-center gap-1 rounded-xl bg-white/85 px-2.5 py-1.5 shadow-sm dark:bg-surface-cardDark">
                      <Thermometer className="h-3.5 w-3.5 shrink-0 text-accent" />
                      <span className="text-xs font-extrabold text-ink-light dark:text-ink-dark">
                        {weatherQuery.data.temperatureC}°C
                      </span>
                    </div>
                  ) : (
                    <span className="text-[11px] font-medium text-slate-400">...</span>
                  )}
                </div>

                <div className="mt-2 flex items-center gap-1.5 border-t border-primary/10 pt-2 text-[11px] font-semibold text-slate-600 dark:border-slate-700/70 dark:text-slate-300">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-primary dark:text-primary-light" />
                  <span className="truncate">{prefs.cityName}</span>
                </div>
              </div>
            </>
          )}

          {isCollapsed && (
            <div className="flex flex-col items-center gap-2">
              {showInstallButton && (
                <button
                  type="button"
                  onClick={() => {
                    if (isAndroidBrowser || !canPrompt) {
                      setInstallHelpOpen(true);
                    } else {
                      installApp();
                    }
                  }}
                  title="Unduh Aplikasi"
                  aria-label="Unduh Aplikasi"
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl bg-primary text-white shadow-sm transition hover:bg-primary-dark"
                >
                  <Download className="h-4 w-4" />
                </button>
              )}
              <ThemeToggle />
            </div>
          )}
        </div>
      </aside>

      {installHelpOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Cara Mengunduh Aplikasi Al-Muslim"
        >
          <div className="w-full max-w-sm rounded-3xl bg-white p-5 shadow-2xl dark:bg-surface-cardDark">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-base font-bold text-ink-light dark:text-ink-dark">
                Pasang Aplikasi Al-Muslim
              </h3>
              <button
                type="button"
                onClick={() => setInstallHelpOpen(false)}
                aria-label="Tutup panduan pasang aplikasi"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {isIOS
                ? 'Di browser Safari iPhone/iPad, tekan ikon Bagikan (Share) di bawah layar lalu pilih "Tambah ke Layar Utama" (Add to Home Screen).'
                : isAndroidBrowser
                  ? 'Pilih versi Android Native (.apk) untuk fitur pengingat adzan penuh di latar belakang, atau pasang versi Web (PWA).'
                  : 'Anda dapat mengunduh file APK Android untuk HP, atau memasang versi Web (PWA) di perangkat ini.'}
            </p>
            <div className="mt-4 flex flex-col gap-2">
              <a
                href="/Al-Muslim.apk"
                download="Al-Muslim.apk"
                onClick={() => setInstallHelpOpen(false)}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 text-xs font-bold text-white shadow-sm hover:bg-primary-dark"
              >
                <Download className="h-4 w-4" />
                <span>Unduh Aplikasi Android (.apk)</span>
              </a>
              {canPrompt && (
                <button
                  type="button"
                  onClick={async () => {
                    setInstallHelpOpen(false);
                    await installApp();
                  }}
                  className="min-h-[40px] w-full rounded-xl border border-slate-200 px-4 text-xs font-bold text-ink-light hover:bg-slate-100 dark:border-slate-700 dark:text-ink-dark dark:hover:bg-slate-800"
                >
                  Pasang Versi Web (PWA)
                </button>
              )}
              <button
                type="button"
                onClick={() => setInstallHelpOpen(false)}
                className="min-h-[36px] w-full rounded-xl px-4 text-xs font-semibold text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
