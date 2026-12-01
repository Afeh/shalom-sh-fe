import { createElement, type CSSProperties, type HTMLAttributes, type ReactNode } from 'react';
import { useInView } from '../hooks/useInView';
import { cx } from '../lib/cx';
import styles from './Reveal.module.css';

type RevealTag = 'div' | 'article' | 'li' | 'section' | 'ul' | 'figure';

type RevealProps = HTMLAttributes<HTMLElement> & {
  children: ReactNode;
  /** Element to render; defaults to a plain div. */
  as?: RevealTag;
  /** Direction the element travels from. */
  variant?: 'up' | 'fade' | 'left' | 'right' | 'zoom' | 'rise';
  /** Delay in ms before this element animates in. */
  delay?: number;
  once?: boolean;
};

/**
 * Reveals its content with an eased transition every time it scrolls into view,
 * so the motion replays when the visitor scrolls back. Motion is disabled
 * entirely under prefers-reduced-motion (see Reveal.module.css).
 */
export function Reveal({
  children,
  as = 'div',
  variant = 'up',
  delay = 0,
  once = false,
  className,
  style,
  ...rest
}: RevealProps) {
  const { ref, inView } = useInView<HTMLElement>({ once });

  return createElement(
    as,
    {
      ref,
      className: cx(styles.reveal, styles[variant], inView && styles.visible, className),
      style: { ...style, '--reveal-delay': `${delay}ms` } as CSSProperties,
      ...rest,
    },
    children,
  );
}
