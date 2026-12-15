import React, { useState } from 'react';
import { HashRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { LayoutGroup, AnimatePresence } from 'framer-motion';
import { ShortlistProvider } from './context/ShortlistContext';
import { StickyNav } from './components/StickyNav';
import { RouteDrawer } from './components/RouteDrawer';
import { ShortlistDrawer } from './components/ShortlistDrawer';
import { PhotoLightbox, type LightboxData } from './components/PhotoLightbox';
import { HomePage } from './pages/HomePage';
import { DestinationPage } from './pages/DestinationPage';
import { EverywherePage } from './pages/EverywherePage';

const AppShell: React.FC = () => {
  const location = useLocation();
  const [routeOpen, setRouteOpen] = useState(false);
  const [lightboxPhoto, setLightboxPhoto] = useState<LightboxData | null>(null);

  const isHome = location.pathname === '/';

  return (
    <LayoutGroup id="japan-2027-shell">
      <div className="min-h-screen bg-[#0b0c10] text-[#f6f3ed]">
        <AnimatePresence>
          {!isHome && (
            <StickyNav
              key="sticky-nav"
              onOpenRouteOverview={() => setRouteOpen(true)}
            />
          )}
        </AnimatePresence>

        <Routes location={location}>
          <Route
            path="/"
            element={<HomePage onOpenRouteOverview={() => setRouteOpen(true)} />}
          />
          <Route
            path="/city/:id"
            element={<DestinationPage onInspectPhoto={setLightboxPhoto} />}
          />
          <Route
            path="/everywhere"
            element={<EverywherePage onInspectPhoto={setLightboxPhoto} />}
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

        <RouteDrawer open={routeOpen} onClose={() => setRouteOpen(false)} />
        <ShortlistDrawer />
        <PhotoLightbox
          photo={lightboxPhoto}
          onClose={() => setLightboxPhoto(null)}
        />
      </div>
    </LayoutGroup>
  );
};

export function App() {
  return (
    <ShortlistProvider>
      <HashRouter>
        <AppShell />
      </HashRouter>
    </ShortlistProvider>
  );
}

export default App;
