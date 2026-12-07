import { useEffect, useState } from 'react';
import Section from '../Section/Section';
import Reveal from '../Reveal/Reveal';
import { Icon } from '../Icons/Icons';

const COLORS = {
  Java: '#e76f51',
  JavaScript: '#f4d35e',
  Python: '#4f8cff',
  'C++': '#c084fc',
  TypeScript: '#3b82f6',
  HTML: '#f97316',
  CSS: '#a855f7',
};

function timeAgo(iso) {
  const days = Math.floor((Date.now() - new Date(iso).getTime()) / 86400000);
  if (days < 1) return 'hoje';
  if (days < 30) return `há ${days} d`;
  if (days < 365) return `há ${Math.floor(days / 30)} m`;
  return `há ${Math.floor(days / 365)} a`;
}

export default function GithubLive({ user }) {
  const [repos, setRepos] = useState(null);

  useEffect(() => {
    let alive = true;
    fetch(`https://api.github.com/users/${user}/repos?per_page=100&sort=pushed`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((data) => alive && setRepos(data.filter((r) => !r.fork)))
      .catch(() => alive && setRepos([]));
    return () => {
      alive = false;
    };
  }, [user]);

  const langs = {};
  (repos || []).forEach((r) => r.language && (langs[r.language] = (langs[r.language] || 0) + 1));
  const total = Object.values(langs).reduce((a, b) => a + b, 0);
  const sorted = Object.entries(langs).sort((a, b) => b[1] - a[1]);

  return (
    <Section
      id="github"
      index="05"
      title="Atividade no GitHub"
      subtitle="Dados em tempo real do meu perfil público."
    >
      <div className="gh-grid">
        <Reveal className="card gh-card">
          <h3>Linguagens mais usadas</h3>
          {total > 0 ? (
            <>
              <div className="lang-bar" role="img" aria-label="Distribuição de linguagens">
                {sorted.map(([l, n]) => (
                  <span key={l} style={{ width: `${(n / total) * 100}%`, background: COLORS[l] || '#9333ea' }} />
                ))}
              </div>
              <ul className="lang-legend">
                {sorted.map(([l, n]) => (
                  <li key={l}>
                    <i style={{ background: COLORS[l] || '#9333ea' }} /> {l}{' '}
                    <small>{Math.round((n / total) * 100)}%</small>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p className="muted">{repos === null ? 'Carregando…' : 'Veja os dados direto no meu GitHub.'}</p>
          )}
        </Reveal>

        <Reveal className="card gh-card" delay={80}>
          <h3>Contribuições</h3>
          <img
            className="gh-chart"
            src={`https://ghchart.rshah.org/9333ea/${user}`}
            alt={`Gráfico de contribuições de ${user}`}
            loading="lazy"
            onError={(e) => (e.currentTarget.style.display = 'none')}
          />
        </Reveal>
      </div>

      {repos && repos.length > 0 && (
        <>
          <h3 className="sub-heading">Atualizados recentemente</h3>
          <ul className="repo-list">
            {repos.slice(0, 6).map((r, i) => (
              <Reveal as="li" key={r.id} delay={i * 50}>
                <a className="card repo" href={r.html_url} target="_blank" rel="noreferrer">
                  <strong>{r.name}</strong>
                  <span className="muted">{r.description || 'Sem descrição'}</span>
                  <span className="repo-meta">
                    {r.language && (
                      <>
                        <i style={{ background: COLORS[r.language] || '#9333ea' }} /> {r.language}
                      </>
                    )}
                    <span>
                      <Icon name="star" size={13} /> {r.stargazers_count}
                    </span>
                    <span>{timeAgo(r.pushed_at)}</span>
                  </span>
                </a>
              </Reveal>
            ))}
          </ul>
        </>
      )}

      <p className="gh-more">
        <a className="btn btn-ghost" href={`https://github.com/${user}`} target="_blank" rel="noreferrer">
          <Icon name="github" size={18} /> Ver perfil completo
        </a>
      </p>
    </Section>
  );
}
