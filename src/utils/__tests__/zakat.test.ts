import { describe, expect, it } from 'vitest';
import {
  calculateZakatMaal,
  calculateZakatPenghasilan,
  formatIDR,
} from '../zakat';

describe('zakat utils', () => {
  it('marks Zakat Penghasilan as not wajib when net income is below monthly nisab', () => {
    // 85g * 1,500,000 / 12 = 10,625,000
    const res = calculateZakatPenghasilan(8_000_000, 1_000_000, 2_000_000, 1_500_000);
    expect(res.netAmount).toBe(7_000_000);
    expect(res.nisabThreshold).toBe(10_625_000);
    expect(res.isWajib).toBe(false);
    expect(res.zakatAmount).toBe(0);
  });

  it('calculates 2.5% Zakat Penghasilan when net income meets or exceeds monthly nisab', () => {
    const res = calculateZakatPenghasilan(15_000_000, 5_000_000, 4_000_000, 1_500_000);
    expect(res.netAmount).toBe(16_000_000);
    expect(res.isWajib).toBe(true);
    expect(res.zakatAmount).toBe(400_000);
  });

  it('calculates 2.5% Zakat Maal when net wealth meets annual nisab (85g gold)', () => {
    // 85g * 1,500,000 = 127,500,000
    const res = calculateZakatMaal(150_000_000, 50_000_000, 20_000_000, 20_000_000, 1_500_000);
    expect(res.netAmount).toBe(200_000_000);
    expect(res.nisabThreshold).toBe(127_500_000);
    expect(res.isWajib).toBe(true);
    expect(res.zakatAmount).toBe(5_000_000);
  });

  it('clamps negative net amounts to zero', () => {
    const res = calculateZakatMaal(10_000_000, 0, 0, 25_000_000, 1_500_000);
    expect(res.netAmount).toBe(0);
    expect(res.isWajib).toBe(false);
    expect(res.zakatAmount).toBe(0);
  });

  it('formats IDR currency properly', () => {
    expect(formatIDR(400_000)).toMatch(/400\.000/);
  });
});
