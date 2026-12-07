import Section from '../Section/Section';
import Reveal from '../Reveal/Reveal';
import { Icon } from '../Icons/Icons';

export default function Career({ career }) {
  return (
    <Section id="carreira" index="06" title="Trajetória e formação" subtitle="Onde estudo, o que já cursei e como venho evoluindo.">
      <ol className="timeline">
        {career.map((c, i) => (
          <Reveal as="li" key={c.title} delay={i * 80} className="timeline-item">
            <span className="timeline-dot" aria-hidden="true" />
            <span className="timeline-badge">{c.badge}</span>
            <span className="timeline-period">{c.period}</span>
            <h3>{c.title}</h3>
            <p className="timeline-place">{c.place}</p>
            <p className="timeline-desc">{c.description}</p>
            {c.link && (
              <a className="timeline-link" href={c.link.url} target="_blank" rel="noreferrer">
                <Icon name="github" size={16} /> {c.link.label}
              </a>
            )}
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
