import { Moon, Sun } from 'lucide-react';
import { useAppState } from '@/hooks/usePrefs';

export function ThemeToggle() {
  const { prefs, toggleTheme } = useAppState();
  const isDark = prefs.theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
      title={isDark ? 'Mode Terang' : 'Mode Gelap'}
      className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-surface-cardDark dark:text-slate-200 dark:hover:bg-slate-700"
    >
      {isDark ? <Sun className="h-5 w-5 text-accent-light" /> : <Moon className="h-5 w-5 text-primary" />}
    </button>
  );
}
