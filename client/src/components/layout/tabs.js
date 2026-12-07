import { FileText, Images, Layers, LayoutList, Sparkles, Terminal } from 'lucide-react';
import ProjectSection from '../editor/ProjectSection.jsx';
import InstallSection from '../editor/InstallSection.jsx';
import FeaturesSection from '../editor/FeaturesSection.jsx';
import TechStackSection from '../editor/TechStackSection.jsx';
import MediaSection from '../editor/MediaSection.jsx';
import LayoutSection from '../editor/LayoutSection.jsx';

export const EDITOR_TABS = [
  { id: 'project', label: 'Project', icon: FileText, component: ProjectSection },
  { id: 'install', label: 'Installation', icon: Terminal, component: InstallSection },
  { id: 'features', label: 'Features', icon: Sparkles, component: FeaturesSection },
  { id: 'stack', label: 'Tech stack', icon: Layers, component: TechStackSection },
  { id: 'media', label: 'Media & badges', icon: Images, component: MediaSection },
  { id: 'layout', label: 'Layout', icon: LayoutList, component: LayoutSection },
];
