import type { ReactNode } from 'react';

type SectionHeadingProps = {
  children: ReactNode;
  level?: 2 | 3;
  id?: string;
  className?: string;
};

export function SectionHeading({ children, level = 2, id, className }: SectionHeadingProps) {
  const Tag = level === 2 ? 'h2' : 'h3';

  return (
    <Tag id={id} className={className} tabIndex={-1} data-section-heading>
      {children}
    </Tag>
  );
}
