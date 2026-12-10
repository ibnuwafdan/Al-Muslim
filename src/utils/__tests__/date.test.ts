import { describe, expect, it } from 'vitest';
import type { PrayerSchedule } from '@/types';
import { formatCountdown, getNextWajibPrayer } from '../date';

const SAMPLE_JADWAL: PrayerSchedule = {
  tanggal: 'Kamis, 10/12/2026',
  imsak: '03:35',
  subuh: '03:45',
  terbit: '05:05',
  dhuha: '05:33',
  dzuhur: '11:28',
  ashar: '14:53',
  maghrib: '17:44',
  isya: '19:00',
};

describe('date & prayer countdown utils', () => {
  it('formats countdown seconds into HH:MM:SS', () => {
    expect(formatCountdown(0)).toBe('00:00:00');
    expect(formatCountdown(65)).toBe('00:01:05');
    expect(formatCountdown(3661)).toBe('01:01:01');
    expect(formatCountdown(-10)).toBe('00:00:00');
  });

  it('selects Subuh when current time is early morning before Subuh', () => {
    const now = new Date(2026, 11, 10, 2, 15, 0);
    const next = getNextWajibPrayer(SAMPLE_JADWAL, now);
    expect(next?.label).toBe('Subuh');
    expect(next?.time).toBe('03:45');
    expect(next?.remainingSeconds).toBe(90 * 60);
  });

  it('selects Ashar when current time is between Dzuhur and Ashar', () => {
    const now = new Date(2026, 11, 10, 13, 0, 0);
    const next = getNextWajibPrayer(SAMPLE_JADWAL, now);
    expect(next?.label).toBe('Ashar');
    expect(next?.time).toBe('14:53');
  });

  it('wraps to tomorrow Subuh when current time is after Isya', () => {
    const now = new Date(2026, 11, 10, 21, 0, 0);
    const next = getNextWajibPrayer(SAMPLE_JADWAL, now);
    expect(next?.label).toBe('Subuh');
    expect(next?.remainingSeconds).toBe((6 * 60 + 45) * 60);
  });
});
