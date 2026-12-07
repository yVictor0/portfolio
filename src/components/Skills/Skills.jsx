import Section from '../Section/Section';
import Reveal from '../Reveal/Reveal';

export default function Skills({ groups }) {
  return (
    <Section id="skills" index="02" title="Skills" subtitle="Tecnologias que uso nos meus projetos.">
      <div className="skills-grid">
        {groups.map((g, i) => (
          <Reveal key={g.title} delay={i * 70} className="card skill-group">
            <h3>{g.title}</h3>
            <ul className="chips">
              {g.items.map((s) => (
                <li key={s} className="chip">
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
