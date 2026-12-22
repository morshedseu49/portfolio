import { useEffect, useRef } from 'react';
import { H, W, across, useHeld, useLoop } from './shared';

const colors = ['#ff6b6b', '#ffb545', '#4be07f', '#4cc3ff'];
const wall = () => Array.from({ length: 32 }, (_, i) => ({ x: 12 + (i % 8) * 58, y: 26 + Math.floor(i / 8) * 26, color: colors[Math.floor(i / 8)] }));
const serve = (speed) => ({ x: W / 2, y: H - 60, dx: speed * 0.55, dy: -speed });

export default function Breaker({ running, onScore, onEnd, sound }) {
  const canvas = useRef(null);
  const held = useHeld(running);
  const game = useRef(null);
  game.current ??= { bricks: wall(), ball: serve(210), speed: 210, paddle: W / 2, lives: 3, score: 0, over: false };

  const draw = () => {
    const c = canvas.current.getContext('2d');
    const g = game.current;
    c.fillStyle = '#141c4a';
    c.fillRect(0, 0, W, H);
    g.bricks.forEach((brick) => { c.fillStyle = brick.color; c.beginPath(); c.roundRect(brick.x, brick.y, 50, 18, 6); c.fill(); });
    c.fillStyle = '#fff';
    c.beginPath(); c.roundRect(g.paddle - 38, H - 22, 76, 10, 5); c.fill();
    c.beginPath(); c.arc(g.ball.x, g.ball.y, 7, 0, 7); c.fill();
    c.font = '13px sans-serif';
    c.fillText(`Lives: ${g.lives}`, 12, 17);
  };
  useEffect(draw, []);

  useLoop(running, (time) => {
    const g = game.current;
    if (g.over) return;
    const { ball } = g;
    const push = (held.current.has('ArrowRight') ? 1 : 0) - (held.current.has('ArrowLeft') ? 1 : 0);
    g.paddle = Math.min(Math.max(g.paddle + push * 420 * time, 38), W - 38);
    ball.x += ball.dx * time;
    ball.y += ball.dy * time;
    if (ball.x < 7) ball.dx = Math.abs(ball.dx);
    if (ball.x > W - 7) ball.dx = -Math.abs(ball.dx);
    if (ball.y < 7) ball.dy = Math.abs(ball.dy);
    if (ball.dy > 0 && ball.y > H - 29 && ball.y < H - 10 && Math.abs(ball.x - g.paddle) < 45) {
      ball.dy = -g.speed;
      ball.dx = ((ball.x - g.paddle) / 45) * g.speed;
      sound(330);
    }
    const hit = g.bricks.findIndex((b) => ball.x > b.x - 7 && ball.x < b.x + 57 && ball.y > b.y - 7 && ball.y < b.y + 25);
    if (hit >= 0) {
      const [brick] = g.bricks.splice(hit, 1);
      if (ball.x < brick.x || ball.x > brick.x + 50) ball.dx *= -1;
      else ball.dy *= -1;
      g.score += 1;
      onScore(g.score);
      sound(560);
      if (!g.bricks.length) { g.bricks = wall(); g.speed += 40; g.ball = serve(g.speed); }
    }
    if (ball.y > H + 10) {
      g.lives -= 1;
      sound(150, 0.25);
      if (!g.lives) { g.over = true; onEnd(); } else g.ball = serve(g.speed);
    }
    draw();
  });

  return <canvas ref={canvas} width={W} height={H} aria-label="Brick breaker board" onPointerMove={(e) => { game.current.paddle = Math.min(Math.max(across(e), 38), W - 38); }} />;
}
