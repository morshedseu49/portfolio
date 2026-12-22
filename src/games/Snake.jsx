import { useEffect, useRef } from 'react';
import { H, W, useLoop } from './shared';

const CELL = 20;
const COLS = W / CELL;
const ROWS = H / CELL;
const turns = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] };

export default function Snake({ running, onScore, onEnd, sound }) {
  const canvas = useRef(null);
  const game = useRef(null);
  game.current ??= { body: [[8, 8], [7, 8], [6, 8]], way: [1, 0], next: [], food: [15, 8], wait: 0, score: 0, over: false };

  const turn = (key) => {
    const { way, next } = game.current;
    const [x, y] = next.at(-1) || way;
    const to = turns[key];
    if (to[0] !== -x || to[1] !== -y) next.push(to);
  };
  useEffect(() => {
    if (!running) return undefined;
    const press = (e) => { if (turns[e.key]) { e.preventDefault(); turn(e.key); } };
    window.addEventListener('keydown', press, true);
    return () => window.removeEventListener('keydown', press, true);
  }, [running]);

  const draw = () => {
    const c = canvas.current.getContext('2d');
    const { body, food } = game.current;
    c.fillStyle = '#10141a';
    c.fillRect(0, 0, W, H);
    c.fillStyle = '#ff6b81';
    c.fillRect(food[0] * CELL + 3, food[1] * CELL + 3, CELL - 6, CELL - 6);
    body.forEach(([x, y], i) => {
      c.fillStyle = i ? '#36b866' : '#8dffb2';
      c.fillRect(x * CELL + 1, y * CELL + 1, CELL - 2, CELL - 2);
    });
  };
  useEffect(draw, []);

  useLoop(running, (time) => {
    const g = game.current;
    if (g.over) return;
    g.wait += time;
    const pace = Math.max(0.065, 0.14 - g.score * 0.003);
    if (g.wait < pace) return;
    g.wait = 0;
    g.way = g.next.shift() || g.way;
    const head = [g.body[0][0] + g.way[0], g.body[0][1] + g.way[1]];
    const eats = head[0] === g.food[0] && head[1] === g.food[1];
    const hit = ([x, y]) => x === head[0] && y === head[1];
    if (head[0] < 0 || head[1] < 0 || head[0] >= COLS || head[1] >= ROWS || g.body.slice(0, eats ? undefined : -1).some(hit)) {
      g.over = true;
      sound(140, 0.3);
      onEnd();
      return;
    }
    g.body.unshift(head);
    if (eats) {
      g.score += 1;
      onScore(g.score);
      sound(660);
      do g.food = [Math.floor(Math.random() * COLS), Math.floor(Math.random() * ROWS)];
      while (g.body.some(([x, y]) => x === g.food[0] && y === g.food[1]));
    } else g.body.pop();
    draw();
  });

  return (
    <>
      <canvas ref={canvas} width={W} height={H} aria-label="Snake board" />
      <div className="pad">
        {[['ArrowLeft', '←', 'Left'], ['ArrowUp', '↑', 'Up'], ['ArrowDown', '↓', 'Down'], ['ArrowRight', '→', 'Right']].map(([key, sign, label]) => (
          <button type="button" key={key} aria-label={label} onPointerDown={() => turn(key)}>{sign}</button>
        ))}
      </div>
    </>
  );
}
