import { useState } from 'react';
import { useActiveSection } from '../../hooks/useReveal';

const links = [
  { id: 'sobre', label: 'Sobre' },
  { id: 'skills', label: 'Skills' },
  { id: 'destaques', label: 'Destaques' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'github', label: 'GitHub' },
  { id: 'carreira', label: 'Trajetória' },
  { id: 'contato', label: 'Contato' },
];

export default function Navbar({ name }) {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(['top', ...links.map((l) => l.id)]);

  return (
    <header className="navbar">
      <a href="#top" className="navbar-logo" onClick={() => setOpen(false)}>
        &lt;{name.split(' ')[0]} /&gt;
      </a>
      <button
        className="navbar-toggle"
        aria-label="Abrir menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span /><span /><span />
      </button>
      <nav aria-label="Principal" className={open ? 'open' : ''}>
        <ul>
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                className={active === l.id ? 'active' : ''}
                onClick={() => setOpen(false)}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
