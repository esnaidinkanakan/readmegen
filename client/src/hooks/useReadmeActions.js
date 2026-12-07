import { useCallback, useState } from 'react';
import { useReadme } from '../context/ReadmeContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { api } from '../lib/api.js';
import { downloadBlob, markdownBlob } from '../lib/download.js';

export function useReadmeActions() {
  const { markdown } = useReadme();
  const toast = useToast();
  const [exporting, setExporting] = useState(false);

  const copy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(markdown);
      toast('Markdown copied to clipboard');
    } catch {
      toast('Clipboard is not available in this browser', 'error');
    }
  }, [markdown, toast]);

  const exportFile = useCallback(async () => {
    setExporting(true);
    try {
      const blob = await api.exportReadme(markdown, 'README.md');
      downloadBlob(blob, 'README.md');
      toast('README.md exported');
    } catch {
      // API unreachable — export straight from the browser instead.
      downloadBlob(markdownBlob(markdown), 'README.md');
      toast('README.md exported (offline mode)', 'info');
    } finally {
      setExporting(false);
    }
  }, [markdown, toast]);

  return { copy, exportFile, exporting };
}
