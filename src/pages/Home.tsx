import { Contact } from '../sections/Contact';
import { EmergencyStrip } from '../sections/EmergencyStrip';
import { Faq } from '../sections/Faq';
import { FounderPreview } from '../components/FounderPreview';
import { Hero } from '../sections/Hero';
import { Neurosurgery } from '../sections/Neurosurgery';
import { Outreach } from '../sections/Outreach';
import { Pillars } from '../sections/Pillars';
import { Services } from '../sections/Services';

type HomeProps = {
  preselect?: { service: string; nonce: number };
  onOpenPrivacy: () => void;
  onRequestConsultation: () => void;
};

export function Home({ preselect, onOpenPrivacy, onRequestConsultation }: HomeProps) {
  return (
    <>
      <Hero />
      <EmergencyStrip />
      <Services />
      <Neurosurgery onRequestConsultation={onRequestConsultation} />
      <FounderPreview onRequestAppointment={onRequestConsultation} />
      <Pillars />
      <Outreach />
      <Contact preselect={preselect} onOpenPrivacy={onOpenPrivacy} />
      <Faq />
    </>
  );
}
