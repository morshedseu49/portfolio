import { useEffect, useState } from 'react';
import Dialog from './Dialog';
import { tours } from '../data/stories';

export default function Tour({ tour, open }) {
  const { name, step } = tour.guide;
  const steps = tours[name];
  const { app, find, title, text } = steps[step];
  const [box, setBox] = useState(null);

  useEffect(() => {
    if (app) open(app);
    const measure = () => {
      const element = document.querySelector(find);
      if (!element) return;
      element.scrollIntoView({ block: 'nearest' });
      const rect = element.getBoundingClientRect();
      const frame = element.closest('.window-body')?.getBoundingClientRect();
      const top = Math.max(rect.top, frame?.top ?? 0);
      setBox({ left: rect.left - 6, top: top - 6, width: rect.width + 12, height: Math.min(rect.bottom, frame?.bottom ?? window.innerHeight) - top + 12 });
    };
    // Measure once the app is there, then again when its opening animation has ended.
    const timers = [setTimeout(measure, 30), setTimeout(measure, 280)];
    window.addEventListener('resize', measure);
    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener('resize', measure);
    };
  }, [name, step]); // eslint-disable-line

  const last = step === steps.length - 1;
  const high = box && box.top + box.height / 2 > window.innerHeight * 0.62;
  return (
    <Dialog className="tour" label="Tour" onClose={tour.stop}>
      {box && <div className="tour-light" style={box} />}
      <div className={`tour-card${high ? ' high' : ''}`} aria-live="polite">
        <p className="muted">{step + 1} of {steps.length}</p>
        <h2>{title}</h2>
        <p>{text}</p>
        <div>
          <button type="button" className="link" onClick={tour.stop}>{last ? 'Close' : 'Skip'}</button>
          {step > 0 && <button type="button" className="button button-soft" onClick={() => tour.start(name, step - 1)}>Back</button>}
          <button type="button" className="button" autoFocus onClick={() => (last ? tour.stop() : tour.start(name, step + 1))}>{last ? 'Done' : 'Next'}</button>
        </div>
      </div>
    </Dialog>
  );
}
