import { useCallback, useRef, useState } from 'react';
import { ChevronDown, LayoutTemplate, Loader2 } from 'lucide-react';
import { api } from '../../lib/api.js';
import { useClickOutside } from '../../hooks/useClickOutside.js';

export default function TemplatesMenu({ onPick }) {
  const ref = useRef(null);
  const [open, setOpen] = useState(false);
  const [templates, setTemplates] = useState(null);
  const [error, setError] = useState('');
  const [loadingId, setLoadingId] = useState('');

  const close = useCallback(() => setOpen(false), []);
  useClickOutside(ref, close, open);

  const toggle = async () => {
    const next = !open;
    setOpen(next);
    if (next && !templates) {
      try {
        setError('');
        setTemplates(await api.listTemplates());
      } catch (err) {
        setError(err.message);
      }
    }
  };

  const pick = async (id) => {
    setLoadingId(id);
    try {
      const template = await api.getTemplate(id);
      setOpen(false);
      onPick(template);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoadingId('');
    }
  };

  return (
    <div className="menu" ref={ref}>
      <button type="button" className="btn btn--ghost" onClick={toggle} aria-expanded={open} aria-haspopup="menu">
        <LayoutTemplate size={15} />
        <span className="btn__label">Templates</span>
        <ChevronDown size={14} className="btn__caret" />
      </button>

      {open && (
        <div className="menu__panel" role="menu">
          <p className="menu__title">Start from a template</p>
          {error && <p className="form-error">{error}</p>}
          {!templates && !error && (
            <p className="menu__loading">
              <Loader2 size={14} className="spin" /> Loading…
            </p>
          )}
          {templates?.map((t) => (
            <button key={t.id} type="button" role="menuitem" className="menu__item" onClick={() => pick(t.id)} disabled={Boolean(loadingId)}>
              <span className="menu__name">
                {t.name}
                {loadingId === t.id && <Loader2 size={12} className="spin" />}
              </span>
              <span className="menu__desc">{t.description}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
