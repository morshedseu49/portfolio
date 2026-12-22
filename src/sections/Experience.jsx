import { experiences } from '../data/experiences';

export default function Experience() {
  return (
    <section id="experience" className="section section-tint">
      <div className="wrap">
        <h2>Experience</h2>
        <ol className="roles">
          {experiences.map((exp) => (
            <li className="role" key={exp.role}>
              <p className="role-date">{exp.date}</p>
              <div className="role-body">
                <h3>{exp.role}</h3>
                <p className="meta">{exp.company}</p>
                <ul className="points">
                  {exp.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
