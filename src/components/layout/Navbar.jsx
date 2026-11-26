import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FileDown, Sparkles } from 'lucide-react';
import './Navbar.css';

const NAV_LINKS = [
  { id: 'spotlight', label: 'Spotlight' },
  { id: 'architecture', label: 'Process' },
  { id: 'skills', label: 'Stack' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('hero');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const offsets = NAV_LINKS.map(({ id }) => {
        const el = document.getElementById(id);
        if (!el) return { id, top: Infinity };
        return { id, top: Math.abs(el.getBoundingClientRect().top - 140) };
      });
      const closest = offsets.reduce((a, b) => (b.top < a.top ? b : a), { id: 'hero', top: Infinity });
      if (window.scrollY < 260) {
        setActiveId('hero');
      } else {
        setActiveId(closest.id);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      if (window.__lenisScrollTo) {
        window.__lenisScrollTo(el);
      } else {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setMenuOpen(false);
  };

  return (
    <nav className={`portfolio-navbar ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="nav-inner">
        <Link
          to="/"
          className="nav-brand"
          onClick={() => {
            if (window.__lenisScrollTo) window.__lenisScrollTo(0);
            else window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <span className="nav-brand-mark" aria-hidden="true">
            <Sparkles size={14} />
          </span>
          <span>Simardeep</span>
          <span className="nav-brand-serif">Singh</span>
        </Link>

        <button
          className={`nav-toggle ${menuOpen ? 'open' : ''}`}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
          <span />
        </button>

        <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {NAV_LINKS.map(({ id, label }) => (
            <li key={id}>
              <button
                type="button"
                className={`nav-link ${activeId === id ? 'is-active' : ''}`}
                onClick={() => scrollTo(id)}
              >
                {label}
              </button>
            </li>
          ))}
          <li className="nav-cv-wrap">
            <button
              type="button"
              className="nav-cv-btn"
              onClick={() => {
                setMenuOpen(false);
                window.print();
              }}
            >
              <FileDown size={14} />
              <span>Save CV</span>
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
