import { describe, expect, it } from 'vitest';
import {
  mapTimezoneToIndonesianLabel,
  normalizeIndonesianCity,
} from '@/services/apiWeather';

describe('weather & city timezone utils', () => {
  it('normalizes Indonesian city and regency prefixes', () => {
    expect(normalizeIndonesianCity('KOTA SURABAYA')).toBe('SURABAYA');
    expect(normalizeIndonesianCity('KAB. ACEH BARAT')).toBe('ACEH BARAT');
    expect(normalizeIndonesianCity('KABUPATEN BANDUNG')).toBe('BANDUNG');
    expect(normalizeIndonesianCity('KAB. KEPULAUAN SERIBU')).toBe('SERIBU');
  });

  it('maps IANA timezones to WIB, WITA, and WIT labels', () => {
    expect(mapTimezoneToIndonesianLabel('Asia/Jakarta')).toBe('WIB');
    expect(mapTimezoneToIndonesianLabel('Asia/Pontianak')).toBe('WIB');
    expect(mapTimezoneToIndonesianLabel('Asia/Makassar')).toBe('WITA');
    expect(mapTimezoneToIndonesianLabel('Asia/Jayapura')).toBe('WIT');
    expect(mapTimezoneToIndonesianLabel(undefined)).toBe('');
  });
});
