import { heroDescription } from '../data/content';
import portrait from '../assets/images/morshed-cutout.webp';

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="plaid" aria-hidden="true" />
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="hero-status">Available for new opportunities</p>
          <h1><span className="h1-small">Md.</span> Golam Morshed</h1>
          <p className="hero-desc">{heroDescription}</p>
          <div className="actions">
            <a className="button button-light" href="/Golam_Morshed_Resume.pdf" target="_blank" rel="noopener noreferrer">View resume</a>
            <a className="button button-outline" href="#contact">Contact me</a>
          </div>
        </div>
        <div className="portrait">
          <img src={portrait} width="690" height="1180" alt="Portrait of Md. Golam Morshed" />
        </div>
      </div>
    </section>
  );
}
