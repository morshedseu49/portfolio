import { useState } from 'react';
import { IconArt } from './components/AppIcon';
import Desktop from './components/Desktop';
import Phone from './components/Phone';
import { useAppearance } from './hooks/useAppearance';
import { useDesk } from './hooks/useDesk';
import { useIsPhone } from './hooks/useIsPhone';
import { useSystem } from './hooks/useSystem';
import { useWindows } from './hooks/useWindows';

export default function App() {
  const appearance = useAppearance();
  const system = useSystem();
  const desk = useDesk();
  const desktop = useWindows('notes');
  const isPhone = useIsPhone();
  const [layer, setLayer] = useState(null); // the full-screen layer on top, such as 'search' or 'lock'
  const [guide, setGuide] = useState(null); // the tour being shown: { name, step }
  const [seen, setSeen] = useState([]); // recruiter fast track steps already visited

  const tour = {
    guide,
    seen,
    start: (name, step = 0) => {
      setGuide({ name, step });
      if (name === 'recruiter') setSeen((old) => (old.includes(step) ? old : [...old, step]));
    },
    stop: () => setGuide(null),
  };
  const shared = { appearance, system, desk, tour, layer, setLayer };
  return (
    <>
      <IconArt />
      {isPhone ? <Phone {...shared} /> : <Desktop {...shared} {...desktop} />}
    </>
  );
}
