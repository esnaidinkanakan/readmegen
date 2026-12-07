import { ChevronDown, ChevronUp, Plus, X } from 'lucide-react';

/**
 * Editable list. Without `fields`, items are strings.
 * With `fields` ([{ key, placeholder, mono, type, width }]), items are objects.
 */
export default function Repeater({ items, onChange, fields, placeholder, addLabel = 'Add item', emptyText }) {
  const isString = !fields;

  const update = (index, key, value) =>
    onChange(items.map((item, i) => (i !== index ? item : isString ? value : { ...item, [key]: value })));

  const remove = (index) => onChange(items.filter((_, i) => i !== index));

  const move = (index, dir) => {
    const target = index + dir;
    if (target < 0 || target >= items.length) return;
    const next = [...items];
    [next[index], next[target]] = [next[target], next[index]];
    onChange(next);
  };

  const add = () => {
    const blank = isString ? '' : Object.fromEntries(fields.map((f) => [f.key, f.type === 'checkbox' ? false : '']));
    onChange([...items, blank]);
    // Focus the new row once it renders.
    requestAnimationFrame(() => {
      const rows = document.activeElement?.closest('.repeater')?.querySelectorAll('.repeater__row');
      rows?.[rows.length - 1]?.querySelector('input, textarea')?.focus();
    });
  };

  const onKeyDown = (e, index) => {
    if (isString && e.key === 'Enter') {
      e.preventDefault();
      if (index === items.length - 1) add();
    }
  };

  return (
    <div className="repeater">
      {items.length === 0 && emptyText && <p className="repeater__empty">{emptyText}</p>}

      {items.map((item, index) => (
        <div className="repeater__row" key={index}>
          <span className="repeater__index">{String(index + 1).padStart(2, '0')}</span>

          <div className={`repeater__fields ${fields?.some((f) => f.multiline) ? 'is-stacked' : ''}`}>
            {isString ? (
              <input
                className="input"
                value={item}
                placeholder={placeholder}
                onChange={(e) => update(index, null, e.target.value)}
                onKeyDown={(e) => onKeyDown(e, index)}
              />
            ) : (
              fields.map((field) =>
                field.type === 'checkbox' ? (
                  <label key={field.key} className="check" title={field.placeholder}>
                    <input type="checkbox" checked={Boolean(item[field.key])} onChange={(e) => update(index, field.key, e.target.checked)} />
                    <span>{field.placeholder}</span>
                  </label>
                ) : field.multiline ? (
                  <textarea
                    key={field.key}
                    rows={Math.min(6, Math.max(1, (item[field.key] || '').split('\n').length))}
                    className={`input textarea textarea--compact ${field.mono ? 'input--mono' : ''}`}
                    value={item[field.key] ?? ''}
                    placeholder={field.placeholder}
                    spellCheck={!field.mono}
                    onChange={(e) => update(index, field.key, e.target.value)}
                  />
                ) : (
                  <input
                    key={field.key}
                    className={`input ${field.mono ? 'input--mono' : ''}`}
                    style={field.width ? { flex: `0 0 ${field.width}` } : undefined}
                    value={item[field.key] ?? ''}
                    placeholder={field.placeholder}
                    spellCheck={!field.mono}
                    onChange={(e) => update(index, field.key, e.target.value)}
                  />
                )
              )
            )}
          </div>

          <div className="repeater__actions">
            <button type="button" className="icon-btn" onClick={() => move(index, -1)} disabled={index === 0} aria-label="Move up">
              <ChevronUp size={14} />
            </button>
            <button type="button" className="icon-btn" onClick={() => move(index, 1)} disabled={index === items.length - 1} aria-label="Move down">
              <ChevronDown size={14} />
            </button>
            <button type="button" className="icon-btn icon-btn--danger" onClick={() => remove(index)} aria-label="Remove">
              <X size={14} />
            </button>
          </div>
        </div>
      ))}

      <button type="button" className="btn btn--dashed" onClick={add}>
        <Plus size={14} /> {addLabel}
      </button>
    </div>
  );
}
