import { describe, expect, it } from 'vitest';
import { calculateQiblaBearing, getCompassDirectionLabel } from '../qibla';

describe('qibla utils', () => {
  it('calculates Qibla bearing for Jakarta (~295° Barat Laut)', () => {
    const bearing = calculateQiblaBearing(-6.2088, 106.8456);
    expect(bearing).toBeGreaterThan(293);
    expect(bearing).toBeLessThan(297);
    expect(getCompassDirectionLabel(bearing)).toBe('Barat Laut');
  });

  it('calculates Qibla bearing for Surabaya (~294° Barat Laut)', () => {
    const bearing = calculateQiblaBearing(-7.2575, 112.7521);
    expect(bearing).toBeGreaterThan(292);
    expect(bearing).toBeLessThan(296);
    expect(getCompassDirectionLabel(bearing)).toBe('Barat Laut');
  });

  it('returns bearings normalized within [0, 360)', () => {
    const locations: Array<[number, number]> = [
      [51.5074, -0.1278], // London (SE)
      [35.6762, 139.6503], // Tokyo (W)
      [5.5483, 95.3238], // Banda Aceh (WNW)
    ];
    for (const [lat, lng] of locations) {
      const b = calculateQiblaBearing(lat, lng);
      expect(b).toBeGreaterThanOrEqual(0);
      expect(b).toBeLessThan(360);
    }
  });

  it('maps compass degrees to Indonesian cardinal directions', () => {
    expect(getCompassDirectionLabel(0)).toBe('Utara');
    expect(getCompassDirectionLabel(90)).toBe('Timur');
    expect(getCompassDirectionLabel(180)).toBe('Selatan');
    expect(getCompassDirectionLabel(270)).toBe('Barat');
  });
});
