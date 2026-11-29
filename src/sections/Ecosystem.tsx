import { site } from '../content/site';
import { Section } from '../components/Section';
import { Reveal } from '../components/Reveal';
import { Button } from '../components/Button';

const { ecosystem: eco } = site;

type NodeKey = keyof typeof eco.nodes;

function Node({ k }: { k: NodeKey }) {
  const n = eco.nodes[k];
  return (
    <div className={`eco__node eco__node--${k}`}>
      <p className="eco__kicker">{n.kicker}</p>
      <h3 className="eco__name">{n.name}</h3>
      <p className="eco__note">{n.note}</p>
    </div>
  );
}

export function Ecosystem() {
  return (
    <Section id="ecosystem" eyebrow={eco.eyebrow} title={eco.title} intro={eco.intro} tone="dark">
      <Reveal>
        <figure className="eco__diagram" role="img" aria-label={eco.diagramLabel} style={{ margin: 0 }}>
          <Node k="host" />
          <Node k="funder" />
          <div className="eco__links" aria-hidden="true">
            <svg className="eco__lines" viewBox="0 0 100 10" preserveAspectRatio="none">
              <line x1="25" y1="0" x2="25" y2="10" stroke="currentColor" strokeWidth="1.25" vectorEffect="non-scaling-stroke" />
              <line x1="25" y1="0" x2="68" y2="10" stroke="currentColor" strokeWidth="1.25" vectorEffect="non-scaling-stroke" />
              <line x1="75" y1="0" x2="75" y2="10" stroke="#f39110" strokeWidth="1.5" strokeDasharray="5 5" vectorEffect="non-scaling-stroke" />
            </svg>
            <span className="eco__edge eco__edge--a">{eco.edges.setsUp}</span>
            <span className="eco__edge eco__edge--b">{eco.edges.setsUp}</span>
            <span className="eco__edge eco__edge--c">{eco.edges.funds}</span>
          </div>
          <Node k="parent" />
          <Node k="aic" />
        </figure>
      </Reveal>

      <div className="eco__lower">
        <Reveal>
          <h3 className="eco__subtitle">{eco.exchangeTitle}</h3>
          <ul className="exchange">
            {eco.exchange.map((x) => (
              <li key={x.who}>
                <span className="exchange__who">{x.who}</span>
                <span className="exchange__gets">{x.gets}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={100} className="parent">
          <p className="parent__label">{eco.nodes.parent.name}</p>
          <h3 className="eco__subtitle">{eco.parentStatsTitle}</h3>
          <p className="eco__subnote">{eco.parentStatsNote}</p>
          <dl className="stats">
            {eco.parentStats.map((s) => (
              <div key={s.label}>
                <dt className="visually-hidden">{s.label}</dt>
                <dd style={{ margin: 0 }}>
                  <span className="stat__value">{s.value}</span>
                  <span className="stat__label" style={{ display: 'block' }}>
                    {s.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
          <p className="parent__source">{eco.parentStatsSource}</p>
          <div className="services">
            <h4>{eco.parentServicesTitle}</h4>
            <p className="eco__subnote">{eco.parentServicesNote}</p>
            <ul>
              {eco.parentServices.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
          <Button href={eco.parentLink.href} external variant="light" arrow>
            {eco.parentLink.label}
          </Button>
        </Reveal>
      </div>
    </Section>
  );
}
