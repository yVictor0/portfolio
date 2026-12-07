import Section from '../Section/Section';
import Reveal from '../Reveal/Reveal';

export default function Career({ career }) {
  return (
    <Section id="carreira" index="06" title="Trajetória" subtitle="Como venho evoluindo, na prática.">
      <ol className="timeline">
        {career.map((c, i) => (
          <Reveal as="li" key={c.title} delay={i * 80} className="timeline-item">
            <span className="timeline-dot" aria-hidden="true" />
            <span className="timeline-period">{c.period}</span>
            <h3>{c.title}</h3>
            <p className="timeline-place">{c.place}</p>
            <p className="timeline-desc">{c.description}</p>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
