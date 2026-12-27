import { Capacitor } from '@capacitor/core';
import { LocalNotifications } from '@capacitor/local-notifications';
import type { PrayerSchedule } from '@/types';

const PRAYER_IDS: Array<{ id: number; key: keyof Omit<PrayerSchedule, 'tanggal'>; label: string }> = [
  { id: 101, key: 'subuh', label: 'Subuh' },
  { id: 102, key: 'dzuhur', label: 'Dzuhur' },
  { id: 103, key: 'ashar', label: 'Ashar' },
  { id: 104, key: 'maghrib', label: 'Maghrib' },
  { id: 105, key: 'isya', label: 'Isya' },
];

export async function syncNativeAdzanNotifications(
  enabled: boolean,
  cityName: string,
  jadwal?: PrayerSchedule
): Promise<void> {
  if (!Capacitor.isNativePlatform()) return;

  try {
    await LocalNotifications.cancel({
      notifications: PRAYER_IDS.map((p) => ({ id: p.id })),
    });

    if (!enabled || !jadwal) return;

    const perm = await LocalNotifications.requestPermissions();
    if (perm.display !== 'granted') return;

    await LocalNotifications.createChannel({
      id: 'adzan-alarm-v2',
      name: 'Alarm Adzan Waktu Sholat',
      description: 'Alarm suara adzan keras saat masuk waktu sholat (harus dimatikan manual)',
      importance: 5,
      visibility: 1,
      sound: 'adzan_makkah.mp3',
      vibration: true,
    });

    const notifications = PRAYER_IDS.map((p) => {
      const match = jadwal[p.key].match(/(\d{1,2}):(\d{2})/);
      const hour = match ? Number(match[1]) : 0;
      const minute = match ? Number(match[2]) : 0;

      return {
        id: p.id,
        title: `Waktu Sholat ${p.label}`,
        body: `Telah masuk waktu sholat ${p.label} (${jadwal[p.key]}) untuk ${cityName}. Ketuk untuk mematikan adzan.`,
        channelId: 'adzan-alarm-v2',
        sound: 'adzan_makkah.mp3',
        ongoing: true,
        autoCancel: false,
        schedule: {
          on: { hour, minute },
          repeats: true,
          allowWhileIdle: true,
        },
      };
    });

    await LocalNotifications.schedule({ notifications });
  } catch {
    // Ignore native scheduling errors
  }
}
