import type { CityItem, PrayerSchedule, PrayerTodayResponse } from '@/types';

const MYQURAN_BASE = 'https://api.myquran.com/v3/sholat';

export async function fetchAllCities(): Promise<CityItem[]> {
  const res = await fetch(`${MYQURAN_BASE}/kabkota/semua`);
  if (!res.ok) {
    throw new Error(`Gagal memuat daftar kota (HTTP ${res.status})`);
  }
  const json = await res.json();
  return (json.data ?? []) as CityItem[];
}

export async function fetchTodayPrayerSchedule(
  cityId: string
): Promise<PrayerTodayResponse> {
  const res = await fetch(`${MYQURAN_BASE}/jadwal/${encodeURIComponent(cityId)}/today`);
  if (!res.ok) {
    throw new Error(`Gagal memuat jadwal sholat (HTTP ${res.status})`);
  }
  const json = await res.json();
  const raw = json.data;

  // MyQuran v3 can return jadwal either as a direct object or keyed by YYYY-MM-DD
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
    lokasi: raw.kabko ?? raw.lokasi ?? 'KOTA PILIHAN',
    daerah: raw.prov ?? raw.daerah ?? 'INDONESIA',
    jadwal,
  };
}

export async function fetchMonthlyPrayerSchedule(
  cityId: string,
  year: number,
  month: number
): Promise<PrayerSchedule[]> {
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
