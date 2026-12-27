import type { CityItem, PrayerSchedule, PrayerTodayResponse } from '@/types';
import { resolveCityCoordinates } from './apiWeather';
import { calculateOfflinePrayerSchedule, findOfflineCoords } from '@/utils/offlinePrayer';

const MYQURAN_BASE = 'https://api.myquran.com/v3/sholat';
const ALADHAN_BASE = 'https://api.aladhan.com/v1';

const DAY_NAMES_ID = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

function stripTzSuffix(timeStr?: string): string {
  if (!timeStr) return '--:--';
  const match = timeStr.match(/(\d{1,2}:\d{2})/);
  return match ? match[1].padStart(5, '0') : timeStr;
}

function addMinutesToTime(hhmm: string, minutesToAdd: number): string {
  const match = hhmm.match(/^(\d{1,2}):(\d{2})$/);
  if (!match) return '--:--';
  const total = Number(match[1]) * 60 + Number(match[2]) + minutesToAdd;
  const normalized = ((total % 1440) + 1440) % 1440;
  const h = Math.floor(normalized / 60);
  const m = normalized % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

function formatDateIndonesianFromDDMMYYYY(ddmmyyyy: string): string {
  const [dd, mm, yyyy] = ddmmyyyy.split('-').map(Number);
  if (!dd || !mm || !yyyy) return ddmmyyyy;
  const d = new Date(yyyy, mm - 1, dd);
  const dayName = DAY_NAMES_ID[d.getDay()] ?? '';
  return `${dayName}, ${String(dd).padStart(2, '0')}/${String(mm).padStart(2, '0')}/${yyyy}`;
}

function mapAladhanTimingsToSchedule(
  timings: Record<string, string>,
  tanggalLabel: string
): PrayerSchedule {
  const terbit = stripTzSuffix(timings.Sunrise);
  return {
    tanggal: tanggalLabel,
    imsak: stripTzSuffix(timings.Imsak),
    subuh: stripTzSuffix(timings.Fajr),
    terbit,
    dhuha: addMinutesToTime(terbit, 28),
    dzuhur: stripTzSuffix(timings.Dhuhr),
    ashar: stripTzSuffix(timings.Asr),
    maghrib: stripTzSuffix(timings.Maghrib),
    isya: stripTzSuffix(timings.Isha),
  };
}

export async function fetchAllCities(): Promise<CityItem[]> {
  const res = await fetch(`${MYQURAN_BASE}/kabkota/semua`);
  if (!res.ok) {
    throw new Error(`Gagal memuat daftar kota (HTTP ${res.status})`);
  }
  const json = await res.json();
  return (json.data ?? []) as CityItem[];
}

export async function fetchTodayPrayerSchedule(
  cityId: string,
  cityName?: string
): Promise<PrayerTodayResponse> {
  // Primary: 100% Offline-First astronomical calculation (Kemenag RI: Fajr 20°, Isha 18°)
  if (cityName) {
    const offlineCoords = findOfflineCoords(cityName);
    if (offlineCoords) {
      return {
        id: cityId,
        lokasi: cityName,
        daerah: 'INDONESIA',
        jadwal: calculateOfflinePrayerSchedule(offlineCoords.latitude, offlineCoords.longitude),
      };
    }
    try {
      const coords = await resolveCityCoordinates(cityName);
      if (coords) {
        return {
          id: cityId,
          lokasi: cityName,
          daerah: 'INDONESIA',
          jadwal: calculateOfflinePrayerSchedule(coords.latitude, coords.longitude),
        };
      }
    } catch {
      // Fallback to online API below
    }
  }

  // Fallback: Aladhan Method 20 (Kemenag RI)
  if (cityName) {
    try {
      const coords = await resolveCityCoordinates(cityName);
      if (coords) {
        const res = await fetch(
          `${ALADHAN_BASE}/timings?latitude=${coords.latitude}&longitude=${coords.longitude}&method=20`
        );
        if (res.ok) {
          const json = await res.json();
          const timings = json.data?.timings as Record<string, string> | undefined;
          const gregorianDate = json.data?.date?.gregorian?.date as string | undefined;
          if (timings) {
            const tanggal = gregorianDate
              ? formatDateIndonesianFromDDMMYYYY(gregorianDate)
              : new Date().toLocaleDateString('id-ID');
            return {
              id: cityId,
              lokasi: cityName,
              daerah: 'INDONESIA',
              jadwal: mapAladhanTimingsToSchedule(timings, tanggal),
            };
          }
        }
      }
    } catch {
      // Fallback to MyQuran below
    }
  }

  // Fallback: MyQuran API v3
  const res = await fetch(`${MYQURAN_BASE}/jadwal/${encodeURIComponent(cityId)}/today`);
  if (!res.ok) {
    throw new Error(`Gagal memuat jadwal sholat (HTTP ${res.status})`);
  }
  const json = await res.json();
  const raw = json.data;

  let jadwal: PrayerSchedule;
  if (raw?.jadwal && typeof raw.jadwal.subuh === 'string') {
    jadwal = raw.jadwal as PrayerSchedule;
  } else if (raw?.jadwal && typeof raw.jadwal === 'object') {
    const firstKey = Object.keys(raw.jadwal)[0];
    jadwal = raw.jadwal[firstKey] as PrayerSchedule;
  } else {
    throw new Error('Format jadwal sholat tidak dikenali');
  }

  return {
    id: raw.id ?? cityId,
    lokasi: raw.kabko ?? raw.lokasi ?? cityName ?? 'KOTA PILIHAN',
    daerah: raw.prov ?? raw.daerah ?? 'INDONESIA',
    jadwal,
  };
}

export async function fetchMonthlyPrayerSchedule(
  cityId: string,
  year: number,
  month: number,
  cityName?: string
): Promise<PrayerSchedule[]> {
  if (cityName) {
    try {
      const coords = await resolveCityCoordinates(cityName);
      if (coords) {
        const res = await fetch(
          `${ALADHAN_BASE}/calendar/${year}/${month}?latitude=${coords.latitude}&longitude=${coords.longitude}&method=20`
        );
        if (res.ok) {
          const json = await res.json();
          const days = (json.data ?? []) as Array<{
            timings: Record<string, string>;
            date?: { gregorian?: { date?: string } };
          }>;
          if (days.length > 0) {
            return days.map((d) => {
              const gDate = d.date?.gregorian?.date;
              const tanggal = gDate ? formatDateIndonesianFromDDMMYYYY(gDate) : '';
              return mapAladhanTimingsToSchedule(d.timings, tanggal);
            });
          }
        }
      }
    } catch {
      // Fallback to MyQuran below
    }
  }

  const mm = String(month).padStart(2, '0');
  const res = await fetch(
    `${MYQURAN_BASE}/jadwal/${encodeURIComponent(cityId)}/${year}-${mm}`
  );
  if (!res.ok) {
    throw new Error(`Gagal memuat jadwal bulanan (HTTP ${res.status})`);
  }
  const json = await res.json();
  const rawJadwal = json.data?.jadwal;

  if (Array.isArray(rawJadwal)) {
    return rawJadwal as PrayerSchedule[];
  }
  if (rawJadwal && typeof rawJadwal === 'object') {
    return Object.keys(rawJadwal)
      .sort()
      .map((k) => rawJadwal[k] as PrayerSchedule);
  }
  return [];
}
