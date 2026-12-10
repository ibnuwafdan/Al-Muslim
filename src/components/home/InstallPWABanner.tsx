import { useState } from 'react';
import { Download, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '@/hooks/usePWAInstall';

export function InstallPWABanner() {
  const { canPrompt, isInstalled, isIOS, installApp } = usePWAInstall();
  const [dismissed, setDismissed] = useState(false);
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled || dismissed) return null;

  return (
    <section className="rounded-2xl border border-accent/30 bg-gradient-to-r from-amber-50 to-emerald-50/70 p-4 shadow-sm dark:border-accent/30 dark:from-amber-950/30 dark:to-emerald-950/30">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent text-white shadow-sm">
            <Smartphone className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-ink-light dark:text-ink-dark">
              Pasang Aplikasi Al-Muslim (PWA)
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              Akses lebih cepat langsung dari layar utama HP Anda, ringan &amp; mendukung mode offline.
            </p>
            {showIOSGuide && (
              <p className="mt-1.5 rounded-lg bg-white/80 px-2.5 py-1.5 text-[11px] font-medium text-slate-700 dark:bg-surface-cardDark dark:text-slate-200">
                Di Safari iPhone/iPad: tekan ikon <strong>Bagikan (Share)</strong> lalu pilih{' '}
                <strong>Tambah ke Layar Utama (Add to Home Screen)</strong>.
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 self-end sm:self-center">
          {canPrompt ? (
            <button
              type="button"
              onClick={installApp}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-primary-dark"
            >
              <Download className="h-4 w-4" />
              <span>Pasang Sekarang</span>
            </button>
          ) : isIOS ? (
            <button
              type="button"
              onClick={() => setShowIOSGuide((v) => !v)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-primary-dark"
            >
              <Download className="h-4 w-4" />
              <span>Cara Pasang (iOS)</span>
            </button>
          ) : (
            <span className="rounded-xl bg-white/70 px-3 py-1.5 text-[11px] font-semibold text-slate-600 dark:bg-surface-cardDark dark:text-slate-300">
              Gunakan menu browser &rarr; Install App
            </span>
          )}

          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label="Tutup banner pasang aplikasi"
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl text-slate-500 hover:bg-white/60 dark:text-slate-400 dark:hover:bg-slate-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
