import { useReadme } from '../../context/ReadmeContext.jsx';
import { BADGE_OPTIONS, BADGE_STYLES } from '../../data/badgeCatalog.js';
import { buildBadges } from '../../lib/markdown/badges.js';
import { normalizeRepo } from '../../lib/markdown/utils.js';
import { Field, Select, Toggle } from '../ui/Field.jsx';
import { Group, PanelHeader } from '../ui/Panel.jsx';
import Repeater from '../ui/Repeater.jsx';

const LAYOUTS = [
  { value: 'stack', label: 'Stacked (full width)' },
  { value: 'grid', label: 'Two-column grid' },
];

export default function MediaSection() {
  const { data, set } = useReadme();
  const hasRepo = Boolean(normalizeRepo(data.project.repo));
  const selected = data.badges.selected;
  const preview = buildBadges(data);

  const toggleBadge = (id) => set('badges.selected', selected.includes(id) ? selected.filter((b) => b !== id) : [...selected, id]);

  return (
    <>
      <PanelHeader title="Screenshots & badges" description="Show, don't tell. Visuals make a README scannable." />

      <Group title="Screenshots">
        <Repeater
          items={data.screenshots}
          onChange={(v) => set('screenshots', v)}
          fields={[
            { key: 'caption', placeholder: 'Caption', width: '34%' },
            { key: 'url', placeholder: 'https://… or ./docs/screenshot.png', mono: true },
          ]}
          addLabel="Add screenshot"
          emptyText="Use hosted image URLs or relative paths like ./docs/home.png."
        />
        {data.screenshots.some((s) => s.url) && (
          <div className="thumbs">
            {data.screenshots
              .filter((s) => s.url)
              .map((s, i) => (
                <figure key={i} className="thumb">
                  <img src={s.url} alt={s.caption || 'Screenshot'} loading="lazy" onError={(e) => e.currentTarget.classList.add('is-broken')} />
                  <figcaption>{s.caption || 'Untitled'}</figcaption>
                </figure>
              ))}
          </div>
        )}
        <Field label="Layout">
          <Select options={LAYOUTS} value={data.options.screenshotLayout} onChange={(v) => set('options.screenshotLayout', v)} />
        </Field>
      </Group>

      <Group title="Badges">
        <div className="badge-grid">
          {BADGE_OPTIONS.map((b) => {
            const disabled = b.needsRepo && !hasRepo;
            return (
              <label key={b.id} className={`check check--card ${disabled ? 'is-disabled' : ''}`} title={disabled ? 'Needs a GitHub repository' : ''}>
                <input type="checkbox" checked={selected.includes(b.id)} disabled={disabled} onChange={() => toggleBadge(b.id)} />
                <span>{b.label}</span>
              </label>
            );
          })}
        </div>
        {!hasRepo && <p className="tip">GitHub badges unlock once you add a repository in Project.</p>}

        <div className="grid grid--2">
          <Field label="Badge style">
            <Select options={BADGE_STYLES} value={data.badges.style} onChange={(v) => set('badges.style', v)} />
          </Field>
        </div>
        <Toggle checked={data.badges.tech} onChange={(v) => set('badges.tech', v)} label="Tech stack badges in header" description="Adds a badge for every selected technology." />

        {preview.length > 0 && (
          <div className="badge-preview" aria-label="Badge preview">
            {preview.map((b, i) => (
              <img key={i} src={b.src} alt={b.alt} />
            ))}
          </div>
        )}
      </Group>

      <Group title="Custom badges">
        <Repeater
          items={data.badges.custom}
          onChange={(v) => set('badges.custom', v)}
          fields={[
            { key: 'label', placeholder: 'Label', width: '24%' },
            { key: 'message', placeholder: 'Message', width: '24%' },
            { key: 'color', placeholder: 'Color', mono: true, width: '20%' },
            { key: 'link', placeholder: 'Link (optional)', mono: true },
          ]}
          addLabel="Add custom badge"
          emptyText="Any shields.io static badge, e.g. “status · active · green”."
        />
      </Group>
    </>
  );
}
