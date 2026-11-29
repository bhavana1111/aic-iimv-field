import { site } from '../content/site';
import { T } from '../components/Placeholder';

const { footer } = site;
const ext = { target: '_blank', rel: 'noopener noreferrer' } as const;

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div>
            <a href="#top" className="wordmark">
              <span className="wordmark__aic">AIC</span>{' '}
              <span className="wordmark__dot" aria-hidden="true" />
              <span>IIMV FIELD</span>
          <span className="visually-hidden"> (back to top)</span>
            </a>
            <p className="footer__tagline">{footer.tagline}</p>
          </div>
          <div>
            <h2>{footer.aicTitle}</h2>
            <ul className="footer__list">
              <li>
                <T value={footer.aicWebsite} />
              </li>
              <li>
                <T value={footer.aicSocials} />
              </li>
            </ul>
            <h2 style={{ marginTop: 'var(--s-4)' }}>{footer.parentTitle}</h2>
            <ul className="footer__list">
              <li>
                <a className="footer__ext" href={footer.parentLink.href} {...ext}>
                  {footer.parentLink.label}
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h2>{footer.socialsTitle}</h2>
            <ul className="footer__list">
              {footer.socials.map((s) => (
                <li key={s.href}>
                  <a className="footer__ext" href={s.href} {...ext}>
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="footer__bottom">
          <p>{footer.copyright(new Date().getFullYear())}</p>
          <p className="footer__disclaimer">{footer.disclaimer}</p>
          <a href="#top">{footer.backToTop} ↑</a>
        </div>
      </div>
    </footer>
  );
}
