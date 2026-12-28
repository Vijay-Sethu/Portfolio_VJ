import { navLinks } from '../data';
import logo from '../../src/images/vj-fav.png';
import { useEffect } from 'react';

export default function Navbar({ scrolled, menuOpen, setMenuOpen, scrollProgress, theme, setTheme }) {
  const closeMenu = () => setMenuOpen(false);
  const toggleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark');

  useEffect(() => {
    if (!menuOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };

    document.addEventListener('keydown', closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [menuOpen, setMenuOpen]);

  return (
    <>
      {/* Scroll Progress Bar */}
      <div
        className="scroll-progress-bar"
        aria-hidden="true"
        style={{ width: `${scrollProgress * 100}%` }}
      />

      {/* Navigation */}
      <nav className={`nav ${scrolled ? 'nav--scrolled' : ''}`} aria-label="Main navigation">
        <a className="nav-logo" href="#home" onClick={closeMenu}>
          <span className="nav-logo-icon"><img src={logo} alt='Logo'/></span>
          <span>VJ</span>
        </a>

        <button
          className="menu-toggle"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <i /><i />
        </button>

        <div className={`nav-links ${menuOpen ? 'nav-links--open' : ''}`}>
          {navLinks.map((link) => (
            <a key={link.label} href={link.href} onClick={closeMenu}>{link.label}</a>
          ))}
          <span className="nav-status"><b />Open to work</span>
          <button
            className="theme-toggle"
            type="button"
            role="switch"
            aria-checked={theme === 'light'}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            onClick={toggleTheme}
          >
            <span className="theme-toggle-track">
              <span className="theme-toggle-thumb" aria-hidden="true">{theme === 'dark' ? '☾' : '☀'}</span>
            </span>
            <span className="theme-toggle-label">{theme === 'dark' ? 'Dark' : 'Light'}</span>
          </button>
        </div>
      </nav>
    </>
  );
}
