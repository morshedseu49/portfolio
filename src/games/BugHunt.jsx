import { useRef, useState } from 'react';
import { useLoop } from './shared';

// Tap the bugs, leave the features alone. A wrong tap costs three seconds.
export default function BugHunt({ running, onScore, onEnd, sound }) {
  const [view, setView] = useState({ holes: Array(12).fill(null), left: 30 });
  const game = useRef(null);
  game.current ??= { holes: Array(12).fill(null), left: 30, wait: 0, score: 0, over: false };
  const show = () => setView({ holes: game.current.holes.map((hole) => hole && { ...hole }), left: Math.ceil(game.current.left) });

  useLoop(running, (time) => {
    const g = game.current;
    if (g.over) return;
    const before = Math.ceil(g.left);
    g.left -= time;
    g.wait -= time;
    let changed = Math.ceil(g.left) !== before;
    g.holes.forEach((hole, i) => {
      if (!hole) return;
      hole.time -= time;
      if (hole.time <= 0) { g.holes[i] = null; changed = true; }
    });
    if (g.wait <= 0) {
      const free = g.holes.map((hole, i) => (hole ? -1 : i)).filter((i) => i >= 0);
      const spot = free[Math.floor(Math.random() * free.length)];
      if (spot !== undefined) g.holes[spot] = { bug: Math.random() < 0.72, time: 0.8 + g.left * 0.025 };
      g.wait = 0.28 + g.left * 0.013;
      changed = true;
    }
    if (g.left <= 0) { g.over = true; sound(180, 0.3); onEnd(); }
    if (changed) show();
  });

  const tap = (i) => {
    const g = game.current;
    const hole = g.holes[i];
    if (!running || g.over || !hole) return;
    g.holes[i] = null;
    if (hole.bug) { g.score += 1; onScore(g.score); sound(620); } else { g.left -= 3; sound(160, 0.2); }
    show();
  };

  return (
    <div className="hunt">
      <p>{Math.max(0, view.left)} seconds left</p>
      <div>
        {view.holes.map((hole, i) => (
          <button type="button" key={i} aria-label={hole ? (hole.bug ? 'Bug' : 'Feature') : 'Empty'} onPointerDown={() => tap(i)} onClick={(e) => { if (e.detail === 0) tap(i); }}>
            {hole && <span>{hole.bug ? '🐞' : '✨'}</span>}
          </button>
        ))}
      </div>
    </div>
  );
}
