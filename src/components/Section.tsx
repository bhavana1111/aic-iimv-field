import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

type Props = {
  id: string;
  eyebrow: string;
  title: string;
  intro?: string;
  tone?: 'default' | 'alt' | 'dark';
  children: ReactNode;
};

export function Section({ id, eyebrow, title, intro, tone = 'default', children }: Props) {
  const headingId = `${id}-title`;
  return (
    <section id={id} className={`section section--${tone}`} aria-labelledby={headingId}>
      <div className="container">
        <Reveal className="section__head">
          <p className="eyebrow">{eyebrow}</p>
          <h2 id={headingId} className="section__title">
            {title}
          </h2>
          {intro && <p className="section__intro">{intro}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
