export function PanelHeader({ title, description }) {
  return (
    <header className="panel-header">
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </header>
  );
}

export function Group({ title, aside, children }) {
  return (
    <section className="group">
      {(title || aside) && (
        <div className="group__head">
          {title && <h3>{title}</h3>}
          {aside}
        </div>
      )}
      <div className="group__body">{children}</div>
    </section>
  );
}
