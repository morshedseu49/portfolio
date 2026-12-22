import { useEffect, useState } from 'react';
import ProjectArt from './ProjectArt';
import { useKeys } from '../hooks/useKeys';
import { external } from '../data/links';

export default function Slides({ slides, index, onIndex, active, open, theme, children }) {
  const [playing, setPlaying] = useState(false);
  const last = index === slides.length - 1;
  const slide = slides[index];
  const step = (by) => { if (slides[index + by]) onIndex(index + by); };

  useEffect(() => {
    if (!playing) return undefined;
    if (last) { setPlaying(false); return undefined; }
    const timer = setTimeout(() => onIndex(index + 1), 5000);
    return () => clearTimeout(timer);
  }, [playing, index, last, onIndex]);

  useKeys(active, { ArrowRight: () => step(1), ArrowLeft: () => step(-1) });

  return (
    <div className="slides">
      <div className={`slide slide-${theme}`} key={index} aria-live={playing ? 'off' : 'polite'}>
        {slide.kicker && <p className="slide-kicker">{slide.kicker}</p>}
        {slide.title && <h2>{slide.title}</h2>}
        {slide.text && <p className={slide.title ? 'slide-text' : 'slide-point'}>{slide.text}</p>}
        {slide.art && <div className="slide-art"><ProjectArt id={slide.art} /></div>}
        {slide.link && <a className="slide-button" href={slide.link} {...external}>Visit the website</a>}
        {slide.go && <button type="button" className="slide-button" onClick={() => open(slide.go[1], slide.go[2])}>{slide.go[0]}</button>}
      </div>
      <div className="slide-bar">
        <button type="button" className="button button-soft" aria-label="Previous slide" disabled={index === 0} onClick={() => step(-1)}>‹</button>
        <button type="button" className="button" onClick={() => { if (last) onIndex(0); setPlaying(!playing); }}>{playing ? 'Pause' : 'Play'}</button>
        <button type="button" className="button button-soft" aria-label="Next slide" disabled={last} onClick={() => step(1)}>›</button>
        <span className="muted">{index + 1} of {slides.length}</span>
        {children}
      </div>
    </div>
  );
}
