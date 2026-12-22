import { useEffect, useState } from 'react';
import { useMusic } from './useMusic';
import { useSaved } from './useSaved';

const defaults = { dock: 50, magnify: true, icons: true, date: true, clock24: false, shortcuts: true };

// The computer's pretend hardware and its saved preferences. Wi-Fi, Bluetooth and AirDrop only change
// how the desktop looks. Focus, Low Power, brightness and sound have a real effect on the page.
export function useSystem() {
  const [state, setState] = useState({
    wifi: true, network: 'Morshed-5G', bluetooth: true, airdrop: true, focus: false, lowPower: false, brightness: 100, volume: 60, devices: ['keyboard', 'trackpad'],
  });
  const [saved, setSaved] = useSaved('preferences', defaults);
  const set = (key, value) => setState((old) => ({ ...old, [key]: value }));
  const music = useMusic(state.volume);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('low-power', state.lowPower);
    return () => root.classList.remove('low-power');
  }, [state.lowPower]);

  return {
    ...state,
    set,
    flip: (key) => setState((old) => ({ ...old, [key]: !old[key] })),
    prefs: { ...defaults, ...saved },
    setPref: (key, value) => setSaved((old) => ({ ...old, [key]: value })),
    music,
  };
}
