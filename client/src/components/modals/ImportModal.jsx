import { useState } from 'react';
import { FileJson, GitBranch, Loader2, Upload } from 'lucide-react';
import Modal from '../ui/Modal.jsx';
import { Field, TextArea, TextInput } from '../ui/Field.jsx';
import { useReadme } from '../../context/ReadmeContext.jsx';
import { useToast } from '../../context/ToastContext.jsx';
import { api } from '../../lib/api.js';
import { mergeImported } from '../../lib/mergeImported.js';

const SOURCES = [
  { id: 'package', label: 'package.json', icon: FileJson },
  { id: 'github', label: 'GitHub repository', icon: GitBranch },
];

export default function ImportModal({ open, onClose }) {
  const { data, replace } = useReadme();
  const toast = useToast();
  const [source, setSource] = useState('package');
  const [pkg, setPkg] = useState('');
  const [repo, setRepo] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const close = () => {
    setError('');
    onClose();
  };

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    if (file) setPkg(await file.text());
    e.target.value = '';
  };

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      const partial = source === 'package' ? await api.importPackage(pkg) : await api.importGithub(repo);
      replace(mergeImported(data, partial));
      toast(source === 'package' ? 'Imported from package.json' : 'Imported from GitHub');
      close();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const canSubmit = source === 'package' ? pkg.trim() : repo.trim();

  return (
    <Modal
      open={open}
      title="Import project details"
      onClose={close}
      width={560}
      footer={
        <>
          <button type="button" className="btn btn--ghost" onClick={close}>
            Cancel
          </button>
          <button type="submit" form="import-form" className="btn btn--primary" disabled={!canSubmit || busy}>
            {busy ? <Loader2 size={15} className="spin" /> : <Upload size={15} />}
            Import
          </button>
        </>
      }
    >
      <div className="segmented segmented--block" role="tablist">
        {SOURCES.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={source === id}
            className={source === id ? 'is-active' : ''}
            onClick={() => {
              setSource(id);
              setError('');
            }}
          >
            <Icon size={14} /> {label}
          </button>
        ))}
      </div>

      <form id="import-form" onSubmit={submit} className="stack">
        {source === 'package' ? (
          <>
            <Field label="Paste package.json" hint="Name, description, version, license, scripts and dependencies are detected." as="div">
              <TextArea mono rows={9} value={pkg} onChange={setPkg} placeholder={'{\n  "name": "my-app",\n  "version": "1.0.0"\n}'} />
            </Field>
            <label className="file-pick">
              <input type="file" accept=".json,application/json" onChange={handleFile} />
              <FileJson size={15} /> Or choose a file…
            </label>
          </>
        ) : (
          <Field label="Repository" hint="Public repositories only. Reads the description, license, homepage, languages and topics.">
            <TextInput mono value={repo} onChange={setRepo} placeholder="owner/repo or https://github.com/owner/repo" autoFocus />
          </Field>
        )}

        <p className="modal__note">Imported values fill matching fields. Your tech stack is extended, not replaced.</p>
        {error && <p className="form-error">{error}</p>}
      </form>
    </Modal>
  );
}
