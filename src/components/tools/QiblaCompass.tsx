import { Compass, LocateFixed, Smartphone } from 'lucide-react';
import { useQibla } from '@/hooks/useQibla';

export function QiblaCompass() {
  const {
    coords,
    geoLoading,
    geoError,
    requestLocation,
    qiblaBearing,
    directionLabel,
    heading,
    compassActive,
    needsIOSPermission,
    requestCompassPermission,
    needleRotation,
  } = useQibla();

  return (
    <section className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-surface-cardDark sm:p-7">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-bold text-ink-light dark:text-ink-dark">
            Kompas Penunjuk Arah Kiblat
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Menghitung sudut azimuth ke Ka&apos;bah (21.4225° LU, 39.8262° BT) dari lokasi GPS Anda
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={requestLocation}
            disabled={geoLoading}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-primary px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-primary-dark disabled:opacity-60"
          >
            <LocateFixed className="h-4 w-4" />
            <span>{geoLoading ? 'Mencari GPS...' : coords ? 'Perbarui Lokasi GPS' : 'Deteksi Arah Kiblat'}</span>
          </button>

          {needsIOSPermission && !compassActive && (
            <button
              type="button"
              onClick={requestCompassPermission}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-accent bg-accent/10 px-4 py-2 text-xs font-bold text-accent transition hover:bg-accent/20"
            >
              <Smartphone className="h-4 w-4" />
              <span>Aktifkan Sensor Kompas</span>
            </button>
          )}
        </div>
      </div>

      {geoError && (
        <div className="mb-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs font-medium text-amber-800 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-200">
          {geoError}
        </div>
      )}

      <div className="flex flex-col items-center py-4">
        <div className="relative flex h-64 w-64 items-center justify-center sm:h-72 sm:w-72">
          <svg viewBox="0 0 240 240" className="h-full w-full">
            {/* Outer Ring */}
            <circle
              cx="120"
              cy="120"
              r="110"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="text-slate-200 dark:text-slate-700"
            />
            <circle
              cx="120"
              cy="120"
              r="92"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              strokeDasharray="4 4"
              className="text-slate-300 dark:text-slate-700"
            />

            {/* Cardinal Labels */}
            <text
              x="120"
              y="22"
              textAnchor="middle"
              className="fill-rose-600 text-[12px] font-extrabold"
            >
              U
            </text>
            <text
              x="220"
              y="124"
              textAnchor="middle"
              className="fill-slate-400 text-[11px] font-bold"
            >
              T
            </text>
            <text
              x="120"
              y="228"
              textAnchor="middle"
              className="fill-slate-400 text-[11px] font-bold"
            >
              S
            </text>
            <text
              x="20"
              y="124"
              textAnchor="middle"
              className="fill-slate-400 text-[11px] font-bold"
            >
              B
            </text>

            {/* Rotating Qibla Needle */}
            <g
              transform={`rotate(${needleRotation} 120 120)`}
              className="transition-transform duration-300 ease-out"
            >
              {/* North/Qibla Pointer */}
              <polygon points="120,34 130,120 110,120" fill="#0F766E" />
              {/* Tail Pointer */}
              <polygon points="120,206 128,120 112,120" fill="#CBD5E1" />
              {/* Ka'bah Marker at tip */}
              <rect x="112" y="24" width="16" height="16" rx="3" fill="#1E293B" stroke="#D97706" strokeWidth="2" />
              <line x1="112" y1="29" x2="128" y2="29" stroke="#D97706" strokeWidth="1.5" />
            </g>

            {/* Center Hub */}
            <circle cx="120" cy="120" r="8" fill="#D97706" />
          </svg>
        </div>

        {qiblaBearing !== null ? (
          <div className="mt-4 space-y-1 text-center">
            <p className="text-3xl font-extrabold tracking-tight text-primary dark:text-primary-light">
              {qiblaBearing.toFixed(1)}°{' '}
              <span className="text-lg font-bold text-accent">{directionLabel}</span>
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Koordinat Anda: {coords?.latitude.toFixed(4)}, {coords?.longitude.toFixed(4)}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {heading !== null
                ? `Sensor kompas aktif (${Math.round(heading)}° dari Utara)`
                : 'Arahkan bagian atas perangkat/layar ke Utara jika sensor kompas tidak tersedia.'}
            </p>
          </div>
        ) : (
          <div className="mt-4 flex flex-col items-center gap-1 text-center">
            <Compass className="h-5 w-5 text-slate-400" />
            <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
              Tekan tombol &ldquo;Deteksi Arah Kiblat&rdquo; untuk menghitung sudut kiblat dari lokasi Anda.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
