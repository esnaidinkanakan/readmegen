import { useEffect, useRef } from 'react';
import { EDITOR_TABS } from './tabs.js';

export default function EditorPanel({ tab }) {
  const ref = useRef(null);
  const current = EDITOR_TABS.find((t) => t.id === tab) || EDITOR_TABS[0];
  const Section = current.component;

  // Scroll back to the top whenever the section changes.
  useEffect(() => {
    ref.current?.scrollTo({ top: 0 });
  }, [tab]);

  return (
    <section className="editor" ref={ref} aria-label={`${current.label} editor`}>
      <div className="editor__inner">
        <Section />
      </div>
    </section>
  );
}
