import { site } from '../content/site';
import { Section } from '../components/Section';
import { Reveal } from '../components/Reveal';
import { T } from '../components/Placeholder';

const { who } = site;

export function Who() {
  return (
    <Section id="who" eyebrow={who.eyebrow} title={who.title}>
      <Reveal>
        <div className="who__grid">
          {who.groups.map((g) => (
            <div className="who__group" key={g.title}>
              <p className="who__label">{g.label}</p>
              <h3 className="who__title">{g.title}</h3>
              <p className="who__body">{g.body}</p>
            </div>
          ))}
        </div>
      </Reveal>
      <Reveal className="sectors">
        <div>
          <h3 className="sectors__title">{who.sectorsTitle}</h3>
          <p className="sectors__note">{who.sectorsNote}</p>
        </div>
        <ul className="chips">
          {who.sectors.map((s) => (
            <li className="chip" key={s}>
              {s}
            </li>
          ))}
        </ul>
      </Reveal>
      <p className="who__eligibility">
        <strong>{who.eligibilityTitle}</strong>
        <T value={who.eligibility} />
      </p>
    </Section>
  );
}
