import Section from '../Section/Section';
import Reveal from '../Reveal/Reveal';
import { Icon } from '../Icons/Icons';

export default function Contact({ profile, socials }) {
  const wpp = socials.find((s) => s.id === 'whatsapp');
  const others = socials.filter((s) => s.id !== 'whatsapp' && s.id !== 'email');

  return (
    <Section id="contato" index="07" title="Vamos conversar?">
      <Reveal className="card contact">
        <p>
          Tem uma vaga, um projeto ou só quer trocar uma ideia sobre tecnologia? Fico feliz em conversar.
        </p>
        <div className="contact-actions">
          {wpp && (
            <a className="btn btn-wpp" href={wpp.url} target="_blank" rel="noreferrer">
              <Icon name="whatsapp" size={18} /> Chamar no WhatsApp
            </a>
          )}
          {profile.email && (
            <a className="btn btn-primary" href={`mailto:${profile.email}`}>
              <Icon name="email" size={18} /> {profile.email}
            </a>
          )}
        </div>
        <ul className="contact-socials">
          {others.map((s) => (
            <li key={s.id}>
              <a href={s.url} target="_blank" rel="noreferrer">
                <Icon name={s.id} size={20} /> {s.label}
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
