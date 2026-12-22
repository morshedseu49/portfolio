import { useEffect, useState } from 'react';
import { useMusic } from './useMusic';

// The desktop's pretend hardware. Wi-Fi, Bluetooth and AirDrop only change how the desktop looks.
// Focus, Low Power, brightness and sound have a real effect on the page.
export function useSystem() {
  const [state, setState] = useState({
    wifi: true, network: 'Morshed-5G', bluetooth: true, airdrop: true, focus: false, lowPower: false, brightness: 100, volume: 60,
  });
  const set = (key, value) => setState((old) => ({ ...old, [key]: value }));
  const music = useMusic(state.volume);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('low-power', state.lowPower);
    return () => root.classList.remove('low-power');
  }, [state.lowPower]);

  return { ...state, set, flip: (key) => setState((old) => ({ ...old, [key]: !old[key] })), music };
}
