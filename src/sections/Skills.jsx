import { skillCategories, specializations } from '../data/skills';

const rows = [...skillCategories, { title: 'Specializations', skills: specializations }];

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="wrap">
        <h2>Skills</h2>
        <dl className="skills">
          {rows.map((row) => (
            <div key={row.title}>
              <dt>{row.title}</dt>
              <dd>{row.skills.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
