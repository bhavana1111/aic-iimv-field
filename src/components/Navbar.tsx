import { useEffect, useState } from 'react';
import { site } from '../content/site';

const { nav } = site;

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>('');
  const [scrolled, setScrolled] = useState(false);

  // Scroll-spy: the section crossing the upper-middle band of the viewport is active.
  useEffect(() => {
    const sections = nav.items
      .map((i) => document.getElementById(i.id))
      .filter((el): el is HTMLElement => el !== null);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: '-40% 0px -55% 0px' },
    );
    sections.forEach((s) => io.observe(s));
    const top = document.getElementById('top');
    const topIo = new IntersectionObserver(([e]) => e.isIntersecting && setActive(''), { rootMargin: '-40% 0px -55% 0px' });
    if (top) topIo.observe(top);
    return () => {
      io.disconnect();
      topIo.disconnect();
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Mobile menu: lock body scroll, close on Esc and when resizing up to desktop.
  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    const mq = window.matchMedia('(min-width: 881px)');
    const onMq = () => mq.matches && setOpen(false);
    window.addEventListener('keydown', onKey);
    mq.addEventListener('change', onMq);
    return () => {
      window.removeEventListener('keydown', onKey);
      mq.removeEventListener('change', onMq);
    };
  }, [open]);

  return (
    <header className={`header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container header__inner">
        <a href="#top" className="wordmark" onClick={() => setOpen(false)}>
          <span className="wordmark__aic">AIC</span>{' '}
          <span className="wordmark__dot" aria-hidden="true" />
          <span>IIMV FIELD</span>
          <span className="visually-hidden"> (back to top)</span>
        </a>
        <nav aria-label="Primary">
          <button
            type="button"
            className="nav__toggle"
            aria-expanded={open}
            aria-controls="nav-panel"
            aria-label={open ? nav.menuClose : nav.menuOpen}
            onClick={() => setOpen((o) => !o)}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
          <div id="nav-panel" className={`nav__panel ${open ? 'is-open' : ''}`}>
            <ul className="nav__list">
              {nav.items.map((item) => (
                <li key={item.id}>
                  <a
                    className="nav__link"
                    href={`#${item.id}`}
                    aria-current={active === item.id ? 'true' : undefined}
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </div>
    </header>
  );
}
