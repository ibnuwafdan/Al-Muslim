import { useEffect, useRef, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { BellRing, VolumeX } from 'lucide-react';
import { useAppState } from '@/hooks/usePrefs';
import { fetchTodayPrayerSchedule } from '@/services/apiSholat';
import { fetchCityWeather } from '@/services/apiWeather';
import { playAdzanSound, stopAdzanSound } from '@/utils/audio';
import { syncNativeAdzanNotifications } from '@/utils/nativeAdzan';

function getCurrentHHMMInTimeZone(timeZone?: string): { dateKey: string; hhmm: string } {
  const now = new Date();
  try {
    const timeStr = new Intl.DateTimeFormat('en-GB', {
      timeZone: timeZone || undefined,
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(now);
    const dateStr = new Intl.DateTimeFormat('en-CA', {
      timeZone: timeZone || undefined,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(now);
    return { dateKey: dateStr, hhmm: timeStr };
  } catch {
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    return { dateKey: `${y}-${m}-${d}`, hhmm: `${hh}:${mm}` };
  }
}

export function AdzanScheduler() {
  const { prefs } = useAppState();
  const [activeAlert, setActiveAlert] = useState<{ label: string; time: string } | null>(null);
  const lastTriggeredRef = useRef<string>('');

  const scheduleQuery = useQuery({
    queryKey: ['prayer-schedule', prefs.cityId, prefs.cityName],
    queryFn: () => fetchTodayPrayerSchedule(prefs.cityId, prefs.cityName),
    staleTime: 1000 * 60 * 30,
  });

  const weatherQuery = useQuery({
    queryKey: ['city-weather', prefs.cityName],
    queryFn: () => fetchCityWeather(prefs.cityName),
    staleTime: 1000 * 60 * 5,
  });

  useEffect(() => {
    syncNativeAdzanNotifications(
      prefs.adzanReminder,
      prefs.cityName,
      scheduleQuery.data?.jadwal
    );
  }, [prefs.adzanReminder, prefs.cityName, scheduleQuery.data?.jadwal]);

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

    const checkNow = () => {
      const { dateKey, hhmm } = getCurrentHHMMInTimeZone(weatherQuery.data?.timeZone);
      const match = checkList.find((p) => p.time.slice(0, 5) === hhmm);
      const triggerKey = `${dateKey}-${match?.label}-${hhmm}`;

      if (match && lastTriggeredRef.current !== triggerKey) {
        lastTriggeredRef.current = triggerKey;
        setActiveAlert({ label: match.label, time: match.time });
        playAdzanSound(prefs.adzanVoiceId ?? 'makkah', () => {
          setActiveAlert(null);
        });

        if ('Notification' in window && Notification.permission === 'granted') {
          new Notification(`Waktu Sholat ${match.label}`, {
            body: `Telah masuk waktu sholat ${match.label} (${match.time}) untuk wilayah ${prefs.cityName}.`,
            icon: '/icons/icon-192x192.png',
          });
        }
      }
    };

    checkNow();
    const timer = window.setInterval(checkNow, 5000);
    return () => window.clearInterval(timer);
  }, [
    prefs.adzanReminder,
    prefs.adzanVoiceId,
    prefs.cityName,
    scheduleQuery.data,
    weatherQuery.data?.timeZone,
  ]);

  if (!activeAlert) return null;

  return (
    <div className="fixed left-1/2 top-4 z-50 w-[92%] max-w-md -translate-x-1/2 rounded-2xl border border-accent bg-primary p-4 text-white shadow-2xl">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 animate-bounce items-center justify-center rounded-xl bg-accent text-white">
            <BellRing className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-100">
              Waktu Sholat Telah Tiba
            </p>
            <p className="text-sm font-extrabold">
              {activeAlert.label} &bull; Pukul {activeAlert.time} ({prefs.cityName})
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            stopAdzanSound();
            setActiveAlert(null);
          }}
          className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-xl bg-white px-3 py-1.5 text-xs font-bold text-primary shadow-sm hover:bg-emerald-50"
        >
          <VolumeX className="h-4 w-4 text-rose-600" />
          <span>Hentikan</span>
        </button>
      </div>
    </div>
  );
}
