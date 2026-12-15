import { useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AppStateProvider } from '@/hooks/usePrefs';
import { QuranAudioProvider } from '@/hooks/useQuranAudio';
import { Layout } from '@/components/layout/Layout';
import { AdzanScheduler } from '@/components/common/AdzanScheduler';
import { HomePage } from '@/pages/HomePage';
import { SholatPage } from '@/pages/SholatPage';
import { QuranPage } from '@/pages/QuranPage';
import { SurahDetailPage } from '@/pages/SurahDetailPage';
import { DoaPage } from '@/pages/DoaPage';
import { ToolsPage } from '@/pages/ToolsPage';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2,
      refetchOnWindowFocus: false,
    },
  },
});

export function App() {
  const [focusMode, setFocusMode] = useState(false);

  return (
    <QueryClientProvider client={queryClient}>
      <AppStateProvider>
        <QuranAudioProvider>
          <AdzanScheduler />
          <BrowserRouter>
            <Layout hideChrome={focusMode}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/sholat" element={<SholatPage />} />
                <Route path="/quran" element={<QuranPage />} />
                <Route
                  path="/quran/:nomor"
                  element={
                    <SurahDetailPage
                      focusMode={focusMode}
                      onFocusModeChange={setFocusMode}
                    />
                  }
                />
                <Route path="/doa" element={<DoaPage />} />
                <Route path="/alat" element={<ToolsPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Layout>
          </BrowserRouter>
        </QuranAudioProvider>
      </AppStateProvider>
    </QueryClientProvider>
  );
}

export default App;
