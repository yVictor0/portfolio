import { useState } from 'react';
import Section from '../Section/Section';
import Reveal from '../Reveal/Reveal';
import { Icon } from '../Icons/Icons';

export default function Projects({ projects, filters }) {
  const [filter, setFilter] = useState('all');
  const list = projects.filter((p) => filter === 'all' || p.categories.includes(filter));

  return (
    <Section id="projetos" index="04" title="Todos os projetos" subtitle="Filtre por área.">
      <div className="filters" role="tablist" aria-label="Filtrar projetos">
        {filters.map((f) => (
          <button
            key={f.id}
            role="tab"
            aria-selected={filter === f.id}
            className={`filter ${filter === f.id ? 'on' : ''}`}
            onClick={() => setFilter(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="projects-grid">
        {list.map((p) => (
          <Reveal key={p.id} className="card project">
            <p className="kind">{p.kind}</p>
            <h3>{p.title}</h3>
            <p className="project-text">{p.summary}</p>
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
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
