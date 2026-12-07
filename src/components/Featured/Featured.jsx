import Section from '../Section/Section';
import Reveal from '../Reveal/Reveal';
import { Icon } from '../Icons/Icons';

function Flow({ steps }) {
  return (
    <ol className="flow" aria-label="Fluxo do sistema">
      {steps.map((s, i) => (
        <li key={s}>
          <span className="flow-box">{s}</span>
          {i < steps.length - 1 && <span className="flow-arrow" aria-hidden="true" />}
        </li>
      ))}
    </ol>
  );
}

export default function Featured({ projects }) {
  const list = projects.filter((p) => p.featured);
  return (
    <Section
      id="destaques"
      index="03"
      title="Projetos em destaque"
      subtitle="Os que melhor mostram o que sei fazer: problema, solução e tecnologias."
    >
      <div className="featured-list">
        {list.map((p, i) => (
          <Reveal key={p.id} className={`card featured ${i % 2 ? 'flip' : ''}`}>
            <div className="featured-main">
              <p className="kind">{p.kind}</p>
              <h3>{p.title}</h3>
              <p className="lead">{p.summary}</p>

              <dl className="case">
                <dt>Problema</dt>
                <dd>{p.problem}</dd>
                <dt>Solução</dt>
                <dd>{p.solution}</dd>
              </dl>

              {p.flow && <Flow steps={p.flow} />}

              <ul className="chips">
                {p.tags.map((t) => (
                  <li key={t} className="chip chip-sm">
                    {t}
                  </li>
                ))}
              </ul>
              <div className="project-links">
                {p.links.map((l) => (
                  <a key={l.url} href={l.url} target="_blank" rel="noreferrer">
                    <Icon name={l.type === 'demo' ? 'external' : 'github'} size={18} /> {l.label}
                  </a>
                ))}
              </div>
            </div>

            <aside className="featured-side">
              <h4>Destaques técnicos</h4>
              <ul>
                {p.highlights.map((h) => (
                  <li key={h}>
                    <Icon name="arrow" size={16} /> {h}
                  </li>
                ))}
              </ul>
            </aside>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
