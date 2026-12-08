import { useLenis } from 'lenis/react';
import { useState, useEffect } from 'react';
import { FaSquareGithub, FaLinkedin, FaSun, FaMoon } from 'react-icons/fa6';

import { useTheme } from '../../context/ThemeProvider';
import logo from '../../assets/images/logo.svg';
import './styles.scss';

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleMenu = () => setIsMenuOpen((prev) => !prev);
  const lenis = useLenis();

  function scrollTo(event, targetId) {
    event.preventDefault();
    lenis?.scrollTo(targetId);
  }

  useEffect(function watchBreakpoint() {
    // TODO: Pull in media query breakpoing from styles.
    const mql = matchMedia('(width >= 600px)');

    const handleBreakpointChange = (mqlEvent) => {
      if (mqlEvent.matches) setIsMenuOpen(false);
    };

    mql.addEventListener('change', handleBreakpointChange);

    return () => mql.removeEventListener('change', handleBreakpointChange);
  }, []);

  return (
    <nav className="nav">
      <a
        className="nav__logo"
        href="#top"
        aria-label="Scroll to top"
        onClick={(e) => scrollTo(e, '#hero')}
      >
        <img src={logo} alt="" />
      </a>

      <div className="nav__controls">
        <button
          className="nav__theme-toggle"
          type="button"
          aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          onClick={toggleTheme}
        >
          {theme === 'dark' ? <FaSun /> : <FaMoon />}
        </button>

        <button
          className="nav__menu-toggle"
          type="button"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-controls="nav-menu"
          aria-expanded={isMenuOpen}
          onClick={toggleMenu}
        >
          <div className="nav__menu-toggle-bar" />
          <div className="nav__menu-toggle-bar" />
          <div className="nav__menu-toggle-bar" />
        </button>
      </div>

      <div id="nav-menu" className={`nav__menu ${isMenuOpen ? 'nav__menu--open' : ''}`}>
        <ul className="nav__inner-links">
          <li>
            <a href="#About" onClick={(e) => scrollTo(e, '#about')}>
              About
            </a>
          </li>
          <li>
            <a href="#Projects" onClick={() => {}}>
              Projects
            </a>
          </li>
          <li>
            <a href="#Contact" onClick={() => {}}>
              Contact
            </a>
          </li>
        </ul>

        <ul className="nav__outer-links">
          <li>
            <a
              className="nav__icon-link"
              href="https://github.com/cs-schmidt"
              rel="author external noopener noreferrer"
              target="_blank"
              aria-label="GitHub profile"
            >
              <FaSquareGithub className="nav__icon-link" aria-hidden="true" />
            </a>
          </li>
          <li>
            <a
              className="nav__icon-link"
              href="https://www.linkedin.com/in/cs-schmidt"
              rel="author external noopener noreferrer"
              target="_blank"
              aria-label="LinkedIn profile"
            >
              <FaLinkedin className="nav__icon-link" aria-hidden="true" />
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
