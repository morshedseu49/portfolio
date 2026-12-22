import { useEffect, useRef } from 'react';
import { H, W, across, useHeld, useLoop } from './shared';

const words = ['BUG', 'TIMEOUT', 'MERGE CONFLICT', 'ERROR 500', 'DOWNTIME', 'NULL', 'DEADLOCK'];

export default function Dodger({ running, onScore, onEnd, sound }) {
  const canvas = useRef(null);
  const held = useHeld(running);
  const game = useRef(null);
  game.current ??= { x: W / 2, blocks: [], wait: 0.6, time: 0, score: 0, over: false };

  const draw = () => {
    const c = canvas.current.getContext('2d');
    const g = game.current;
    c.fillStyle = '#231136';
    c.fillRect(0, 0, W, H);
    c.font = '700 13px sans-serif';
    c.textAlign = 'center';
    g.blocks.forEach((b) => {
      c.fillStyle = '#ff6b81';
      c.beginPath(); c.roundRect(b.x - b.w / 2, b.y - 13, b.w, 26, 8); c.fill();
      c.fillStyle = '#2b0611';
      c.fillText(b.word, b.x, b.y + 5);
    });
    c.fillStyle = '#7dffb0';
    c.beginPath(); c.moveTo(g.x, H - 44); c.lineTo(g.x + 13, H - 14); c.lineTo(g.x, H - 21); c.lineTo(g.x - 13, H - 14); c.fill();
  };
  useEffect(draw, []);

  useLoop(running, (time) => {
    const g = game.current;
    if (g.over) return;
    const push = (held.current.has('ArrowRight') ? 1 : 0) - (held.current.has('ArrowLeft') ? 1 : 0);
    g.x = Math.min(Math.max(g.x + push * 330 * time, 14), W - 14);
    g.time += time;
    g.wait -= time;
    if (g.wait <= 0) {
      const word = words[Math.floor(Math.random() * words.length)];
      const w = word.length * 9 + 22;
      g.blocks.push({ word, w, x: w / 2 + Math.random() * (W - w), y: -16 });
      g.wait = Math.max(0.28, 0.85 - g.time * 0.012);
    }
    const speed = 130 + g.time * 5;
    g.blocks.forEach((b) => { b.y += speed * time; });
    if (g.blocks.some((b) => Math.abs(b.x - g.x) < b.w / 2 + 8 && b.y > H - 54 && b.y < H - 6)) {
      g.over = true;
      sound(130, 0.35);
      onEnd();
    }
    const before = g.blocks.length;
    g.blocks = g.blocks.filter((b) => b.y < H + 20);
    if (g.blocks.length < before) { g.score += before - g.blocks.length; onScore(g.score); }
    draw();
  });

  return <canvas ref={canvas} width={W} height={H} aria-label="Deploy dodger board" onPointerMove={(e) => { game.current.x = Math.min(Math.max(across(e), 14), W - 14); }} />;
}
