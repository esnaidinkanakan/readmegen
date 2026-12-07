import { ChevronDown, ChevronUp } from 'lucide-react';
import { useReadme } from '../../context/ReadmeContext.jsx';
import { SECTION_META } from '../../data/sections.js';
import { emptySections } from '../../lib/markdown/generate.js';
import { Field, TextArea, Toggle } from '../ui/Field.jsx';
import { Group, PanelHeader } from '../ui/Panel.jsx';
import Repeater from '../ui/Repeater.jsx';

export default function LayoutSection() {
  const { data, set } = useReadme();
  const { sections, options, extras } = data;
  const empty = new Set(emptySections(data));

  const toggleSection = (id) => set('sections', sections.map((s) => (s.id === id ? { ...s, enabled: !s.enabled } : s)));

  const move = (index, dir) => {
    const target = index + dir;
    if (target < 0 || target >= sections.length) return;
    const next = [...sections];
    [next[index], next[target]] = [next[target], next[index]];
    set('sections', next);
  };

  return (
    <>
      <PanelHeader title="Layout & extras" description="Choose which sections appear and in what order." />

      <Group title="Display">
        <Toggle checked={options.centerHeader} onChange={(v) => set('options.centerHeader', v)} label="Centered header" description="Logo, title, badges and links centered (HTML)." />
        <Toggle checked={options.toc} onChange={(v) => set('options.toc', v)} label="Table of contents" description="Added when there are three or more sections." />
        <Toggle checked={options.emoji} onChange={(v) => set('options.emoji', v)} label="Emoji headings" description="Prefix section titles with an emoji." />
      </Group>

      <Group title="Sections">
        <ol className="section-list">
          {sections.map((s, i) => (
            <li key={s.id} className={`section-row ${s.enabled ? '' : 'is-off'}`}>
              <span className="section-row__emoji" aria-hidden="true">
                {SECTION_META[s.id].emoji}
              </span>
              <span className="section-row__title">
                {SECTION_META[s.id].title}
                {s.enabled && empty.has(s.id) && <em className="section-row__hint">empty — hidden</em>}
              </span>
              <div className="section-row__actions">
                <button type="button" className="icon-btn" onClick={() => move(i, -1)} disabled={i === 0} aria-label="Move up">
                  <ChevronUp size={14} />
                </button>
                <button type="button" className="icon-btn" onClick={() => move(i, 1)} disabled={i === sections.length - 1} aria-label="Move down">
                  <ChevronDown size={14} />
                </button>
                <button
                  type="button"
                  role="switch"
                  aria-checked={s.enabled}
                  aria-label={`Show ${SECTION_META[s.id].title}`}
                  className={`switch switch--sm ${s.enabled ? 'is-on' : ''}`}
                  onClick={() => toggleSection(s.id)}
                >
                  <span className="switch__thumb" />
                </button>
              </div>
            </li>
          ))}
        </ol>
      </Group>

      <Group title="Roadmap">
        <Repeater
          items={extras.roadmap}
          onChange={(v) => set('extras.roadmap', v)}
          fields={[
            { key: 'done', type: 'checkbox', placeholder: 'Done' },
            { key: 'text', placeholder: 'Milestone' },
          ]}
          addLabel="Add milestone"
          emptyText="Rendered as a task list. Enable “Roadmap” in Sections above."
        />
      </Group>

      <Group title="Contributing">
        <Field label="Custom guidelines" hint="Leave empty to use the standard fork → branch → pull request steps.">
          <TextArea rows={4} value={extras.contributingText} onChange={(v) => set('extras.contributingText', v)} placeholder="Please read CONTRIBUTING.md before opening a pull request…" />
        </Field>
      </Group>

      <Group title="Acknowledgments">
        <Repeater
          items={extras.acknowledgments}
          onChange={(v) => set('extras.acknowledgments', v)}
          placeholder="Libraries, people or resources you want to thank"
          addLabel="Add acknowledgment"
          emptyText="Enable “Acknowledgments” in Sections above to show these."
        />
      </Group>
    </>
  );
}
