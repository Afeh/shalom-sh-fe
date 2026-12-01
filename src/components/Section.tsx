import { useEffect, useRef, useState, type ReactNode } from 'react';
import { cx } from '../lib/cx';
import styles from './Section.module.css';

type SectionProps = {
  children: ReactNode;
  id?: string;
  tone?: 'white' | 'mist' | 'navy';
  spacing?: 'default' | 'tight' | 'none';
  labelledBy?: string;
  ariaLabel?: string;
  className?: string;
};

export function Section({
  children,
  id,
  tone = 'white',
  spacing = 'default',
  labelledBy,
  ariaLabel,
  className,
}: SectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id={id}
      aria-labelledby={labelledBy}
      aria-label={ariaLabel}
      className={cx(
        'anchor',
        styles.section,
        styles.reveal,
        isVisible && styles.visible,
        styles[tone],
        spacing === 'tight' && styles.tight,
        spacing === 'none' && styles.none,
        tone === 'navy' && 'on-navy',
        className,
      )}
    >
      {children}
    </section>
  );
}
