import React, { createContext, useState, useContext, useEffect } from 'react';

const ThemeContext = createContext();

function applyThemeAttributes(theme) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.setAttribute('data-theme', theme);
  root.setAttribute('data-tone', theme);
  root.setAttribute('data-mode', theme === 'dark' ? 'dark' : 'light');
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute('content', theme === 'dark' ? '#0d1117' : '#f4f6f9');
  }
  if (typeof window !== 'undefined' && window.tasteBackgrounds?.detect) {
    window.tasteBackgrounds.detect();
  }
}

export const ThemeProvider = ({ children }) => {
  // Default to the crisp light slate palette; persist explicit visitor preference.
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
