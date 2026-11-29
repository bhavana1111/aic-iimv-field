import { site } from '../content/site';
import { Section } from '../components/Section';
import { Reveal } from '../components/Reveal';

const { about } = site;

export function About() {
  return (
    <Section id="about" eyebrow={about.eyebrow} title={about.title}>
      <div className="about__grid">
        <Reveal className="about__text">
          {about.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </Reveal>
        <Reveal delay={100}>
          <h3 className="principles__title">{about.principlesTitle}</h3>
          <ol className="principles">
            {about.principles.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ol>
        </Reveal>
      </div>
      <Reveal>
        <dl className="facts">
          {about.keyFacts.map((f) => (
            <div className="fact" key={f.label}>
              <dt className="fact__label">{f.label}</dt>
              <dd className="fact__value" style={{ margin: 0 }}>
                {f.value}
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </Section>
  );
}
