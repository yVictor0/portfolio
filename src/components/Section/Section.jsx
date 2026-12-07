import Reveal from '../Reveal/Reveal';

export default function Section({ id, index, title, subtitle, children }) {
  return (
    <section id={id} className="section">
      <Reveal>
        <h2 className="section-title">
          <span className="section-index">{index}</span>
          {title}
        </h2>
        {subtitle && <p className="section-sub">{subtitle}</p>}
      </Reveal>
      {children}
    </section>
  );
}
