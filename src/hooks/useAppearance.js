import { useEffect, useState } from 'react';

const read = (key, fallback) => {
  try { return localStorage.getItem(key) || fallback; } catch { return fallback; }
};
const save = (key, value) => {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } catch { /* storage blocked: the choice lasts for this visit only */ }
};

// theme is 'auto', 'light' or 'dark'. index.html applies the same values before first paint.
export function useAppearance() {
  const [theme, setThemeState] = useState(() => read('theme', 'auto'));
  const [wallpaper, setWallpaperState] = useState(() => read('wallpaper', 'river'));
  const [accent, setAccentState] = useState(() => read('accent', 'blue'));
  const [deviceDark, setDeviceDark] = useState(() => window.matchMedia('(prefers-color-scheme: dark)').matches);

  useEffect(() => {
    const query = window.matchMedia('(prefers-color-scheme: dark)');
    const update = (e) => setDeviceDark(e.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  const dark = theme === 'auto' ? deviceDark : theme === 'dark';

  useEffect(() => {
    Object.assign(document.documentElement.dataset, { theme: dark ? 'dark' : 'light', wallpaper, accent });
  }, [dark, wallpaper, accent]);

  return {
    theme,
    dark,
    wallpaper,
    accent,
    setTheme: (value) => { save('theme', value === 'auto' ? null : value); setThemeState(value); },
    setWallpaper: (value) => { save('wallpaper', value); setWallpaperState(value); },
    setAccent: (value) => { save('accent', value); setAccentState(value); },
  };
}
