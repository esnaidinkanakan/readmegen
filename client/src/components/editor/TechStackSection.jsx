import { useMemo, useState } from 'react';
import { Check, Plus, Search, X } from 'lucide-react';
import { useReadme } from '../../context/ReadmeContext.jsx';
import { TECH_CATALOG, TECH_CATEGORIES, findTech } from '../../data/techCatalog.js';
import { Field, Select } from '../ui/Field.jsx';
import { Group, PanelHeader } from '../ui/Panel.jsx';

const STYLE_OPTIONS = [
  { value: 'badges', label: 'Badges' },
  { value: 'list', label: 'Grouped list' },
  { value: 'table', label: 'Table' },
];

export default function TechStackSection() {
  const { data, set } = useReadme();
  const [query, setQuery] = useState('');
  const [custom, setCustom] = useState('');
  const selected = data.techStack;
  const selectedLower = useMemo(() => new Set(selected.map((s) => s.toLowerCase())), [selected]);

  const toggle = (name) =>
    set('techStack', selectedLower.has(name.toLowerCase()) ? selected.filter((s) => s.toLowerCase() !== name.toLowerCase()) : [...selected, name]);

  const addCustom = (e) => {
    e.preventDefault();
    const name = custom.trim();
    if (name && !selectedLower.has(name.toLowerCase())) set('techStack', [...selected, name]);
    setCustom('');
  };

  const groups = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TECH_CATEGORIES.map((category) => ({
      category,
      items: TECH_CATALOG.filter((t) => t.category === category && (!q || t.name.toLowerCase().includes(q))),
    })).filter((g) => g.items.length);
  }, [query]);

  return (
    <>
      <PanelHeader title="Tech stack" description="Pick the tools you used. Order is kept in the README." />

      <Group
        title={`Selected (${selected.length})`}
        aside={
          selected.length > 0 && (
            <button type="button" className="link-btn" onClick={() => set('techStack', [])}>
              Clear all
            </button>
          )
        }
      >
        {selected.length ? (
          <div className="chips">
            {selected.map((name) => (
              <span key={name} className="chip chip--selected">
                <span className="chip__dot" style={{ background: `#${findTech(name).color}` }} />
                {name}
                <button type="button" onClick={() => toggle(name)} aria-label={`Remove ${name}`}>
                  <X size={12} />
                </button>
              </span>
            ))}
          </div>
        ) : (
          <p className="repeater__empty">Nothing selected yet — choose from the catalog below.</p>
        )}

        <form className="inline-form" onSubmit={addCustom}>
          <input className="input" value={custom} onChange={(e) => setCustom(e.target.value)} placeholder="Add a custom technology…" />
          <button type="submit" className="btn btn--ghost" disabled={!custom.trim()}>
            <Plus size={14} /> Add
          </button>
        </form>

        <Field label="Display as">
          <Select options={STYLE_OPTIONS} value={data.options.techStyle} onChange={(v) => set('options.techStyle', v)} />
        </Field>
      </Group>

      <Group title="Catalog">
        <div className="search">
          <Search size={14} />
          <input className="input" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search technologies" />
        </div>

        {groups.map((g) => (
          <div key={g.category} className="catalog">
            <span className="catalog__title">{g.category}</span>
            <div className="chips">
              {g.items.map((t) => {
                const active = selectedLower.has(t.name.toLowerCase());
                return (
                  <button key={t.name} type="button" className={`chip ${active ? 'is-active' : ''}`} onClick={() => toggle(t.name)} aria-pressed={active}>
                    {active ? <Check size={12} /> : <span className="chip__dot" style={{ background: `#${t.color}` }} />}
                    {t.name}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
        {!groups.length && <p className="repeater__empty">No match — add it as a custom technology above.</p>}
      </Group>
    </>
  );
}
