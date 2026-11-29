import { site } from '../content/site';
import { Reveal } from '../components/Reveal';
import { T } from '../components/Placeholder';

const { contact } = site;

export function Contact() {
  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="container contact__grid">
        <Reveal>
          <p className="eyebrow">{contact.eyebrow}</p>
          <h2 id="contact-title" className="contact__title">
            {contact.title}
          </h2>
          <p className="contact__lede">{contact.lede}</p>
          <dl className="contact__location">
            <dt>{contact.locationLabel}</dt>
            <dd>{contact.location}</dd>
          </dl>
        </Reveal>
        <div className="contact__blocks">
          {contact.blocks.map((b, i) => (
            <Reveal key={b.title} delay={(i % 2) * 80} className="contact__block">
              <h3>{b.title}</h3>
              {b.lines.map((l, j) => (
                <p key={j}>
                  <T value={l} />
                </p>
              ))}
              {'links' in b && b.links && (
                <div className="contact__links">
                  {b.links.map((l) => (
                    <a key={l.href} href={l.href} {...('external' in l && l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                      {l.label}
                    </a>
                  ))}
                </div>
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
