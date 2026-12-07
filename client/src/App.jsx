import { useEffect, useState } from 'react';
import Topbar from './components/layout/Topbar.jsx';
import Sidebar from './components/layout/Sidebar.jsx';
import EditorPanel from './components/layout/EditorPanel.jsx';
import PreviewPanel from './components/layout/PreviewPanel.jsx';
import Footer from './components/layout/Footer.jsx';
import { useReadmeActions } from './hooks/useReadmeActions.js';

export default function App() {
  const [tab, setTab] = useState('project');
  const [mobileView, setMobileView] = useState('edit');
  const { exportFile } = useReadmeActions();

  // Ctrl/Cmd + S exports the README.
  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
        e.preventDefault();
        exportFile();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [exportFile]);

  const changeTab = (id) => {
    setTab(id);
    setMobileView('edit');
  };

  return (
    <div className="app" data-view={mobileView}>
      <Topbar mobileView={mobileView} onMobileViewChange={setMobileView} />
      <main className="workspace">
        <Sidebar active={tab} onChange={changeTab} />
        <EditorPanel tab={tab} />
        <PreviewPanel />
      </main>
      <Footer />
    </div>
  );
}
