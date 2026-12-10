import { NavLink } from 'react-router-dom';
import { NAV_ITEMS } from './Sidebar';

export function BottomNav() {
  return (
    <nav
      aria-label="Navigasi Bawah"
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200/90 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md dark:border-slate-800 dark:bg-surface-cardDark/95 md:hidden"
    >
      <div className="mx-auto grid max-w-[960px] grid-cols-5">
        {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex min-h-[56px] min-w-[44px] flex-col items-center justify-center gap-1 px-1 py-1.5 text-[10px] font-semibold transition ${
                isActive
                  ? 'text-primary dark:text-primary-light'
                  : 'text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-primary-light'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span
                  className={`flex h-7 w-10 items-center justify-center rounded-full transition ${
                    isActive ? 'bg-primary/12 dark:bg-primary/25' : ''
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <span className="truncate">{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
