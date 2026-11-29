import { site } from '../content/site';
import { Button } from '../components/Button';

const { hero } = site;

/** Abstract growth motif: rising stepped bars and an ascending arc. Original artwork, no stock imagery. */
function HeroArt() {
  const bars = [28, 44, 62, 86, 116, 152];
  return (
    <svg className="hero__art" viewBox="0 0 400 360" fill="none" aria-hidden="true">
      <circle cx="300" cy="96" r="72" stroke="currentColor" strokeOpacity="0.12" />
      <circle cx="300" cy="96" r="112" stroke="currentColor" strokeOpacity="0.08" />
      {bars.map((h, i) => (
        <rect key={i} x={34 + i * 56} y={320 - h} width="34" height={h} rx="4" fill={i === bars.length - 1 ? '#da3d01' : 'currentColor'} fillOpacity={i === bars.length - 1 ? 1 : 0.1 + i * 0.1} />
      ))}
      <path d="M30 300 C 140 290, 240 220, 330 120" stroke="#b83200" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M314 118 L332 118 L332 136" stroke="#b83200" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="30" cy="300" r="5" fill="#f39110" />
      <line x1="20" y1="332" x2="380" y2="332" stroke="currentColor" strokeOpacity="0.35" />
    </svg>
  );
}

function GridPattern() {
  return (
    <svg className="hero__grid" width="100%" height="100%" aria-hidden="true">
      <defs>
        <pattern id="hero-grid" width="48" height="48" patternUnits="userSpaceOnUse">
          <path d="M48 0H0V48" fill="none" stroke="currentColor" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#hero-grid)" />
    </svg>
  );
}

export function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <GridPattern />
      <div className="container hero__inner">
        <div>
          <p className="eyebrow hero__eyebrow">{hero.eyebrow}</p>
          <h1 id="hero-title" className="hero__title">
            {hero.title}
          </h1>
          <p className="hero__lede">{hero.lede}</p>
          <div className="hero__ctas">
            <Button href={hero.primaryCta.href} arrow>
              {hero.primaryCta.label}
            </Button>
            <Button href={hero.secondaryCta.href} variant="ghost">
              {hero.secondaryCta.label}
            </Button>
          </div>
          <ul className="hero__badges">
            {hero.badges.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </div>
        <HeroArt />
      </div>
    </section>
  );
}
