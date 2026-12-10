import { useState } from 'react';
import { ExternalLink, MapPin, Search } from 'lucide-react';

export function NearbyMosques() {
  const [searchArea, setSearchArea] = useState('');
  const [activeQuery, setActiveQuery] = useState('masjid terdekat');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = searchArea.trim();
    setActiveQuery(cleaned ? `masjid di ${cleaned}` : 'masjid terdekat');
  };

  const embedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(activeQuery)}&z=14&output=embed`;
  const externalMapsUrl = `https://www.google.com/maps/search/${encodeURIComponent(activeQuery)}`;

  return (
    <section className="space-y-5 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-surface-cardDark sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-bold text-ink-light dark:text-ink-dark">
            Pencari Masjid Terdekat (Google Maps)
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Temukan lokasi masjid dan musholla di sekitar Anda langsung melalui peta Google Maps.
          </p>
        </div>

        <a
          href={externalMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-primary-dark"
        >
          <MapPin className="h-4 w-4" />
          <span>Buka di Google Maps</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-2 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchArea}
            onChange={(e) => setSearchArea(e.target.value)}
            placeholder="Cari masjid berdasarkan wilayah/kecamatan/kota (kosongkan untuk terdekat)..."
            className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-surface-light pl-10 pr-4 text-sm text-ink-light outline-none transition focus:border-primary dark:border-slate-700 dark:bg-surface-dark dark:text-ink-dark"
          />
        </div>
        <button
          type="submit"
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-accent px-5 py-2 text-xs font-bold text-white shadow-sm transition hover:brightness-105"
        >
          <Search className="h-4 w-4" />
          <span>Cari di Peta</span>
        </button>
      </form>

      <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100 dark:border-slate-700 dark:bg-slate-800">
        <iframe
          title="Peta Masjid Terdekat Google Maps"
          src={embedUrl}
          className="h-[420px] w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    </section>
  );
}
