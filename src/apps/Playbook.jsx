import { useState } from 'react';
import Slides from '../components/Slides';
import { chapters } from '../data/stories';

export default function Playbook({ active, open }) {
  const [index, setIndex] = useState(0);
  return (
    <div className="finder deck">
      <div className="finder-side" role="group" aria-label="Chapters">
        {chapters.map((chapter, i) => (
          <button type="button" key={chapter.name} aria-pressed={i === index} onClick={() => setIndex(i)}>{chapter.name}</button>
        ))}
      </div>
      <Slides slides={chapters} index={index} onIndex={setIndex} active={active} open={open} theme="playbook" />
    </div>
  );
}
