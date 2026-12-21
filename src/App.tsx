import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { AdoptPage } from './pages/AdoptPage';
import { PetProfilePage } from './pages/PetProfilePage';
import { AdoptionProcessPage } from './pages/AdoptionProcessPage';
import { GivePage } from './pages/GivePage';
import { VolunteerPage } from './pages/VolunteerPage';
import { HelpPage } from './pages/HelpPage';
import { EventsPage } from './pages/EventsPage';
import { AboutPage } from './pages/AboutPage';
import { NotFoundPage } from './pages/NotFoundPage';

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'auto' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/adopt" element={<AdoptPage />} />
          <Route path="/adopt/:id" element={<PetProfilePage />} />
          <Route path="/adoption-process" element={<AdoptionProcessPage />} />
          <Route path="/give" element={<GivePage />} />
          <Route path="/volunteer" element={<VolunteerPage />} />
          <Route path="/help" element={<HelpPage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
