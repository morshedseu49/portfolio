import { external, github, linkedin } from '../data/links';

export function About({ open }) {
  return (
    <div className="page centre">
      <span className="about-logo" aria-hidden="true">M</span>
      <h2 className="page-title">Morshed OS</h2>
      <p>Md. Golam Morshed<br />Full-Stack Software Engineer</p>
      <p className="muted">Built with React and Vite in Dhaka, Bangladesh.</p>
      <div className="button-row">
        <button type="button" className="button" onClick={() => open('contact')}>Email me</button>
        <a className="button button-soft" href={linkedin.href} {...external}>LinkedIn</a>
        <a className="button button-soft" href={github.href} {...external}>GitHub</a>
      </div>
    </div>
  );
}

export function Privacy() {
  return (
    <div className="page prose">
      <h2 className="page-title">Privacy</h2>
      <p>This site has no accounts, no adverts and no tracking code.</p>
      <h3>What stays in your browser</h3>
      <p>Your theme, wallpaper, dock settings, notes, calendar events, favourites and game scores are saved on this device only. Clearing this site's data in your browser removes them.</p>
      <h3>What leaves your browser</h3>
      <ul>
        <li>The weather card asks <a href="https://open-meteo.com/" target="_blank" rel="noreferrer">Open-Meteo</a> for the weather in Dhaka. It doesn't use or send your location, but Open-Meteo sees that request.</li>
        <li>Opening the Activity app asks GitHub for my public profile, so GitHub sees that request.</li>
        <li>Mail opens your own email app. Nothing is sent until you send it there.</li>
        <li>Questions typed in Messages are answered in your browser and sent nowhere.</li>
        <li>Like any website, the company that hosts this one can see ordinary connection details.</li>
      </ul>
    </div>
  );
}
