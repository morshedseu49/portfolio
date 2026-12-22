import { useEffect, useRef, useState } from 'react';

// Three short loops played by the browser's own synthesiser, so there are no audio files to load.
// Notes are semitones from A3; null is a rest.
const tracks = [
  { name: 'Slow River', beat: 0.34, wave: 'triangle', notes: [0, 7, 12, 16, 12, 7, null, 7, -4, 3, 8, 12, 8, 3, null, 3, -7, 0, 5, 9, 5, 0, null, 5, -2, 5, 10, 14, 10, 5, 2, null] },
  { name: 'Monsoon Evening', beat: 0.26, wave: 'sine', notes: [12, null, 15, 19, null, 15, 22, 19, 10, null, 14, 17, null, 14, 22, 17, 8, null, 12, 15, null, 12, 20, 15, 7, null, 10, 14, null, 10, 19, 14] },
  { name: 'Late Deploy', beat: 0.21, wave: 'triangle', notes: [-12, 0, 3, 7, -12, 0, 3, 10, -9, 3, 7, 10, -9, 3, 7, 12, -5, 2, 7, 10, -5, 2, 7, 14, -7, 0, 5, 8, -7, 0, 5, 12] },
];

const AHEAD = 1.5; // seconds scheduled in advance, enough for a background tab's slower timers

export function useMusic(volume) {
  const [playing, setPlaying] = useState(false);
  const [index, setIndex] = useState(0);
  const audio = useRef(null);
  const track = tracks[index];

  useEffect(() => {
    if (audio.current) audio.current.master.gain.value = (volume / 100) ** 2;
  }, [volume]);

  useEffect(() => {
    if (!playing) return undefined;
    const { context, master } = audio.current;
    const output = context.createGain();
    output.connect(master);
    let step = 0;
    let next = context.currentTime + 0.05;

    const schedule = () => {
      while (next < context.currentTime + AHEAD) {
        const note = track.notes[step % track.notes.length];
        if (note !== null) {
          const tone = context.createOscillator();
          const level = context.createGain();
          tone.type = track.wave;
          tone.frequency.value = 220 * 2 ** (note / 12);
          level.gain.setValueAtTime(0, next);
          level.gain.linearRampToValueAtTime(0.25, next + 0.02);
          level.gain.exponentialRampToValueAtTime(0.001, next + 1.2);
          tone.connect(level).connect(output);
          tone.start(next);
          tone.stop(next + 1.25);
        }
        next += track.beat;
        step += 1;
      }
    };
    schedule();
    const timer = setInterval(schedule, 250);
    return () => {
      clearInterval(timer);
      output.disconnect();
    };
  }, [playing, track]);

  useEffect(() => () => { audio.current?.context.close(); }, []);

  const start = () => {
    if (!audio.current || audio.current.context.state === 'closed') {
      const context = new AudioContext();
      const master = context.createGain();
      master.gain.value = (volume / 100) ** 2;
      master.connect(context.destination);
      audio.current = { context, master };
    }
    audio.current.context.resume();
    setPlaying(true);
  };
  const play = (choice) => { setIndex((choice + tracks.length) % tracks.length); start(); };

  return {
    playing,
    index,
    tracks: tracks.map((item) => item.name),
    play,
    title: playing ? track.name : 'Not Playing',
    toggle: () => (playing ? setPlaying(false) : start()),
    next: () => play(index + 1),
    previous: () => play(index - 1),
  };
}
