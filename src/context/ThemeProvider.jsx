import {
  createContext,
  useContext,
  useState,
  useLayoutEffect,
  useEffect,
  useMemo,
  useCallback
} from 'react';
import PropTypes from 'prop-types';

const validThemes = new Set(['dark', 'light']);

export const ThemeContext = createContext();

export default function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    if (validThemes.has(savedTheme)) return savedTheme;
    return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  const toggleTheme = useCallback(() => {
    setTheme((prevTheme) => (prevTheme === 'dark' ? 'light' : 'dark'));
  }, []);

  const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme]);

  useLayoutEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('theme', theme);
  }, [theme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

ThemeProvider.propTypes = {
  children: PropTypes.node.isRequired
};

/**
 * Returns the active `theme` (`'dark'` | `'light'`) and `toggleTheme` handler
 * from the nearest `ThemeProvider`.
 */
export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('Expected useTheme() to be called in a ThemeProvider');
  return context;
}
