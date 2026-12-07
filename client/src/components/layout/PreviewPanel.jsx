import { useDeferredValue, useMemo, useState } from 'react';
import { Code2, Copy, Eye } from 'lucide-react';
import { useReadme } from '../../context/ReadmeContext.jsx';
import { useReadmeActions } from '../../hooks/useReadmeActions.js';
import { renderMarkdown } from '../../lib/markdown/render.js';

const MODES = [
  { id: 'preview', label: 'Preview', icon: Eye },
  { id: 'markdown', label: 'Markdown', icon: Code2 },
];

export default function PreviewPanel() {
  const { markdown } = useReadme();
  const { copy } = useReadmeActions();
  const [mode, setMode] = useState('preview');
  const deferred = useDeferredValue(markdown);

  const html = useMemo(() => renderMarkdown(deferred), [deferred]);
  const lines = useMemo(() => deferred.replace(/\n$/, '').split('\n'), [deferred]);
  const words = useMemo(() => (deferred.match(/[\p{L}\p{N}]+/gu) || []).length, [deferred]);

  // Keep TOC links inside the preview instead of changing the page URL.
  const onPreviewClick = (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    e.preventDefault();
    const id = decodeURIComponent(link.getAttribute('href').slice(1));
    const target = e.currentTarget.querySelector(`[id="user-content-${CSS.escape(id)}"], [id="${CSS.escape(id)}"]`);
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="preview" aria-label="README preview">
      <header className="preview__bar">
        <div className="segmented" role="tablist" aria-label="Preview mode">
          {MODES.map(({ id, label, icon: Icon }) => (
            <button key={id} type="button" role="tab" aria-selected={mode === id} className={mode === id ? 'is-active' : ''} onClick={() => setMode(id)}>
              <Icon size={14} /> {label}
            </button>
          ))}
        </div>
        <div className="preview__meta">
          <span>{lines.length} lines</span>
          <span>{words} words</span>
          <button type="button" className="icon-btn" onClick={copy} aria-label="Copy Markdown" title="Copy Markdown">
            <Copy size={15} />
          </button>
        </div>
      </header>

      <div className="preview__body">
        <div className="preview__file">
          <span className="preview__filename">README.md</span>
        </div>
        {mode === 'preview' ? (
          <article className="markdown-body" onClick={onPreviewClick} dangerouslySetInnerHTML={{ __html: html }} />
        ) : (
          <pre className="code-view" aria-label="Generated Markdown">
            <code>
              {lines.map((line, i) => (
                <span className="code-view__line" key={i}>
                  {line || ' '}
                  {'\n'}
                </span>
              ))}
            </code>
          </pre>
        )}
      </div>
    </section>
  );
}
