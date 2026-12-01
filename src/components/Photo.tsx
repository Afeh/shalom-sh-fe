import { cx } from '../lib/cx';
import styles from './Photo.module.css';

type PhotoProps = {
  alt: string;
  description: string;
  width: number;
  height: number;
  shape?: 'circle' | 'rect';
  src?: string;
  srcSet?: string;
  sizes?: string;
  sources?: { type: string; srcSet: string; sizes?: string }[];
  priority?: boolean;
  className?: string;
};

/**
 * Renders a real photo when one is supplied. Until the client sends their own
 * photography, it renders a neutral Mist placeholder naming the missing shot,
 * which is also listed in CONFIRM.md.
 */
export function Photo({
  alt,
  description,
  width,
  height,
  shape = 'rect',
  src,
  srcSet,
  sizes,
  sources,
  priority = false,
  className,
}: PhotoProps) {
  const shapeClass = shape === 'circle' ? styles.circle : styles.rect;
  const frameStyle = { aspectRatio: `${width} / ${height}` };

  if (!src) {
    return (
      <div
        className={cx(styles.photo, shapeClass, styles.placeholder, className)}
        style={frameStyle}
        role="img"
        aria-label={`Photo needed: ${description}`}
      >
        <p className={styles.placeholderText}>
          <span className={styles.placeholderLabel}>Photo needed</span>
          {description}
        </p>
      </div>
    );
  }

  const image = (
    <img
      className={styles.image}
      src={src}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
    />
  );

  return (
    <div className={cx(styles.photo, shapeClass, className)} style={frameStyle}>
      {sources && sources.length > 0 ? (
        <picture>
          {sources.map((source) => (
            <source key={source.type} type={source.type} srcSet={source.srcSet} sizes={source.sizes} />
          ))}
          {image}
        </picture>
      ) : (
        image
      )}
    </div>
  );
}
