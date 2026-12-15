import type { Founder } from '../content/founder';
import { Photo } from './Photo';
import { Reveal } from './Reveal';
import styles from './InnovationFeature.module.css';

export function InnovationFeature({ innovation }: { innovation: Founder['innovation'] }) {
  return (
    <div className={styles.grid}>
      <Reveal as="figure" variant="left" className={styles.visual}>
        <div className={styles.photos}>
          {innovation.photos.map((photo) => (
            <Photo
              key={photo.alt}
              shape="rect"
              width={photo.width}
              height={photo.height}
              className={styles.photo}
              alt={photo.alt}
              description={photo.alt}
              src={photo.src}
            />
          ))}
        </div>
        <figcaption className={styles.caption}>{innovation.caption}</figcaption>
      </Reveal>

      <Reveal variant="right" className={styles.body}>
        <p>{innovation.body}</p>
      </Reveal>
    </div>
  );
}
