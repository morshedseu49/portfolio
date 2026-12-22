import Desktop from './components/Desktop';
import Phone from './components/Phone';
import { useAppearance } from './hooks/useAppearance';
import { useIsPhone } from './hooks/useIsPhone';
import { useWindows } from './hooks/useWindows';

export default function App() {
  const appearance = useAppearance();
  const { windows, activeId, dispatch } = useWindows('notes');
  const open = (id, target) => dispatch({ type: 'open', id, target });

  if (useIsPhone()) return <Phone appearance={appearance} />;
  return <Desktop windows={windows} activeId={activeId} dispatch={dispatch} open={open} appearance={appearance} />;
}
