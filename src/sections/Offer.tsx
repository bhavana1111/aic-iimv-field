import { site } from '../content/site';
import { Section } from '../components/Section';
import { Reveal } from '../components/Reveal';
import { Card } from '../components/Card';
import { T } from '../components/Placeholder';

const { offer } = site;

export function Offer() {
  return (
    <Section id="offer" eyebrow={offer.eyebrow} title={offer.title} intro={offer.intro} tone="alt">
      <div className="offer__grid">
        {offer.cards.map((c, i) => (
          <Reveal key={c.title} delay={(i % 3) * 80}>
            <Card tag={c.tag} title={c.title} body={c.body} />
          </Reveal>
        ))}
      </div>
      <Reveal className="journey">
        <div className="journey__head">
          <h3 className="journey__title">{offer.journeyTitle}</h3>
          <p className="journey__note">{offer.journeyNote}</p>
        </div>
        <ol className="journey__steps">
          {offer.journey.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
        <p className="journey__timeline">
          <T value={offer.timeline} />
        </p>
      </Reveal>
    </Section>
  );
}
