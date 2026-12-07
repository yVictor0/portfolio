import { Icon } from '../Icons/Icons';
import { useTyping } from '../../hooks/useReveal';

export default function Hero({ profile, socials }) {
  const typed = useTyping(profile.roles);

  return (
    <section id="top" className="hero">
      <p className="badge">
        <span className="dot" /> {profile.status}
      </p>
      <p className="hero-hello">// olá, mundo. eu sou</p>
      <h1 className="hero-name">{profile.name}</h1>
      <p className="hero-role">
        {typed}
        <span className="cursor" aria-hidden="true">|</span>
      </p>
      <p className="hero-tagline">{profile.tagline}</p>
      <p className="hero-loc">
        <Icon name="pin" size={16} /> {profile.location}
      </p>

      <div className="hero-actions">
        <a className="btn btn-primary" href="#destaques">
          Ver projetos
        </a>
        <a className="btn btn-ghost" href="#contato">
          Fale comigo
        </a>
      </div>

      <ul className="hero-socials">
        {socials.map((s) => (
          <li key={s.id}>
            <a href={s.url} target="_blank" rel="noreferrer" aria-label={s.label} title={s.label}>
              <Icon name={s.id} size={22} />
            </a>
          </li>
        ))}
      </ul>

      <a href="#sobre" className="scroll-hint" aria-label="Rolar para baixo">
        <span />
      </a>
    </section>
  );
}
