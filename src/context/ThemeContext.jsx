import React, { createContext, useState, useContext, useEffect } from 'react';

const ThemeContext = createContext();

function applyThemeAttributes(theme) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.setAttribute('data-theme', theme);
  root.setAttribute('data-tone', theme);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute('content', theme === 'dark' ? '#1e1d1b' : '#eeecea');
  }
}

export const ThemeProvider = ({ children }) => {
  // Default to the light three-stones palette; persist explicit visitor choice.
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('theme') || 'light';
    applyThemeAttributes(saved);
    return saved;
  });

  useEffect(() => {
    localStorage.setItem('theme', theme);
    applyThemeAttributes(theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>;
};

// eslint-disable-next-line react-refresh/only-export-components -- Co-locates consumer hook with ThemeProvider
export const useTheme = () => useContext(ThemeContext);
