import { heroDescription } from '../data/content';
import profileImage from '../assets/images/morshed.webp';

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <h1>Md. Golam Morshed</h1>
          <p className="hero-desc">{heroDescription}</p>
          <div className="actions">
            <a className="button" href="/Golam_Morshed_Resume.pdf" target="_blank" rel="noopener noreferrer">View resume</a>
            <a className="button button-quiet" href="#contact">Contact me</a>
          </div>
          <p className="hero-status">Based in Dhaka, Bangladesh. Available for new opportunities.</p>
        </div>
        <img className="portrait" src={profileImage} width="960" height="1200" alt="Portrait of Md. Golam Morshed" />
      </div>
    </section>
  );
}
