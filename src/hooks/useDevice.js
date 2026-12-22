import { useEffect, useState } from 'react';

export function useOnline() {
  const [online, setOnline] = useState(() => navigator.onLine);
  useEffect(() => {
    const update = () => setOnline(navigator.onLine);
    window.addEventListener('online', update);
    window.addEventListener('offline', update);
    return () => {
      window.removeEventListener('online', update);
      window.removeEventListener('offline', update);
    };
  }, []);
  return online;
}

// Returns null in browsers that don't share the battery level (Safari and Firefox).
export function useBattery() {
  const [battery, setBattery] = useState(null);
  useEffect(() => {
    if (!navigator.getBattery) return undefined;
    let source = null;
    let stopped = false;
    const update = () => setBattery({ level: Math.round(source.level * 100), charging: source.charging });
    navigator.getBattery().then((found) => {
      if (stopped) return;
      source = found;
      update();
      source.addEventListener('levelchange', update);
      source.addEventListener('chargingchange', update);
    }).catch(() => { /* not allowed here: keep the plain icon */ });
    return () => {
      stopped = true;
      source?.removeEventListener('levelchange', update);
      source?.removeEventListener('chargingchange', update);
    };
  }, []);
  return battery;
}

export function useFullscreen() {
  const [on, setOn] = useState(() => Boolean(document.fullscreenElement));
  useEffect(() => {
    const update = () => setOn(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', update);
    return () => document.removeEventListener('fullscreenchange', update);
  }, []);
  const toggle = () => {
    const change = on ? document.exitFullscreen() : document.documentElement.requestFullscreen();
    change.catch(() => { /* the browser refused; nothing changes */ });
  };
  return [on, document.fullscreenEnabled ? toggle : null];
}
