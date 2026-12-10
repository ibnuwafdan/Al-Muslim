import type { PrayerSchedule } from '@/types';

export function formatGregorianDate(date: Date = new Date()): string {
  return new Intl.DateTimeFormat('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

export function formatHijriDate(date: Date = new Date()): string {
  try {
    return new Intl.DateTimeFormat('id-ID-u-ca-islamic-umalqura', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(date);
  } catch {
    return new Intl.DateTimeFormat('id-ID-u-ca-islamic', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(date);
  }
}

export interface NextPrayerInfo {
  key: keyof Omit<PrayerSchedule, 'tanggal'>;
  label: string;
  time: string;
  remainingSeconds: number;
}

const PRAYER_SEQUENCE: Array<{ key: keyof Omit<PrayerSchedule, 'tanggal'>; label: string }> = [
  { key: 'imsak', label: 'Imsak' },
  { key: 'subuh', label: 'Subuh' },
  { key: 'terbit', label: 'Terbit' },
  { key: 'dhuha', label: 'Dhuha' },
  { key: 'dzuhur', label: 'Dzuhur' },
  { key: 'ashar', label: 'Ashar' },
  { key: 'maghrib', label: 'Maghrib' },
  { key: 'isya', label: 'Isya' },
];

const WAJIB_PRAYERS: Array<{ key: keyof Omit<PrayerSchedule, 'tanggal'>; label: string }> = [
  { key: 'subuh', label: 'Subuh' },
  { key: 'dzuhur', label: 'Dzuhur' },
  { key: 'ashar', label: 'Ashar' },
  { key: 'maghrib', label: 'Maghrib' },
  { key: 'isya', label: 'Isya' },
];

export { PRAYER_SEQUENCE };

function parseTimeToTodayDate(timeStr: string, now: Date): Date | null {
  const match = timeStr.match(/(\d{1,2}):(\d{2})/);
  if (!match) return null;
  const target = new Date(now);
  target.setHours(Number(match[1]), Number(match[2]), 0, 0);
  return target;
}

export function getNextWajibPrayer(
  jadwal: PrayerSchedule,
  now: Date = new Date()
): NextPrayerInfo | null {
  for (const item of WAJIB_PRAYERS) {
    const timeStr = jadwal[item.key];
    const target = parseTimeToTodayDate(timeStr, now);
    if (target && target.getTime() > now.getTime()) {
      return {
        key: item.key,
        label: item.label,
        time: timeStr,
        remainingSeconds: Math.floor((target.getTime() - now.getTime()) / 1000),
      };
    }
  }

  // After Isya, count down to tomorrow's Subuh
  const subuhTomorrow = parseTimeToTodayDate(jadwal.subuh, now);
  if (subuhTomorrow) {
    subuhTomorrow.setDate(subuhTomorrow.getDate() + 1);
    return {
      key: 'subuh',
      label: 'Subuh',
      time: jadwal.subuh,
      remainingSeconds: Math.floor((subuhTomorrow.getTime() - now.getTime()) / 1000),
    };
  }

  return null;
}

export function formatCountdown(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const hours = Math.floor(safe / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const seconds = safe % 60;
  return [hours, minutes, seconds].map((n) => String(n).padStart(2, '0')).join(':');
}
