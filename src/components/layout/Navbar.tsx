import { NavLink } from 'react-router-dom';
import { BookOpen, Compass, HandHeart, Home, MoonStar } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';

export const NAV_ITEMS = [
  { to: '/', label: 'Beranda', icon: Home, end: true },
  { to: '/quran', label: "Al-Qur'an", icon: BookOpen, end: false },
  { to: '/doa', label: 'Doa & Tasbih', icon: HandHeart, end: false },
  { to: '/alat', label: 'Alat Ibadah', icon: Compass, end: false },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md dark:border-slate-800 dark:bg-surface-dark/90">
      <div className="mx-auto flex max-w-[960px] items-center justify-between px-4 py-3">
        <NavLink to="/" className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white shadow-sm">
            <MoonStar className="h-5 w-5" />
          </div>
          <div>
            <span className="block text-base font-bold leading-tight tracking-tight text-ink-light dark:text-ink-dark">
              Al-Muslim
            </span>
            <span className="block text-[11px] font-medium text-slate-500 dark:text-slate-400">
              Pendamping Ibadah Harian
            </span>
          </div>
        </NavLink>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Navigasi Utama">
          {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition ${
                  isActive
                    ? 'bg-primary text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-primary dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-primary-light'
                }`
              }
            >
              <Icon className="h-4 w-4" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
