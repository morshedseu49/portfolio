import { useEffect, useState } from 'react';

const themeColors = { light: '#ffffff', dark: '#0d1230' };

// index.html sets the first theme; this hook keeps it in step afterwards.
export function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'light');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', themeColors[theme]);
  }, [theme]);

  // Follow the device setting until the visitor picks a theme.
  useEffect(() => {
    const query = window.matchMedia('(prefers-color-scheme: dark)');
    const follow = (e) => {
      let saved = null;
      try { saved = localStorage.getItem('theme'); } catch { /* storage blocked */ }
      if (!saved) setTheme(e.matches ? 'dark' : 'light');
    };
    query.addEventListener('change', follow);
    return () => query.removeEventListener('change', follow);
  }, []);

  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('theme', next); } catch { /* storage blocked */ }
    setTheme(next);
  };

  return [theme, toggle];
}
