import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Calculator, CalendarDays, Compass, MapPin } from 'lucide-react';
import { QiblaCompass } from '@/components/tools/QiblaCompass';
import { ZakatCalculator } from '@/components/tools/ZakatCalculator';
import { HijriCalendar } from '@/components/tools/HijriCalendar';
import { NearbyMosques } from '@/components/tools/NearbyMosques';

type ToolsTab = 'kiblat' | 'zakat' | 'kalender' | 'masjid';

export function ToolsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const paramTab = searchParams.get('tab') as ToolsTab | null;
  const [activeTab, setActiveTab] = useState<ToolsTab>(
    paramTab && ['kiblat', 'zakat', 'kalender', 'masjid'].includes(paramTab)
      ? paramTab
      : 'kiblat'
  );

  useEffect(() => {
    if (paramTab && ['kiblat', 'zakat', 'kalender', 'masjid'].includes(paramTab)) {
      setActiveTab(paramTab);
    }
  }, [paramTab]);

  const handleSelectTab = (tab: ToolsTab) => {
    setActiveTab(tab);
    setSearchParams({ tab });
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-white shadow-sm">
          <Compass className="h-5 w-5" />
        </div>
        <div>
          <h1 className="text-xl font-extrabold tracking-tight text-ink-light dark:text-ink-dark">
            Alat Bantu Ibadah
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Kompas Kiblat, Kalkulator Zakat, Kalender Hijriah &amp; Pencari Masjid Terdekat
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5 rounded-2xl border border-slate-200/80 bg-white p-1.5 dark:border-slate-800 dark:bg-surface-cardDark">
        {[
          { id: 'kiblat', label: 'Kompas Kiblat', icon: Compass },
          { id: 'zakat', label: 'Kalkulator Zakat', icon: Calculator },
          { id: 'kalender', label: 'Kalender Hijriah', icon: CalendarDays },
          { id: 'masjid', label: 'Masjid Terdekat', icon: MapPin },
        ].map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => handleSelectTab(id as ToolsTab)}
            className={`inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition sm:flex-initial ${
              activeTab === id
                ? 'bg-primary text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            <Icon className="h-4 w-4 shrink-0" />
            <span>{label}</span>
          </button>
        ))}
      </div>

      {activeTab === 'kiblat' && <QiblaCompass />}
      {activeTab === 'zakat' && <ZakatCalculator />}
      {activeTab === 'kalender' && <HijriCalendar />}
      {activeTab === 'masjid' && <NearbyMosques />}
    </div>
  );
}
