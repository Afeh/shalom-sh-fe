import { useState } from 'react';
import { MapPin } from 'lucide-react';
import { site } from '../content/site';
import { Button } from './Button';
import styles from './MapEmbed.module.css';

export function MapEmbed() {
  const [shown, setShown] = useState(false);
  const { lat, lon } = site.address.mapCenter;

  const bbox = [lon - 0.012, lat - 0.007, lon + 0.012, lat + 0.007]
    .map((value) => value.toFixed(5))
    .join('%2C');

  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat}%2C${lon}`;

  return (
    <div className={styles.wrap}>
      {shown ? (
        <iframe className={styles.frame} src={src} title={site.contact.map.title} loading="lazy" />
      ) : (
        <Button
          variant="outline"
          icon={<MapPin size={20} strokeWidth={1.75} />}
          onClick={() => setShown(true)}
        >
          {site.contact.map.button}
        </Button>
      )}
      <p className={styles.note}>{site.contact.map.note}</p>
    </div>
  );
}
