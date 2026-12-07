import { useReadme } from '../../context/ReadmeContext.jsx';
import { normalizeRepo } from '../../lib/markdown/utils.js';
import { Field, Select, TextArea, Toggle } from '../ui/Field.jsx';
import { Group, PanelHeader } from '../ui/Panel.jsx';
import Repeater from '../ui/Repeater.jsx';

const LANGS = ['bash', 'powershell', 'js', 'ts', 'jsx', 'python', 'php', 'json', 'yaml', 'sql', 'text'].map((l) => ({ value: l, label: l }));

export default function InstallSection() {
  const { data, set } = useReadme();
  const inst = data.installation;
  const hasRepo = Boolean(normalizeRepo(data.project.repo));

  return (
    <>
      <PanelHeader title="Installation & usage" description="Help people go from clone to running app without guessing." />

      <Group title="Prerequisites">
        <Repeater
          items={inst.prerequisites}
          onChange={(v) => set('installation.prerequisites', v)}
          placeholder="e.g. Node.js 18 or later"
          addLabel="Add prerequisite"
          emptyText="List the tools someone needs before installing."
        />
      </Group>

      <Group title="Installation steps">
        <Toggle
          checked={inst.includeClone}
          onChange={(v) => set('installation.includeClone', v)}
          label="Add “clone the repository” as step 1"
          description={hasRepo ? 'Uses your GitHub repository URL.' : 'Add a GitHub repository in Project to enable this.'}
        />
        <Repeater
          items={inst.steps}
          onChange={(v) => set('installation.steps', v)}
          fields={[
            { key: 'label', placeholder: 'Step description' },
            { key: 'command', placeholder: 'npm install', mono: true, multiline: true },
          ]}
          addLabel="Add step"
          emptyText="Each step gets a numbered heading and a copy-ready code block."
        />
      </Group>

      <Group title="Usage">
        <Field label="Notes" hint="Shown above the usage example.">
          <TextArea rows={2} value={inst.usageNotes} onChange={(v) => set('installation.usageNotes', v)} placeholder="Open http://localhost:3000 in your browser." />
        </Field>
        <div className="grid grid--code">
          <Field label="Example">
            <TextArea mono rows={4} value={inst.usage} onChange={(v) => set('installation.usage', v)} placeholder="npm run dev" />
          </Field>
          <Field label="Language">
            <Select options={LANGS} value={inst.usageLang} onChange={(v) => set('installation.usageLang', v)} />
          </Field>
        </div>
      </Group>

      <Group title="Environment variables">
        <Repeater
          items={inst.envVars}
          onChange={(v) => set('installation.envVars', v)}
          fields={[
            { key: 'key', placeholder: 'KEY', mono: true, width: '30%' },
            { key: 'value', placeholder: 'default', mono: true, width: '24%' },
            { key: 'description', placeholder: 'What it is for' },
          ]}
          addLabel="Add variable"
          emptyText="Rendered as a .env example and a reference table."
        />
      </Group>
    </>
  );
}
