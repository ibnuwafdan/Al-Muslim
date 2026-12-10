import { useEffect, useMemo, useRef, useState } from 'react';
import { CalendarDays, ChevronLeft, ChevronRight, X } from 'lucide-react';

const HIJRI_MONTHS_ID = [
  'Muharram',
  'Safar',
  'Rabiul Awal',
  'Rabiul Akhir',
  'Jumadil Awal',
  'Jumadil Akhir',
  'Rajab',
  "Sya'ban",
  'Ramadhan',
  'Syawal',
  'Dzulqaidah',
  'Dzulhijjah',
];

const GREGORIAN_MONTHS_ID = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
];

const DAY_HEADERS = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];

const ISLAMIC_EVENTS: Record<string, string> = {
  '1-1': 'Tahun Baru Islam (1 Muharram)',
  '1-10': 'Hari Asyura (Puasa Sunnah)',
  '3-12': 'Maulid Nabi Muhammad SAW',
  '7-27': "Isra Mi'raj Nabi Muhammad SAW",
  '9-1': 'Awal Puasa Ramadhan',
  '9-17': "Nuzulul Qur'an",
  '10-1': 'Hari Raya Idul Fitri',
  '12-9': 'Puasa Arafah',
  '12-10': 'Hari Raya Idul Adha',
};

interface HijriParts {
  day: number;
  month: number;
  year: number;
}

function getHijriParts(date: Date): HijriParts {
  try {
    const formatter = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', {
      day: 'numeric',
      month: 'numeric',
      year: 'numeric',
    });
    const parts = formatter.formatToParts(date);
    const day = Number(parts.find((p) => p.type === 'day')?.value ?? 1);
    const month = Number(parts.find((p) => p.type === 'month')?.value ?? 1);
    const year = Number(parts.find((p) => p.type === 'year')?.value ?? 1448);
    return { day, month, year };
  } catch {
    return { day: 1, month: 1, year: 1448 };
  }
}

export function HijriCalendar() {
  const today = new Date();
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [pickerOpen, setPickerOpen] = useState(false);
  const yearListRef = useRef<HTMLDivElement | null>(null);

  const yearsRange = useMemo(
    () => Array.from({ length: 81 }, (_, i) => 1970 + i),
    []
  );

  useEffect(() => {
    if (!pickerOpen) return;
    const activeBtn = yearListRef.current?.querySelector<HTMLButtonElement>(
      `[data-year="${viewYear}"]`
    );
    activeBtn?.scrollIntoView({ block: 'center' });
  }, [pickerOpen, viewYear]);

  const calendarDays = useMemo(() => {
    const firstDayOfMonth = new Date(viewYear, viewMonth, 1);
    const startWeekday = firstDayOfMonth.getDay();
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

    const cells: Array<{
      date: Date | null;
      hijri: HijriParts | null;
      isToday: boolean;
      isSunnahMonThu: boolean;
      isAyyamulBidh: boolean;
      eventName?: string;
    }> = [];

    for (let i = 0; i < startWeekday; i++) {
      cells.push({
        date: null,
        hijri: null,
        isToday: false,
        isSunnahMonThu: false,
        isAyyamulBidh: false,
      });
    }

    for (let d = 1; d <= daysInMonth; d++) {
      const date = new Date(viewYear, viewMonth, d);
      const hijri = getHijriParts(date);
      const weekday = date.getDay();
      const isToday =
        d === today.getDate() &&
        viewMonth === today.getMonth() &&
        viewYear === today.getFullYear();
      const isSunnahMonThu = weekday === 1 || weekday === 4;
      const isAyyamulBidh = hijri.day >= 13 && hijri.day <= 15;
      const eventName = ISLAMIC_EVENTS[`${hijri.month}-${hijri.day}`];

      cells.push({
        date,
        hijri,
        isToday,
        isSunnahMonThu,
        isAyyamulBidh,
        eventName,
      });
    }

    return cells;
  }, [today, viewMonth, viewYear]);

  const monthEvents = calendarDays
    .filter((c) => c.date && c.eventName)
    .map((c) => ({
      gregorian: `${c.date!.getDate()} ${GREGORIAN_MONTHS_ID[viewMonth]}`,
      hijri: `${c.hijri!.day} ${HIJRI_MONTHS_ID[(c.hijri!.month - 1) % 12]} ${c.hijri!.year} H`,
      name: c.eventName!,
    }));

  const firstValidHijri = calendarDays.find((c) => c.hijri)?.hijri;
  const lastValidHijri = [...calendarDays].reverse().find((c) => c.hijri)?.hijri;

  const hijriSpanLabel =
    firstValidHijri && lastValidHijri
      ? firstValidHijri.month === lastValidHijri.month
        ? `${HIJRI_MONTHS_ID[(firstValidHijri.month - 1) % 12]} ${firstValidHijri.year} H`
        : `${HIJRI_MONTHS_ID[(firstValidHijri.month - 1) % 12]} – ${HIJRI_MONTHS_ID[(lastValidHijri.month - 1) % 12]} ${lastValidHijri.year} H`
      : '';

  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  return (
    <section className="space-y-5 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-surface-cardDark sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setPickerOpen((v) => !v)}
            title="Pilih Bulan & Tahun"
            aria-label="Pilih Bulan dan Tahun"
            className={`flex h-11 w-11 items-center justify-center rounded-xl transition ${
              pickerOpen
                ? 'bg-primary text-white shadow-sm'
                : 'bg-primary/10 text-primary hover:bg-primary/20 dark:text-primary-light'
            }`}
          >
            <CalendarDays className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => setPickerOpen((v) => !v)}
            className="text-left transition hover:opacity-80"
          >
            <h2 className="text-lg font-bold text-ink-light dark:text-ink-dark">
              {GREGORIAN_MONTHS_ID[viewMonth]} {viewYear}
            </h2>
            <p className="text-xs font-semibold text-accent">{hijriSpanLabel}</p>
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handlePrevMonth}
            aria-label="Bulan sebelumnya"
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl border border-slate-200 hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              setViewMonth(today.getMonth());
              setViewYear(today.getFullYear());
            }}
            className="min-h-[40px] rounded-xl border border-slate-200 px-3 text-xs font-semibold hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
          >
            Hari Ini
          </button>
          <button
            type="button"
            onClick={handleNextMonth}
            aria-label="Bulan berikutnya"
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl border border-slate-200 hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Scrollable Month & Year Picker */}
      {pickerOpen && (
        <div className="rounded-2xl border border-primary/25 bg-surface-light/90 p-4 shadow-inner dark:border-primary-light/25 dark:bg-surface-dark/80">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-xs font-bold uppercase tracking-wider text-primary dark:text-primary-light">
              Pilih Bulan &amp; Tahun (Scroll)
            </p>
            <button
              type="button"
              onClick={() => setPickerOpen(false)}
              aria-label="Tutup pemilih bulan dan tahun"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-200/70 dark:hover:bg-slate-800"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {/* Scrollable Months */}
            <div className="max-h-52 space-y-1 overflow-y-auto rounded-xl border border-slate-200/80 bg-white p-2 dark:border-slate-700 dark:bg-surface-cardDark">
              {GREGORIAN_MONTHS_ID.map((monthName, idx) => (
                <button
                  key={monthName}
                  type="button"
                  onClick={() => setViewMonth(idx)}
                  className={`flex min-h-[36px] w-full items-center rounded-lg px-3 text-left text-xs font-semibold transition ${
                    viewMonth === idx
                      ? 'bg-primary text-white shadow-sm'
                      : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'
                  }`}
                >
                  {monthName}
                </button>
              ))}
            </div>

            {/* Scrollable Years */}
            <div
              ref={yearListRef}
              className="max-h-52 space-y-1 overflow-y-auto rounded-xl border border-slate-200/80 bg-white p-2 dark:border-slate-700 dark:bg-surface-cardDark"
            >
              {yearsRange.map((yr) => (
                <button
                  key={yr}
                  type="button"
                  data-year={yr}
                  onClick={() => setViewYear(yr)}
                  className={`flex min-h-[36px] w-full items-center justify-center rounded-lg px-3 text-xs font-bold transition ${
                    viewYear === yr
                      ? 'bg-accent text-white shadow-sm'
                      : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'
                  }`}
                >
                  {yr}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-1.5 text-center">
        {DAY_HEADERS.map((day) => (
          <div
            key={day}
            className="py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400"
          >
            {day}
          </div>
        ))}

        {calendarDays.map((cell, idx) => {
          if (!cell.date || !cell.hijri) {
            return <div key={idx} className="h-14 rounded-xl bg-transparent" />;
          }

          return (
            <div
              key={idx}
              title={cell.eventName || undefined}
              className={`relative flex h-14 flex-col items-center justify-center rounded-xl border text-center transition ${
                cell.isToday
                  ? 'border-primary bg-primary text-white shadow-sm'
                  : cell.eventName
                    ? 'border-accent/50 bg-accent/10 text-ink-light dark:text-ink-dark'
                    : 'border-slate-100 bg-surface-light/60 text-ink-light dark:border-slate-800 dark:bg-surface-dark/60 dark:text-ink-dark'
              }`}
            >
              <span className="text-sm font-bold leading-none">{cell.date.getDate()}</span>
              <span
                className={`mt-1 text-[10px] font-medium leading-none ${
                  cell.isToday ? 'text-emerald-100' : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                {cell.hijri.day}
              </span>

              <div className="mt-1 flex items-center gap-0.5">
                {cell.isAyyamulBidh && (
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-accent"
                    title="Puasa Ayyamul Bidh"
                  />
                )}
                {cell.isSunnahMonThu && (
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      cell.isToday ? 'bg-white' : 'bg-emerald-500'
                    }`}
                    title="Puasa Sunnah Senin/Kamis"
                  />
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center gap-4 border-t border-slate-100 pt-3 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-300">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
          Puasa Senin &amp; Kamis
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-accent" />
          Puasa Ayyamul Bidh (13–15 H)
        </span>
      </div>

      {monthEvents.length > 0 && (
        <div className="space-y-2 rounded-2xl border border-accent/25 bg-accent/5 p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-accent">
            Hari Besar / Momen Penting Bulan Ini
          </p>
          <ul className="space-y-1.5 text-xs">
            {monthEvents.map((ev, i) => (
              <li key={i} className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-bold text-ink-light dark:text-ink-dark">{ev.name}</span>
                <span className="text-slate-500 dark:text-slate-400">
                  {ev.gregorian} ({ev.hijri})
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
