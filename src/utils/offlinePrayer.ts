import { CalculationMethod, Coordinates, Madhab, PrayerTimes } from 'adhan';
import type { PrayerSchedule } from '@/types';

const DAY_NAMES_ID = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

export const OFFLINE_CITY_COORDS: Record<string, { latitude: number; longitude: number }> = {
  SURABAYA: { latitude: -7.2575, longitude: 112.7521 },
  JAKARTA: { latitude: -6.2088, longitude: 106.8456 },
  BANDUNG: { latitude: -6.9175, longitude: 107.6191 },
  SEMARANG: { latitude: -6.9667, longitude: 110.4167 },
  YOGYAKARTA: { latitude: -7.7956, longitude: 110.3695 },
  MALANG: { latitude: -7.9666, longitude: 112.6326 },
  MEDAN: { latitude: 3.5952, longitude: 98.6722 },
  MAKASSAR: { latitude: -5.1477, longitude: 119.4327 },
  DENPASAR: { latitude: -8.6705, longitude: 115.2126 },
  PALEMBANG: { latitude: -2.9761, longitude: 104.7754 },
  BALIKPAPAN: { latitude: -1.2379, longitude: 116.8529 },
  BANJARMASIN: { latitude: -3.3186, longitude: 114.5944 },
  JAYAPURA: { latitude: -2.5916, longitude: 140.669 },
  'BANDA ACEH': { latitude: 5.5483, longitude: 95.3238 },
  PADANG: { latitude: -0.9471, longitude: 100.4172 },
  PEKANBARU: { latitude: 0.5071, longitude: 101.4478 },
  PONTIANAK: { latitude: -0.0263, longitude: 109.3425 },
  MANADO: { latitude: 1.4748, longitude: 124.8421 },
  MATARAM: { latitude: -8.5833, longitude: 116.1167 },
  KEDIRI: { latitude: -7.848, longitude: 112.0178 },
  SIDOARJO: { latitude: -7.4478, longitude: 112.7183 },
  GRESIK: { latitude: -7.1566, longitude: 112.6555 },
  BOGOR: { latitude: -6.5971, longitude: 106.806 },
  DEPOK: { latitude: -6.4025, longitude: 106.7942 },
  TANGERANG: { latitude: -6.1783, longitude: 106.6319 },
  BEKASI: { latitude: -6.2383, longitude: 106.9756 },
  SOLO: { latitude: -7.5755, longitude: 110.8243 },
  SURAKARTA: { latitude: -7.5755, longitude: 110.8243 },
};

function formatHHMM(date: Date): string {
  const h = String(date.getHours()).padStart(2, '0');
  const m = String(date.getMinutes()).padStart(2, '0');
  return `${h}:${m}`;
}

function formatDateID(date: Date): string {
  const day = DAY_NAMES_ID[date.getDay()] ?? '';
  const dd = String(date.getDate()).padStart(2, '0');
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const yyyy = date.getFullYear();
  return `${day}, ${dd}/${mm}/${yyyy}`;
}

export function findOfflineCoords(
  cityName: string
): { latitude: number; longitude: number } | null {
  const upper = cityName.toUpperCase();
  for (const [key, coords] of Object.entries(OFFLINE_CITY_COORDS)) {
    if (upper.includes(key)) return coords;
  }
  return null;
}

export function calculateOfflinePrayerSchedule(
  latitude: number,
  longitude: number,
  date: Date = new Date()
): PrayerSchedule {
  const params = CalculationMethod.Singapore();
  params.fajrAngle = 20;
  params.ishaAngle = 18;
  params.madhab = Madhab.Shafi;
  // Koreksi +2 menit agar tidak mendahului adzan masjid setempat
  params.adjustments = {
    fajr: 2,
    sunrise: 0,
    dhuhr: 2,
    asr: 2,
    maghrib: 2,
    isha: 2,
  };

  const times = new PrayerTimes(new Coordinates(latitude, longitude), date, params);
  const imsakDate = new Date(times.fajr.getTime() - 10 * 60 * 1000);
  const dhuhaDate = new Date(times.sunrise.getTime() + 28 * 60 * 1000);

  return {
    tanggal: formatDateID(date),
    imsak: formatHHMM(imsakDate),
    subuh: formatHHMM(times.fajr),
    terbit: formatHHMM(times.sunrise),
    dhuha: formatHHMM(dhuhaDate),
    dzuhur: formatHHMM(times.dhuhr),
    ashar: formatHHMM(times.asr),
    maghrib: formatHHMM(times.maghrib),
    isya: formatHHMM(times.isha),
  };
}
