import Section from '../Section/Section';
import Reveal from '../Reveal/Reveal';
import { Icon } from '../Icons/Icons';
import { useInView, useCountUp } from '../../hooks/useReveal';

function Stat({ value, label }) {
  const [ref, seen] = useInView();
  const n = useCountUp(value, seen);
  return (
    <li ref={ref} className="card stat">
      <strong>{n}</strong>
      <span>{label}</span>
    </li>
  );
}

export default function About({ profile, highlights }) {
  return (
    <Section id="sobre" index="01" title="Sobre mim" subtitle="Quem eu sou e o que venho construindo.">
      <div className="about-grid">
        <Reveal className="about-text">
          {profile.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </Reveal>
        <ul className="stats">
          {profile.stats.map((s) => (
            <Stat key={s.label} {...s} />
          ))}
        </ul>
      </div>

      <h3 className="sub-heading">O que eu faço</h3>
      <div className="highlights">
        {highlights.map((h, i) => (
          <Reveal key={h.title} delay={i * 80} className="card highlight">
            <span className="highlight-icon">
              <Icon name={h.icon} size={22} />
            </span>
            <h4>{h.title}</h4>
            <p>{h.text}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
