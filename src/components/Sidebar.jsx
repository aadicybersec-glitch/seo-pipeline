import React from 'react';
import { 
  LayoutDashboard, 
  Search, 
  Layers, 
  PenTool, 
  FileCheck, 
  CalendarRange, 
  BookOpen, 
  CheckCircle,
  Database,
  ArrowRightLeft
} from 'lucide-react';

export default function Sidebar({ activeTab, setActiveTab }) {
  const menuItems = [
    { id: 'overview', name: 'Dashboard Hub', icon: LayoutDashboard },
    { id: 'keywords', name: 'Keyword Studio', icon: Search },
    { id: 'blueprint', name: 'Content Structure', icon: Layers },
    { id: 'writer', name: 'Humanized Writer', icon: PenTool },
    { id: 'wordpress', name: 'WordPress Prep', icon: FileCheck },
    { id: 'planner', name: 'Cluster Planner', icon: CalendarRange },
    { id: 'samples', name: 'Sample Library', icon: BookOpen }
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <Database className="accent-primary" size={24} style={{ color: 'var(--accent-primary)' }} />
        <span className="sidebar-logo-text">SEO Pipeline</span>
      </div>

      <nav className="sidebar-menu">
        {menuItems.map(item => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              className={`sidebar-menu-btn ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => setActiveTab(item.id)}
            >
              <Icon size={18} />
              <span>{item.name}</span>
            </button>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <div className="badge badge-accent" style={{ width: 'fit-content', alignSelf: 'center', marginBottom: '0.5rem' }}>
          Pipeline Live
        </div>
        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textAlign: 'center' }}>
          Compliance Blog Publisher v1.2
        </div>
      </div>
    </aside>
  );
}
