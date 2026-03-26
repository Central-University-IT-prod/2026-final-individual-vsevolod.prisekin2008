import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from '@/layouts/Layout';
import { HomePage } from '@/pages/HomePage';
import { LobbyPage } from '@/pages/LobbyPage';
import { GamePage } from '@/pages/GamePage';
import { ProfilesPage } from '@/pages/ProfilesPage';
import { ShopPage } from '@/pages/ShopPage';
import { StatsPage } from '@/pages/StatsPage';
import { ProtectedRoute } from '@/components/routing/ProtectedRoute';
import { ScrollToTop } from '@/components/routing/ScrollToTop';
import { ErrorBoundary } from '@/components/common/ErrorBoundary';

function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="lobby" element={<LobbyPage />} />
            <Route 
              path="game" 
              element={
                <ProtectedRoute>
                  <GamePage />
                </ProtectedRoute>
              } 
            />
            <Route path="profiles" element={<ProfilesPage />} />
            <Route path="shop" element={<ShopPage />} />
            <Route path="stats" element={<StatsPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;
