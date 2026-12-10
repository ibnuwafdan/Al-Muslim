import { useState } from 'react';
import { Calculator, CheckCircle2, Info } from 'lucide-react';
import {
  DEFAULT_GOLD_PRICE_PER_GRAM,
  calculateZakatMaal,
  calculateZakatPenghasilan,
  formatIDR,
} from '@/utils/zakat';

function CurrencyField({
  label,
  value,
  onChange,
  hint,
}: {
  label: string;
  value: number;
  onChange: (val: number) => void;
  hint?: string;
}) {
  return (
    <label className="block space-y-1">
      <span className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
        {label}
      </span>
      <div className="relative">
        <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">
          Rp
        </span>
        <input
          type="number"
          min={0}
          step={50000}
          value={value || ''}
          onChange={(e) => onChange(Math.max(0, Number(e.target.value) || 0))}
          placeholder="0"
          className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-surface-light pl-10 pr-4 text-sm font-semibold text-ink-light outline-none transition focus:border-primary dark:border-slate-700 dark:bg-surface-dark dark:text-ink-dark"
        />
      </div>
      {hint && <span className="block text-[11px] text-slate-500 dark:text-slate-400">{hint}</span>}
    </label>
  );
}

export function ZakatCalculator() {
  const [mode, setMode] = useState<'penghasilan' | 'maal'>('penghasilan');
  const [goldPrice, setGoldPrice] = useState(DEFAULT_GOLD_PRICE_PER_GRAM);

  // Zakat Penghasilan state
  const [salary, setSalary] = useState(10_000_000);
  const [additionalIncome, setAdditionalIncome] = useState(0);
  const [expenses, setExpenses] = useState(0);

  // Zakat Maal state
  const [savings, setSavings] = useState(150_000_000);
  const [deposits, setDeposits] = useState(0);
  const [goldValue, setGoldValue] = useState(0);
  const [debtDue, setDebtDue] = useState(0);

  const result =
    mode === 'penghasilan'
      ? calculateZakatPenghasilan(salary, additionalIncome, expenses, goldPrice)
      : calculateZakatMaal(savings, deposits, goldValue, debtDue, goldPrice);

  return (
    <section className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-surface-cardDark sm:p-7">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/15 text-accent">
            <Calculator className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-ink-light dark:text-ink-dark">
              Kalkulator Zakat Praktis
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Nisab setara 85 gram emas &bull; Kadar zakat 2,5%
            </p>
          </div>
        </div>

        <div className="inline-flex rounded-2xl border border-slate-200 bg-surface-light p-1 dark:border-slate-700 dark:bg-surface-dark">
          <button
            type="button"
            onClick={() => setMode('penghasilan')}
            className={`min-h-[40px] rounded-xl px-3.5 text-xs font-bold transition ${
              mode === 'penghasilan'
                ? 'bg-primary text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            Zakat Penghasilan
          </button>
          <button
            type="button"
            onClick={() => setMode('maal')}
            className={`min-h-[40px] rounded-xl px-3.5 text-xs font-bold transition ${
              mode === 'maal'
                ? 'bg-primary text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            Zakat Maal
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="space-y-3.5">
          {mode === 'penghasilan' ? (
            <>
              <CurrencyField
                label="Penghasilan / Gaji Pokok per Bulan"
                value={salary}
                onChange={setSalary}
              />
              <CurrencyField
                label="Pendapatan Tambahan / Bonus per Bulan"
                value={additionalIncome}
                onChange={setAdditionalIncome}
              />
              <CurrencyField
                label="Pengeluaran Kebutuhan Pokok / Cicilan Jatuh Tempo"
                value={expenses}
                onChange={setExpenses}
              />
            </>
          ) : (
            <>
              <CurrencyField
                label="Saldo Tabungan / Giro (Haul 1 Tahun)"
                value={savings}
                onChange={setSavings}
              />
              <CurrencyField
                label="Deposito / Investasi Halal"
                value={deposits}
                onChange={setDeposits}
              />
              <CurrencyField
                label="Nilai Emas / Logam Mulia"
                value={goldValue}
                onChange={setGoldValue}
              />
              <CurrencyField
                label="Utang Jatuh Tempo Saat Ini"
                value={debtDue}
                onChange={setDebtDue}
              />
            </>
          )}

          <CurrencyField
            label="Asumsi Harga Emas per Gram"
            value={goldPrice}
            onChange={setGoldPrice}
            hint={`Nisab ${mode === 'penghasilan' ? 'bulanan (85g / 12)' : 'tahunan (85g)'}: ${formatIDR(result.nisabThreshold)}`}
          />
        </div>

        {/* Result Panel */}
        <div className="flex flex-col justify-between rounded-2xl border border-primary/20 bg-primary/5 p-5 dark:border-primary-light/25 dark:bg-primary/15">
          <div className="space-y-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Total Harta / Penghasilan Bersih
              </p>
              <p className="mt-1 text-xl font-bold text-ink-light dark:text-ink-dark">
                {formatIDR(result.netAmount)}
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Batas Nisab ({mode === 'penghasilan' ? 'Per Bulan' : 'Per Tahun'})
              </p>
              <p className="mt-1 text-base font-bold text-slate-700 dark:text-slate-200">
                {formatIDR(result.nisabThreshold)}
              </p>
            </div>

            <div className="border-t border-primary/15 pt-4">
              {result.isWajib ? (
                <div className="flex items-start gap-2.5 text-primary dark:text-primary-light">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
                  <div>
                    <p className="text-sm font-bold">Wajib Menunaikan Zakat (2,5%)</p>
                    <p className="mt-1 text-3xl font-extrabold tracking-tight">
                      {formatIDR(result.zakatAmount)}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="flex items-start gap-2.5 text-slate-600 dark:text-slate-300">
                  <Info className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                  <div>
                    <p className="text-sm font-bold">Belum Mencapai Batas Nisab</p>
                    <p className="mt-1 text-xs leading-relaxed">
                      Anda belum wajib zakat, namun tetap dapat menyalurkan infaq atau sedekah sesuai keikhlasan.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          <p className="mt-4 text-[11px] text-slate-500 dark:text-slate-400">
            Catatan: Perhitungan ini bersifat simulasi edukatif mengacu pada ketentuan umum nisab 85 gram emas.
          </p>
        </div>
      </div>
    </section>
  );
}
