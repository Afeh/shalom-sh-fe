import { useCallback, useEffect, useMemo, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { MobileActionBar } from './components/MobileActionBar';
import { PrivacyDialog } from './components/PrivacyDialog';
import { RouteAnnouncer } from './components/RouteAnnouncer';
import { ScrollProgress } from './components/ScrollProgress';
import { SiteFooter } from './components/SiteFooter';
import { SiteHeader } from './components/SiteHeader';
import { SpineNav } from './components/SpineNav';
import { pageForPath } from './content/pages';
import { useActiveSection } from './hooks/useActiveSection';
import { usePageMeta } from './hooks/usePageMeta';
import { track } from './lib/analytics';
import { scrollToSection } from './lib/scroll';
import { About } from './pages/About';
import { Founder } from './pages/Founder';
import { Home } from './pages/Home';
import { NotFound } from './pages/NotFound';
import { ServicesPage } from './pages/Services';

export default function App() {
  const location = useLocation();
  const { spine } = pageForPath(location.pathname);
  const spineIds = useMemo(() => spine.map((section) => section.id), [spine]);
  const activeId = useActiveSection(spineIds);
  const [preselect, setPreselect] = useState<{ service: string; nonce: number } | undefined>(
    undefined,
  );
  const [privacyOpen, setPrivacyOpen] = useState(false);

  usePageMeta(location.pathname);

  const openPrivacy = useCallback(() => setPrivacyOpen(true), []);
  const closePrivacy = useCallback(() => setPrivacyOpen(false), []);

  const requestConsultation = useCallback(() => {
    setPreselect((current) => ({
      service: 'neurosurgery',
      nonce: (current?.nonce ?? 0) + 1,
    }));
    scrollToSection('appointment');
  }, []);

  useEffect(() => {
    track('section_view', { section: activeId });
  }, [activeId]);

  return (
    <>
      <ScrollProgress />
      <RouteAnnouncer />

      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <SiteHeader activeId={activeId} sections={spine} />
      {spine.length > 0 ? <SpineNav activeId={activeId} sections={spine} variant="rail" /> : null}

      <main id="main" tabIndex={-1}>
        <Routes>
          <Route
            path="/"
            element={
              <Home
                preselect={preselect}
                onOpenPrivacy={openPrivacy}
                onRequestConsultation={requestConsultation}
              />
            }
          />
          <Route path="/about" element={<About />} />
          <Route path="/founder" element={<Founder />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <SiteFooter onOpenPrivacy={openPrivacy} />
      <MobileActionBar />
      <PrivacyDialog open={privacyOpen} onClose={closePrivacy} />
    </>
  );
}
