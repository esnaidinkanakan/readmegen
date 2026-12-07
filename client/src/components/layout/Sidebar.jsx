import { Check } from 'lucide-react';
import { useReadme } from '../../context/ReadmeContext.jsx';
import { getReadmeScore } from '../../lib/score.js';
import { EDITOR_TABS } from './tabs.js';

export default function Sidebar({ active, onChange }) {
  const { data } = useReadme();
  const score = getReadmeScore(data);

  return (
    <aside className="sidebar">
      <nav className="tabs" aria-label="Editor sections">
        {EDITOR_TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            className={`tab ${active === id ? 'is-active' : ''}`}
            aria-current={active === id ? 'page' : undefined}
            onClick={() => onChange(id)}
          >
            <Icon size={16} strokeWidth={1.8} />
            <span>{label}</span>
          </button>
        ))}
      </nav>

      <div className="score">
        <div className="score__head">
          <span>README quality</span>
          <strong>{score.percent}%</strong>
        </div>
        <div className="score__bar" role="progressbar" aria-valuenow={score.percent} aria-valuemin={0} aria-valuemax={100}>
          <span style={{ width: `${score.percent}%` }} />
        </div>
        <ul className="score__list">
          {score.checks.map((c) => (
            <li key={c.label} className={c.ok ? 'is-done' : ''}>
              <button type="button" onClick={() => onChange(c.tab)}>
                <span className="score__mark">{c.ok && <Check size={10} strokeWidth={3} />}</span>
                {c.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
