import type { ReactNode } from 'react';

type Props = {
  href: string;
  variant?: 'primary' | 'ghost' | 'light';
  external?: boolean;
  arrow?: boolean;
  children: ReactNode;
};

export function Arrow() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function Button({ href, variant = 'primary', external, arrow, children }: Props) {
  const ext = external ? { target: '_blank', rel: 'noopener noreferrer' } : {};
  return (
    <a className={`btn btn--${variant}`} href={href} {...ext}>
      {children}
      {arrow && <Arrow />}
    </a>
  );
}
