import { useReadme } from '../../context/ReadmeContext.jsx';
import { LICENSES } from '../../data/licenses.js';
import { Field, Select, TextArea, TextInput } from '../ui/Field.jsx';
import { Group, PanelHeader } from '../ui/Panel.jsx';

const LICENSE_OPTIONS = [...LICENSES.map((l) => ({ value: l.id, label: l.name })), { value: 'None', label: 'No license section' }];

export default function ProjectSection() {
  const { data, set } = useReadme();
  const p = data.project;
  const bind = (key) => ({ value: p[key], onChange: (v) => set(`project.${key}`, v) });

  return (
    <>
      <PanelHeader title="Project information" description="The essentials shown at the top of your README." />

      <Group title="Identity">
        <div className="grid grid--2-1">
          <Field label="Project name">
            <TextInput {...bind('name')} placeholder="My Awesome Project" />
          </Field>
          <Field label="Version">
            <TextInput mono {...bind('version')} placeholder="1.0.0" />
          </Field>
        </div>
        <Field label="Tagline" hint="One short sentence under the title.">
          <TextInput {...bind('tagline')} placeholder="What does it do, in one line?" />
        </Field>
        <Field label="Description" hint="Markdown is supported. Shown in the About section.">
          <TextArea rows={5} {...bind('description')} placeholder="Explain the problem your project solves and who it is for." />
        </Field>
        <Field label="Logo URL" hint="Optional. Square images (96–256 px) look best.">
          <TextInput mono {...bind('logo')} placeholder="https://example.com/logo.png" />
        </Field>
      </Group>

      <Group title="Links">
        <Field label="GitHub repository" hint="owner/repo or a full URL. Enables GitHub badges, clone step and issue links.">
          <TextInput mono {...bind('repo')} placeholder="your-username/your-repo" />
        </Field>
        <Field label="Live demo URL">
          <TextInput mono {...bind('demoUrl')} placeholder="https://your-project.vercel.app" />
        </Field>
      </Group>

      <Group title="Author & license">
        <div className="grid grid--2">
          <Field label="Author">
            <TextInput {...bind('author')} placeholder="Jane Doe" />
          </Field>
          <Field label="Author URL">
            <TextInput mono {...bind('authorUrl')} placeholder="https://github.com/janedoe" />
          </Field>
        </div>
        <div className="grid grid--2">
          <Field label="Email">
            <TextInput mono {...bind('email')} placeholder="jane@example.com" type="email" />
          </Field>
          <Field label="License">
            <Select options={LICENSE_OPTIONS} value={p.license || 'None'} onChange={(v) => set('project.license', v)} />
          </Field>
        </div>
      </Group>
    </>
  );
}
