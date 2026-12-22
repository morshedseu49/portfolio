import { aboutDescription, education, certifications, publication } from '../data/content';

export default function About() {
  return (
    <section id="about" className="section section-tint">
      <div className="wrap">
        <h2>About</h2>
        <p className="lede">{aboutDescription}</p>
        <div className="about-grid">
          <div>
            <h3>Education</h3>
            <p className="entry">{education.degree}</p>
            <p className="meta">{education.university}, {education.period}</p>
          </div>
          <div>
            <h3>Publication</h3>
            <p className="entry">
              <a href={publication.link} target="_blank" rel="noopener noreferrer">{publication.title}</a>
            </p>
            <p className="meta">{publication.journal}, {publication.date}</p>
          </div>
          <div>
            <h3>Certifications</h3>
            {certifications.map((cert) => (
              <div className="cert" key={cert.title}>
                <p className="entry">{cert.title}</p>
                <p className="meta">{cert.org}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
