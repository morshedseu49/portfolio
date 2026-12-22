import { useEffect, useRef } from 'react';

let audio = null;
export function beep(volume, pitch = 440, length = 0.08) {
  if (!volume) return;
  audio ??= new AudioContext();
  const tone = audio.createOscillator();
  const level = audio.createGain();
  tone.type = 'square';
  tone.frequency.value = pitch;
  level.gain.setValueAtTime((volume / 100) ** 2 * 0.15, audio.currentTime);
  level.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + length);
  tone.connect(level).connect(audio.destination);
  tone.start();
  tone.stop(audio.currentTime + length);
}

// Calls step(seconds since last frame) on every frame while running.
export function useLoop(running, step) {
  const latest = useRef(step);
  useEffect(() => { latest.current = step; });
  useEffect(() => {
    if (!running) return undefined;
    let last = performance.now();
    let frame = 0;
    const tick = (now) => {
      latest.current(Math.min((now - last) / 1000, 0.05));
      last = now;
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [running]);
}

// The arrow keys held down right now.
export function useHeld(running) {
  const held = useRef(new Set());
  useEffect(() => {
    if (!running) return undefined;
    const keys = held.current;
    const down = (e) => { if (e.key.startsWith('Arrow')) { keys.add(e.key); e.preventDefault(); } };
    const up = (e) => keys.delete(e.key);
    window.addEventListener('keydown', down, true);
    window.addEventListener('keyup', up, true);
    return () => {
      keys.clear();
      window.removeEventListener('keydown', down, true);
      window.removeEventListener('keyup', up, true);
    };
  }, [running]);
  return held;
}

export const W = 480;
export const H = 320;
// Where a pointer is across the board, in game units.
export const across = (e) => {
  const box = e.currentTarget.getBoundingClientRect();
  return ((e.clientX - box.left) / box.width) * W;
};
