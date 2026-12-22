import { useEffect } from 'react';
import Dialog from './Dialog';
import portrait from '../assets/images/morshed-cutout.webp';
import { clockTime, useNow } from '../hooks/useNow';

export default function Power({ mode, setLayer, open, system }) {
  const now = useNow();
  const wake = () => setLayer(null);
  useEffect(() => {
    if (mode !== 'restart') return undefined;
    const timer = setTimeout(() => window.location.reload(), 1700);
    return () => clearTimeout(timer);
  }, [mode]);

  if (mode === 'lock') {
    return (
      <Dialog className="lock" label="Locked" onClose={wake}>
        <div className="lock-page">
          <p className="lock-time">{clockTime(now, { clock24: system.prefs.clock24 }).replace(/ [AP]M/, '')}</p>
          <p>{now.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
          <span className="avatar"><img src={portrait} alt="" /></span>
          <p><strong>Md. Golam Morshed</strong></p>
          <button type="button" autoFocus onClick={wake}>Click to enter</button>
          <button type="button" onClick={() => { wake(); open('quickview'); }}>Recruiter? See the 30-second summary</button>
        </div>
      </Dialog>
    );
  }
  if (mode === 'restart') {
    return (
      <Dialog key="restart" className="power" label="Restarting" onClose={() => window.location.reload()}>
        <div className="power-page" role="status"><span className="about-logo">M</span><span className="boot" /><span className="sr-only">Restarting</span></div>
      </Dialog>
    );
  }
  const off = mode === 'off';
  return (
    <Dialog key={mode} className="power" label={off ? 'Shut down' : 'Asleep'} onClose={() => setLayer(off ? 'restart' : null)}>
      <button type="button" className="power-page" autoFocus onClick={() => setLayer(off ? 'restart' : null)}>{off ? 'Click or press any key to turn on' : 'Click or press any key to wake'}</button>
      <AnyKey run={() => setLayer(off ? 'restart' : null)} />
    </Dialog>
  );
}

function AnyKey({ run }) {
  useEffect(() => {
    window.addEventListener('keydown', run);
    return () => window.removeEventListener('keydown', run);
  });
  return null;
}
