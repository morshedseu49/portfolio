import { useEffect, useState } from 'react';

const covers = ['linear-gradient(145deg, #4cc3ff, #1b3fae)', 'linear-gradient(145deg, #ff9362, #8b45f5)', 'linear-gradient(145deg, #5ef0a8, #0b5a63)'];

export default function Music({ system }) {
  const { music, volume, set } = system;
  const [recent, setRecent] = useState([]);
  useEffect(() => {
    if (music.playing) setRecent((old) => [music.index, ...old.filter((i) => i !== music.index)]);
  }, [music.playing, music.index]);

  const row = (i) => (
    <li key={i}>
      <button type="button" aria-pressed={music.playing && i === music.index} onClick={() => (music.playing && i === music.index ? music.toggle() : music.play(i))}>
        <span className="album" style={{ background: covers[i] }} /><strong>{music.tracks[i]}</strong><span>{music.playing && i === music.index ? 'Pause' : 'Play'}</span>
      </button>
    </li>
  );

  return (
    <div className="page music-app">
      <div className="now">
        <span className={`album album-big${music.playing ? ' on' : ''}`} style={{ background: covers[music.index] }}><i /><i /><i /><i /></span>
        <div>
          <p className="muted">{music.playing ? 'Now playing' : 'Ready to play'}</p>
          <h2 className="page-title">{music.tracks[music.index]}</h2>
          <div className="button-row">
            <button type="button" className="button button-soft" onClick={music.previous}>Previous</button>
            <button type="button" className="button" onClick={music.toggle}>{music.playing ? 'Pause' : 'Play'}</button>
            <button type="button" className="button button-soft" onClick={music.next}>Next</button>
          </div>
          <label className="volume">Volume<input type="range" min="0" max="100" value={volume} onChange={(e) => set('volume', Number(e.target.value))} /></label>
        </div>
      </div>
      <h3>All tunes</h3>
      <ul className="tracks">{music.tracks.map((_, i) => row(i))}</ul>
      {recent.length > 0 && <><h3>Recently played</h3><ul className="tracks">{recent.map(row)}</ul></>}
      <p className="muted">Your browser plays these live from a few lines of code. There are no audio files.</p>
    </div>
  );
}
