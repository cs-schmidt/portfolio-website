import { useLenis } from 'lenis/react';
import { useState, useEffect, useRef } from 'react';
import { FaSquareGithub, FaLinkedin, FaSun, FaMoon } from 'react-icons/fa6';

import Logo from '../Logo';
import { useTheme } from '../../context/ThemeProvider';
import './styles.scss';

export default function Navbar() {
  const lenis = useLenis();
  const { theme, toggleTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navMenuRef = useRef(null);
  const toggleMenu = () => setIsMenuOpen((prev) => !prev);

  function handleInnerLinkClick(targetId) {
    return (e) => {
      if (isMenuOpen) lenis?.start();
      setIsMenuOpen(false);
      if (lenis) {
        e.preventDefault();
        lenis.scrollTo(targetId);
      }
    };
  }

  useEffect(
    function toggleScrolling() {
      if (lenis) {
        if (isMenuOpen) lenis.stop();
        else lenis.start();
      }

      return () => lenis?.start();
    },
    [isMenuOpen, lenis]
  );

  useEffect(function syncMenuWithBreakpoint() {
    // TODO: Pull in media query breakpoing from styles.
    const breakpointQuery = matchMedia('(width >= 600px)');

    const handleBreakpoint = () => {
      setIsMenuOpen(false);

      const navMenu = navMenuRef.current;
      if (!navMenu) return;

      navMenu.style.transition = 'none';

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          navMenu.style.removeProperty('transition');
          if (!navMenu.getAttribute('style')) navMenu.removeAttribute('style');
        });
      });
    };

    breakpointQuery.addEventListener('change', handleBreakpoint);

    return () => breakpointQuery.removeEventListener('change', handleBreakpoint);
  }, []);

  return (
    <header>
      <nav className="nav" aria-label="Main">
        <a
          className="nav__logo"
          href="#hero"
          aria-label="Ethan Schmidt - Scroll to top"
          onClick={handleInnerLinkClick('#hero')}
        >
          <Logo aria-hidden="true" />
        </a>

        <div className="nav__controls">
          <button
            className="nav__theme-toggle"
            type="button"
            aria-label={
              theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
            }
            onClick={toggleTheme}
          >
            {theme === 'dark' ? (
              <FaSun aria-hidden="true" />
            ) : (
              <FaMoon aria-hidden="true" />
            )}
          </button>
          <button
            className="nav__menu-toggle"
            type="button"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-controls="nav-menu"
            aria-expanded={isMenuOpen}
            onClick={toggleMenu}
          >
            <span className="nav__menu-toggle-bar" aria-hidden="true" />
            <span className="nav__menu-toggle-bar" aria-hidden="true" />
            <span className="nav__menu-toggle-bar" aria-hidden="true" />
          </button>
        </div>

        <div
          ref={navMenuRef}
          id="nav-menu"
          className={`nav__menu ${isMenuOpen ? 'nav__menu--open' : ''}`.trim()}
        >
          <ul className="nav__inner-links">
            <li>
              <a href="#about" onClick={handleInnerLinkClick('#about')}>
                About
              </a>
            </li>
            <li>
              <a href="#projects" onClick={handleInnerLinkClick('#projects')}>
                Projects
              </a>
            </li>
            <li>
              <a href="#contact" onClick={handleInnerLinkClick('#contact')}>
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
                <FaSquareGithub aria-hidden="true" />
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
                <FaLinkedin aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
