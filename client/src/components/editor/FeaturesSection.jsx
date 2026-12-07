import { useReadme } from '../../context/ReadmeContext.jsx';
import { Group, PanelHeader } from '../ui/Panel.jsx';
import Repeater from '../ui/Repeater.jsx';

export default function FeaturesSection() {
  const { data, set } = useReadme();

  return (
    <>
      <PanelHeader title="Features" description="What makes your project worth using? Lead with the strongest point." />

      <Group title="Feature list">
        <Repeater
          items={data.features}
          onChange={(v) => set('features', v)}
          placeholder="Title: short description"
          addLabel="Add feature"
          emptyText="Add three to six features. Press Enter to add the next one."
        />
        <p className="tip">
          Tip — write <code>Title: description</code> and the title becomes bold, e.g. <strong>Dark mode</strong> — easy on the eyes.
        </p>
      </Group>
    </>
  );
}
