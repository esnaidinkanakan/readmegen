/** Form primitives. Inputs are wrapped in <label> so they're associated without ids. */

export function Field({ label, hint, children, as: Tag = 'label' }) {
  return (
    <Tag className="field">
      {label && <span className="field__label">{label}</span>}
      {children}
      {hint && <span className="field__hint">{hint}</span>}
    </Tag>
  );
}

export function TextInput({ value, onChange, mono = false, className = '', ...rest }) {
  return (
    <input
      type="text"
      className={`input ${mono ? 'input--mono' : ''} ${className}`}
      value={value ?? ''}
      onChange={(e) => onChange(e.target.value)}
      spellCheck={!mono}
      {...rest}
    />
  );
}

export function TextArea({ value, onChange, mono = false, rows = 4, ...rest }) {
  return (
    <textarea
      className={`input textarea ${mono ? 'input--mono' : ''}`}
      value={value ?? ''}
      rows={rows}
      onChange={(e) => onChange(e.target.value)}
      spellCheck={!mono}
      {...rest}
    />
  );
}

export function Select({ value, onChange, options, ...rest }) {
  return (
    <select className="input select" value={value} onChange={(e) => onChange(e.target.value)} {...rest}>
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
}

export function Toggle({ checked, onChange, label, description }) {
  return (
    <button type="button" role="switch" aria-checked={checked} className="toggle" onClick={() => onChange(!checked)}>
      <span className="toggle__text">
        <span className="toggle__label">{label}</span>
        {description && <span className="toggle__desc">{description}</span>}
      </span>
      <span className={`switch ${checked ? 'is-on' : ''}`} aria-hidden="true">
        <span className="switch__thumb" />
      </span>
    </button>
  );
}
