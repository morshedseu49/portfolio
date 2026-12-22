import { useEffect, useState } from 'react';
import ProjectArt from '../components/ProjectArt';
import Slides from '../components/Slides';
import { decks } from '../data/stories';

export default function CaseStudies({ target, active, open }) {
  const [deck, setDeck] = useState(0);
  const [index, setIndex] = useState(0);
  const choose = (number) => { setDeck(number); setIndex(0); };
  useEffect(() => { if (target) choose(Math.max(0, decks.findIndex((item) => item.id === target.value))); }, [target]);
  const next = (deck + 1) % decks.length;

  return (
    <div className="finder deck">
      <div className="finder-side" role="group" aria-label="Case studies">
        {decks.map((item, i) => (
          <button type="button" className="deck-pick" key={item.id} aria-pressed={i === deck} onClick={() => choose(i)}>
            <span className={`cover cover-${item.id}`}><ProjectArt id={item.id} /></span><strong>{item.title}</strong>
          </button>
        ))}
      </div>
      <Slides key={deck} slides={decks[deck].slides} index={index} onIndex={setIndex} active={active} open={open} theme={decks[deck].id}>
        <button type="button" className="slide-next" onClick={() => choose(next)}>Next case study ›</button>
      </Slides>
    </div>
  );
}
