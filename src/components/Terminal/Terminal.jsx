import { useEffect, useState } from 'react';
import { ART } from '../../data/ascii';
import { useInView } from '../../hooks/useReveal';

const COMMAND = 'neofetch';

export default function Terminal({ profile }) {
  const [ref, seen] = useInView({ threshold: 0.3 });
  const [typed, setTyped] = useState('');
  const done = typed === COMMAND;

  useEffect(() => {
    if (!seen) return;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setTyped(COMMAND);
      return;
    }
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setTyped(COMMAND.slice(0, i));
      if (i >= COMMAND.length) clearInterval(id);
    }, 110);
    return () => clearInterval(id);
  }, [seen]);

  const user = profile.githubUser.toLowerCase();
  const info = [
    ['Nome', profile.name],
    ['Cargo', profile.roles[0]],
    ['Local', profile.location.replace(' · ', ', ')],
    ['Back-end', 'Java · Node.js · Python'],
    ['Front-end', 'React · Vite'],
    ['IoT', 'ESP32 · C++'],
    ['GitHub', `github.com/${profile.githubUser}`],
    ['Status', profile.status],
  ];

  return (
    <section className="terminal-wrap" ref={ref} aria-label="Terminal com informações sobre mim">
      <div className="terminal">
        <div className="terminal-bar">
          <span className="tb r" /><span className="tb y" /><span className="tb g" />
          <span className="terminal-title">{user}@portfolio: ~</span>
        </div>

        <div className="terminal-body">
          <p className="prompt">
            <span className="p-user">{user}@portfolio</span>
            <span className="p-sep">:</span>
            <span className="p-dir">~</span>
            <span className="p-sep">$</span> {typed}
            {!done && <span className="cursor">▋</span>}
          </p>

          {done && (
            <div className="fetch">
              <pre className="ascii" aria-hidden="true">{ART}</pre>
              <div className="fetch-info">
                <p className="fetch-head">
                  <span className="p-user">{user}</span>@<span className="p-user">portfolio</span>
                </p>
                <p className="fetch-line">{'─'.repeat(user.length + 10)}</p>
                {info.map(([k, v]) => (
                  <p key={k} className="fetch-row">
                    <span className="k">{k}</span>
                    <span className="v">{v}</span>
                  </p>
                ))}
                <p className="palette" aria-hidden="true">
                  {['#4c1d95', '#6d28d9', '#9333ea', '#a855f7', '#c084fc', '#e9d5ff', '#34d399', '#f4d35e'].map((c) => (
                    <i key={c} style={{ background: c }} />
                  ))}
                </p>
              </div>
            </div>
          )}

          {done && (
            <p className="prompt">
              <span className="p-user">{user}@portfolio</span>
              <span className="p-sep">:</span>
              <span className="p-dir">~</span>
              <span className="p-sep">$</span> <span className="cursor">▋</span>
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
