import React, { createContext, useContext, useEffect } from 'react';
import { useLocalStorage } from './useLocalStorage';
import type { BookmarkItem, LastRead, UserPrefs } from '@/types';

const DEFAULT_PREFS: UserPrefs = {
  cityId: '4734ba6f3de83d861c3176a6273cac6d',
  cityName: 'KOTA SURABAYA',
  theme: 'light',
  arabicFontSize: 28,
  showLatin: true,
  qariId: '05',
  adzanReminder: false,
  adzanVoiceId: 'makkah',
};

interface AppStateContextValue {
  prefs: UserPrefs;
  updatePrefs: (patch: Partial<UserPrefs>) => void;
  toggleTheme: () => void;
  lastRead: LastRead | null;
  setLastRead: (item: LastRead) => void;
  bookmarks: BookmarkItem[];
  toggleBookmark: (item: BookmarkItem) => void;
  isBookmarked: (surahNumber: number, ayahNumber: number) => boolean;
}

const AppStateContext = createContext<AppStateContextValue | null>(null);

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [prefs, setPrefs] = useLocalStorage<UserPrefs>('al_muslim_prefs', DEFAULT_PREFS);
  const [lastRead, setLastReadState] = useLocalStorage<LastRead | null>('al_muslim_last_read', null);
  const [bookmarks, setBookmarks] = useLocalStorage<BookmarkItem[]>('al_muslim_bookmarks', []);

  // Migrate old mismatched Surabaya ID (which pointed to Kota Kediri) to the actual Surabaya ID
  useEffect(() => {
    if (
      prefs.cityName === 'KOTA SURABAYA' &&
      prefs.cityId === 'eda80a3d5b344bc40f3bc04f65b7a357'
    ) {
      setPrefs((prev) => ({
        ...prev,
        cityId: '4734ba6f3de83d861c3176a6273cac6d',
      }));
    }
  }, [prefs.cityId, prefs.cityName, setPrefs]);

  useEffect(() => {
    const root = document.documentElement;
    if (prefs.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [prefs.theme]);

  const updatePrefs = (patch: Partial<UserPrefs>) => {
    setPrefs((prev) => ({ ...prev, ...patch }));
  };

  const toggleTheme = () => {
    setPrefs((prev) => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark',
    }));
  };

  const setLastRead = (item: LastRead) => {
    setLastReadState(item);
  };

  const isBookmarked = (surahNumber: number, ayahNumber: number) =>
    bookmarks.some((b) => b.surahNumber === surahNumber && b.ayahNumber === ayahNumber);

  const toggleBookmark = (item: BookmarkItem) => {
    setBookmarks((prev) => {
      const exists = prev.some(
        (b) => b.surahNumber === item.surahNumber && b.ayahNumber === item.ayahNumber
      );
      if (exists) {
        return prev.filter(
          (b) => !(b.surahNumber === item.surahNumber && b.ayahNumber === item.ayahNumber)
        );
      }
      return [item, ...prev];
    });
  };

  return (
    <AppStateContext.Provider
      value={{
        prefs,
        updatePrefs,
        toggleTheme,
        lastRead,
        setLastRead,
        bookmarks,
        toggleBookmark,
        isBookmarked,
      }}
    >
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState(): AppStateContextValue {
  const ctx = useContext(AppStateContext);
  if (!ctx) {
    throw new Error('useAppState must be used inside AppStateProvider');
  }
  return ctx;
}
