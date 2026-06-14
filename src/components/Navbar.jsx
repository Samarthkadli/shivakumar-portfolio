import { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('');

  const links = [
    { href: '#about', label: 'About' },
    { href: '#media', label: 'Media' },
    { href: '#yoga', label: 'Yoga' },
    { href: '#achievements', label: 'Awards' },
    { href: '#portfolio', label: 'Portfolio' },
    { href: '#contact', label: 'Contact' },
  ];

  useEffect(() => {
    const sections = links.map(l => l.href.slice(1));

    const onScroll = () => {
      setScrolled(window.scrollY > 50);

      // Find active section
      let current = '';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 150) {
          current = id;
        }
      }
      setActive(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleClick = () => setMenuOpen(false);

  return (
    <>
      <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
        <div className="container">
          <a href="#" className="nav-logo">SHIVAKUMAR</a>
          <ul className="nav-links">
            {links.map(l => (
              <li key={l.href}>
                <a href={l.href} className={active === l.href.slice(1) ? 'active' : ''}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <button className="hamburger" onClick={() => setMenuOpen(true)} aria-label="Open menu">
            <span /><span /><span />
          </button>
        </div>
      </nav>
      <div className={`mobile-menu${menuOpen ? ' open' : ''}`}>
        <button className="mobile-close" onClick={handleClick} aria-label="Close menu">✕</button>
        {links.map(l => (
          <a key={l.href} href={l.href} onClick={handleClick}>{l.label}</a>
        ))}
      </div>
    </>
  );
}
