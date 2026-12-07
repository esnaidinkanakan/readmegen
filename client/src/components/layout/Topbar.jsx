import { useState } from 'react';
import { Code2, Copy, Download, Loader2, PenLine, RotateCcw, Upload } from 'lucide-react';
import Logo from '../ui/Logo.jsx';
import TemplatesMenu from './TemplatesMenu.jsx';
import ImportModal from '../modals/ImportModal.jsx';
import ConfirmModal from '../modals/ConfirmModal.jsx';
import { useReadme } from '../../context/ReadmeContext.jsx';
import { useToast } from '../../context/ToastContext.jsx';
import { useReadmeActions } from '../../hooks/useReadmeActions.js';

export default function Topbar({ mobileView, onMobileViewChange }) {
  const { load, reset } = useReadme();
  const toast = useToast();
  const { copy, exportFile, exporting } = useReadmeActions();
  const [importOpen, setImportOpen] = useState(false);
  const [confirm, setConfirm] = useState(null);

  const askTemplate = (template) =>
    setConfirm({
      title: `Use “${template.name}”?`,
      message: 'This replaces everything in the editor with the template content.',
      confirmLabel: 'Use template',
      onConfirm: () => {
        load(template.data);
        toast(`${template.name} template loaded`);
      },
    });

  const askReset = () =>
    setConfirm({
      title: 'Start fresh?',
      message: 'Every field will be cleared. This cannot be undone.',
      confirmLabel: 'Clear everything',
      danger: true,
      onConfirm: () => {
        reset();
        toast('Workspace cleared', 'info');
      },
    });

  return (
    <header className="topbar">
      <div className="brand">
        <Logo />
        <span className="brand__name">ReadmeGen</span>
        <span className="brand__tag">README generator</span>
      </div>

      <div className="segmented topbar__switch" role="tablist" aria-label="View">
        <button type="button" role="tab" aria-selected={mobileView === 'edit'} className={mobileView === 'edit' ? 'is-active' : ''} onClick={() => onMobileViewChange('edit')}>
          <PenLine size={14} /> Edit
        </button>
        <button type="button" role="tab" aria-selected={mobileView === 'preview'} className={mobileView === 'preview' ? 'is-active' : ''} onClick={() => onMobileViewChange('preview')}>
          <Code2 size={14} /> Preview
        </button>
      </div>

      <div className="topbar__actions">
        <TemplatesMenu onPick={askTemplate} />
        <button type="button" className="btn btn--ghost" onClick={() => setImportOpen(true)}>
          <Upload size={15} />
          <span className="btn__label">Import</span>
        </button>
        <button type="button" className="btn btn--ghost" onClick={askReset} title="Clear all fields">
          <RotateCcw size={15} />
          <span className="btn__label">Reset</span>
        </button>
        <span className="topbar__divider" aria-hidden="true" />
        <button type="button" className="btn btn--ghost topbar__copy" onClick={copy}>
          <Copy size={15} />
          <span className="btn__label">Copy</span>
        </button>
        <button type="button" className="btn btn--primary" onClick={exportFile} disabled={exporting} title="Export README.md (Ctrl+S)">
          {exporting ? <Loader2 size={15} className="spin" /> : <Download size={15} />}
          <span className="btn__label">Export README.md</span>
        </button>
      </div>

      <ImportModal open={importOpen} onClose={() => setImportOpen(false)} />
      <ConfirmModal open={Boolean(confirm)} {...confirm} onClose={() => setConfirm(null)} onConfirm={confirm?.onConfirm || (() => {})} />
    </header>
  );
}
