import { useState } from 'react';
import Snake from '../games/Snake';
import Breaker from '../games/Breaker';
import Dodger from '../games/Dodger';
import BugHunt from '../games/BugHunt';
import { beep } from '../games/shared';
import { useKeys } from '../hooks/useKeys';
import { useSaved } from '../hooks/useSaved';

const games = {
  bugs: { name: 'Bug Hunt', emoji: '🐞', color: '#b3273f', View: BugHunt, text: 'Tap the bugs before they hide. Leave the ✨ features alone: a wrong tap costs three seconds.' },
  breaker: { name: 'Brick Breaker', emoji: '🧱', color: '#2b46b8', View: Breaker, text: 'Clear the wall with one ball and three lives. Use the arrow keys, your mouse or your finger.' },
  dodger: { name: 'Deploy Dodger', emoji: '🚀', color: '#6a2fa8', View: Dodger, text: 'Get your release past timeouts and merge conflicts. Use the arrow keys, your mouse or your finger.' },
  snake: { name: 'Snake', emoji: '🐍', color: '#0b6b3f', View: Snake, text: 'Eat, grow and stay off the walls. Use the arrow keys or the buttons below the board.' },
};
const ids = Object.keys(games);
const none = {};

export default function Arcade({ target, active, system }) {
  const [id, setId] = useState(() => (games[target?.value] ? target.value : null));
  const [round, setRound] = useState(0);
  const [state, setState] = useState('ready');
  const [score, setScore] = useState(0);
  const [muted, setMuted] = useState(false);
  const [best, setBest] = useSaved('scores', none);

  const choose = (next) => { setId(next); setState('ready'); setScore(0); setRound(round + 1); };
  const start = () => { setScore(0); setRound(round + 1); setState('playing'); };
  const scored = (points) => {
    setScore(points);
    setBest((old) => (points > (old[id] || 0) ? { ...old, [id]: points } : old));
  };
  useKeys(active && Boolean(id), {
    m: () => setMuted(!muted),
    Enter: (e) => { if (state === 'playing' || e.target.closest('button')) return false; start(); return true; },
  });

  if (!id) {
    const today = ids[Math.floor(Date.now() / 864e5) % ids.length];
    const pick = games[today];
    return (
      <div className="page">
        <h2 className="page-title">Arcade</h2>
        <p className="muted">Four quick games. Best scores stay in this browser.</p>
        <button type="button" className="store-hero" style={{ background: pick.color }} onClick={() => choose(today)}>
          <span><small>Today's pick</small><strong>{pick.name}</strong><span>{pick.text}</span></span><span className="game-face" aria-hidden="true">{pick.emoji}</span>
        </button>
        <ul className="store-list">
          {ids.map((key) => (
            <li key={key}>
              <span className="game-face" style={{ background: games[key].color }} aria-hidden="true">{games[key].emoji}</span>
              <p><strong>{games[key].name}</strong><span>{best[key] ? `Best score: ${best[key]}` : 'Not played yet'}</span></p>
              <button type="button" className="pill" aria-label={`Play ${games[key].name}`} onClick={() => choose(key)}>Play</button>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  const { name, View, text } = games[id];
  return (
    <div className="page game">
      <div className="toolbar">
        <button type="button" className="pill" onClick={() => setId(null)}>‹ Games</button>
        <h2>{name}</h2>
        <span className="muted">Score {score}, best {best[id] || 0}</span>
        <button type="button" className="pill" aria-pressed={muted} onClick={() => setMuted(!muted)}>{muted ? 'Sound off' : 'Sound on'}</button>
      </div>
      <div className="board">
        <View key={round} running={state === 'playing' && active} onScore={scored} onEnd={() => setState('over')} sound={(pitch, length) => beep(muted ? 0 : system.volume, pitch, length)} />
        {(state !== 'playing' || !active) && (
          <div className="board-over">
            <h3>{state === 'over' ? `You scored ${score}` : state === 'playing' ? 'Paused' : name}</h3>
            <p>{state === 'playing' ? 'Click the window to carry on.' : text}</p>
            {state !== 'playing' && <button type="button" className="button" onClick={start}>{state === 'over' ? 'Play again' : 'Start'}</button>}
          </div>
        )}
      </div>
    </div>
  );
}
