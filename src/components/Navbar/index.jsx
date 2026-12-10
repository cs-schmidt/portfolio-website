import { clsx } from 'clsx';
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
  const menuRef = useRef(null);

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);

  /**
   * Makes a click handler that closes the mobile menu and smoothly scrolls to
   * `target` via Lenis with `options` (falls back to native navigation if Lenis
   * is missing). If `target` is omitted, resolves from the element's `href` and
   * no-ops if none exists.
   */
  function createScrollToHandler({ target, ...options } = {}) {
    return function scrollToHandler(event) {
      // Warn of improper usage during development
      if (process.env.NODE_ENV === 'development') {
        const tagName = event.currentTarget?.tagName;
        if (tagName !== 'A' && tagName !== 'BUTTON') {
          const received = tagName ? `<${tagName.toLowerCase()}>` : 'an unknown target';
          /* eslint no-console: "off" */
          console.warn(
            '[createScrollToHandler]: Expected handler to be attached to an <a> or ' +
              `<button> element, not ${received}. Non-interactive elements break ` +
              'keyboard accessibility and native fallbacks.'
          );
        }
      }

      if (isMenuOpen) {
        lenis?.start();
        setIsMenuOpen(false);
      }

      // Fall back to an 'href' attribute if `target` is omitted; no-op if
      // resolution is nullish.
      const resolvedTarget =
        target === undefined ? event.currentTarget?.getAttribute('href') : target;
      if (resolvedTarget === null) return;

      if (lenis) {
        lenis.scrollTo(resolvedTarget, options);
        event.preventDefault();
      }
    };
  }

  useEffect(
    function toggleScrolling() {
      if (isMenuOpen) {
        lenis?.stop();
        document.documentElement.style.overflow = 'hidden';
      }

      // Re-enables scrolling when the menu closes or if the navbar were to
      // unmount.
      return function reenableScrolling() {
        lenis?.start();
        document.documentElement.style.removeProperty('overflow');
      };
    },
    [isMenuOpen, lenis]
  );

  useEffect(function syncMenuWithBreakpoint() {
    // TODO: Pull in media query breakpoint from styles.
    const breakpointQuery = matchMedia('(width >= 600px)');

    const handleBreakpoint = () => {
      setIsMenuOpen(false);

      const menu = menuRef.current;
      if (!menu) return;

      menu.style.transition = 'none';

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          menu.style.removeProperty('transition');
          if (!menu.getAttribute('style')) menu.removeAttribute('style');
        });
      });
    };

    breakpointQuery.addEventListener('change', handleBreakpoint);

    return () => breakpointQuery.removeEventListener('change', handleBreakpoint);
  }, []);

  return (
    <header>
      <nav className="navbar" aria-label="Main">
        <a
          className="navbar__logo"
          href="#hero"
          aria-label="Ethan Schmidt - Scroll to top"
          onClick={createScrollToHandler()}
        >
          <Logo aria-hidden="true" />
        </a>

        <div className="navbar__controls">
          <button
            className="navbar__theme-toggle"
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
            className="navbar__menu-toggle"
            type="button"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-controls="navbar-menu"
            aria-expanded={isMenuOpen}
            onClick={toggleMenu}
          >
            <span className="navbar__menu-toggle-bar" aria-hidden="true" />
            <span className="navbar__menu-toggle-bar" aria-hidden="true" />
            <span className="navbar__menu-toggle-bar" aria-hidden="true" />
          </button>
        </div>

        <div
          ref={menuRef}
          id="navbar-menu"
          className={clsx('navbar__menu', isMenuOpen && 'navbar__menu--open')}
        >
          <ul className="navbar__inner-links">
            <li>
              <a href="#about" onClick={createScrollToHandler()}>
                About
              </a>
            </li>
            <li>
              <a href="#projects" onClick={createScrollToHandler({ offset: -64 })}>
                Projects
              </a>
            </li>
            <li>
              <a href="#contact" onClick={createScrollToHandler({ offset: -64 })}>
                Contact
              </a>
            </li>
          </ul>

          <ul className="navbar__outer-links">
            <li>
              <a
                className="navbar__icon-link"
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
                className="navbar__icon-link"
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
