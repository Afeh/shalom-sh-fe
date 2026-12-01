import { useCallback, useEffect, useState } from 'react';
import { MobileActionBar } from './components/MobileActionBar';
import { PrivacyDialog } from './components/PrivacyDialog';
import { ScrollProgress } from './components/ScrollProgress';
import { SiteFooter } from './components/SiteFooter';
import { SiteHeader } from './components/SiteHeader';
import { site } from './content/site';
import { useActiveSection } from './hooks/useActiveSection';
import { track } from './lib/analytics';
import { scrollToSection } from './lib/scroll';
import { Approach } from './sections/Approach';
import { Commitments } from './sections/Commitments';
import { Contact } from './sections/Contact';
import { EmergencyStrip } from './sections/EmergencyStrip';
import { Hero } from './sections/Hero';
import { Neurosurgery } from './sections/Neurosurgery';
import { Outreach } from './sections/Outreach';
import { Services } from './sections/Services';

const SPINE_IDS = site.spine.map((section) => section.id);

export default function App() {
  const activeId = useActiveSection(SPINE_IDS);
  const [preselect, setPreselect] = useState<{ service: string; nonce: number } | undefined>(
    undefined,
  );
  const [privacyOpen, setPrivacyOpen] = useState(false);

  const openPrivacy = useCallback(() => setPrivacyOpen(true), []);
  const closePrivacy = useCallback(() => setPrivacyOpen(false), []);

  const requestConsultation = useCallback(() => {
    setPreselect((current) => ({
      service: 'neurosurgical',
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

      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <SiteHeader activeId={activeId} />

      <main id="main" tabIndex={-1}>
        <Hero />
        <EmergencyStrip />
        <Services />
        <Neurosurgery onRequestConsultation={requestConsultation} />
        <Commitments />
        <Approach />
        <Outreach />
        <Contact preselect={preselect} onOpenPrivacy={openPrivacy} />
      </main>

      <SiteFooter onOpenPrivacy={openPrivacy} />
      <MobileActionBar />
      <PrivacyDialog open={privacyOpen} onClose={closePrivacy} />
    </>
  );
}
