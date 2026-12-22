import { useEffect, useState } from 'react';
import Desktop from './components/Desktop';
import Phone from './components/Phone';
import Search from './components/Search';
import { useAppearance } from './hooks/useAppearance';
import { useIsPhone } from './hooks/useIsPhone';
import { useWindows } from './hooks/useWindows';

export default function App() {
  const appearance = useAppearance();
  const { windows, activeId, dispatch } = useWindows('notes');
  const [searching, setSearching] = useState(false);
  const open = (id, target) => dispatch({ type: 'open', id, target });

  useEffect(() => {
    const shortcut = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearching(true);
      }
    };
    window.addEventListener('keydown', shortcut);
    return () => window.removeEventListener('keydown', shortcut);
  }, []);

  if (useIsPhone()) return <Phone appearance={appearance} searching={searching} setSearching={setSearching} />;
  return (
    <>
      <Desktop windows={windows} activeId={activeId} dispatch={dispatch} open={open} onSearch={() => setSearching(true)} appearance={appearance} />
      {searching && <Search open={open} onClose={() => setSearching(false)} />}
    </>
  );
}
