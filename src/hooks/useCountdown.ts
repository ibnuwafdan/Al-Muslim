import { useEffect, useState } from 'react';
import type { PrayerSchedule } from '@/types';
import { formatCountdown, getNextWajibPrayer, type NextPrayerInfo } from '@/utils/date';

export function useCountdown(jadwal?: PrayerSchedule) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const nextPrayer: NextPrayerInfo | null = jadwal ? getNextWajibPrayer(jadwal, now) : null;
  const countdownText = nextPrayer ? formatCountdown(nextPrayer.remainingSeconds) : '--:--:--';

  return {
    now,
    nextPrayer,
    countdownText,
  };
}
