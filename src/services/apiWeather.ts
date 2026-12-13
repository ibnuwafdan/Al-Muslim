export interface CityWeather {
  temperatureC: number;
  conditionLabel: string;
  conditionType: 'clear' | 'cloudy' | 'rain' | 'storm';
  timeZone: string;
  zoneLabel: string;
}

function mapWmoWeather(code: number): Pick<CityWeather, 'conditionLabel' | 'conditionType'> {
  if (code === 0) return { conditionLabel: 'Cerah', conditionType: 'clear' };
  if (code >= 1 && code <= 3) return { conditionLabel: 'Berawan', conditionType: 'cloudy' };
  if (code === 45 || code === 48) return { conditionLabel: 'Berkabut', conditionType: 'cloudy' };
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) {
    return { conditionLabel: 'Hujan', conditionType: 'rain' };
  }
  if (code >= 95) return { conditionLabel: 'Hujan Petir', conditionType: 'storm' };
  return { conditionLabel: 'Berawan', conditionType: 'cloudy' };
}

export function normalizeIndonesianCity(cityName: string): string {
  return cityName
    .replace(/^(KOTA|KABUPATEN|KAB\.?|ADM\.?)\s+/i, '')
    .replace(/^KEPULAUAN\s+/i, '')
    .trim();
}

export function mapTimezoneToIndonesianLabel(timeZone?: string): string {
  if (!timeZone) return '';
  if (timeZone === 'Asia/Jakarta' || timeZone === 'Asia/Pontianak') return 'WIB';
  if (timeZone === 'Asia/Makassar' || timeZone === 'Asia/Ujung_Pandang') return 'WITA';
  if (timeZone === 'Asia/Jayapura') return 'WIT';
  return '';
}

export async function resolveCityCoordinates(
  cityName: string
): Promise<{ latitude: number; longitude: number } | null> {
  const cleanName = normalizeIndonesianCity(cityName);
  if (!cleanName) return null;

  // 1. Primary: Open-Meteo Geocoding
  try {
    const geoRes = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cleanName)}&count=5&language=id&format=json`
    );
    if (geoRes.ok) {
      const geoJson = (await geoRes.json()) as {
        results?: Array<{ latitude: number; longitude: number; country_code?: string }>;
      };
      const results = geoJson.results ?? [];
      const best = results.find((r) => r.country_code === 'ID') ?? results[0];
      if (best) {
        return { latitude: best.latitude, longitude: best.longitude };
      }
    }
  } catch {
    // Fallback to Nominatim below
  }

  // 2. Fallback: Nominatim OpenStreetMap for smaller regencies
  try {
    const nomRes = await fetch(
      `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(cleanName + ', Indonesia')}&format=json&limit=1`
    );
    if (nomRes.ok) {
      const list = (await nomRes.json()) as Array<{ lat: string; lon: string }>;
      if (list.length > 0) {
        return { latitude: Number(list[0].lat), longitude: Number(list[0].lon) };
      }
    }
  } catch {
    // Ignore
  }

  return null;
}

export async function fetchCityWeather(cityName: string): Promise<CityWeather | null> {
  const coords = await resolveCityCoordinates(cityName);
  if (!coords) return null;

  const weatherRes = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${coords.latitude}&longitude=${coords.longitude}&current=temperature_2m,weather_code&timezone=auto`
  );
  if (!weatherRes.ok) return null;

  const weatherJson = (await weatherRes.json()) as {
    timezone?: string;
    current?: { temperature_2m?: number; weather_code?: number };
  };

  if (typeof weatherJson.current?.temperature_2m !== 'number') return null;

  const mapped = mapWmoWeather(weatherJson.current.weather_code ?? 1);
  const timeZone = weatherJson.timezone || 'Asia/Jakarta';

  return {
    temperatureC: Math.round(weatherJson.current.temperature_2m),
    ...mapped,
    timeZone,
    zoneLabel: mapTimezoneToIndonesianLabel(timeZone),
  };
}
