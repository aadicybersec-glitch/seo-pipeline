import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import StatsOverview from './components/StatsOverview';
import KeywordStudio from './components/KeywordStudio';
import StructureBlueprint from './components/StructureBlueprint';
import BlogWriter from './components/BlogWriter';
import WordPressSuite from './components/WordPressSuite';
import ClusterPlanner from './components/ClusterPlanner';
import SampleLibrary from './components/SampleLibrary';
import { Sun, Moon, Database } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [theme, setTheme] = useState('dark');
  const [basket, setBasket] = useState([]);
  const [contentText, setContentText] = useState('');
  
  const [seoSettings, setSeoSettings] = useState({
    title: '',
    metaDesc: '',
    slug: '',
    primaryKeyword: '',
    secondaries: [],
    semantics: []
  });

  // Apply Light/Dark themes
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  // Header Title Resolver
  const getHeaderTitle = () => {
    switch (activeTab) {
      case 'overview': return { main: 'Content Hub Dashboard', sub: 'Control center for keyword tracking and compliance pipelines' };
      case 'keywords': return { main: 'Keyword Research Studio', sub: 'Filter high-intent search volumes and accumulate baskets' };
      case 'blueprint': return { main: 'SEO Structure Builder', sub: 'Plan meta snippet boundaries, outlines, and E-E-A-T anchors' };
      case 'writer': return { main: 'Humanized Editor Workspace', sub: 'Draft deep-dives, audit real-time scores, and remove AI footprints' };
      case 'wordpress': return { main: 'WordPress & CMS Publishing Prep', sub: 'Compile copyable HTML, Gutenberg blocks, and image prompters' };
      case 'planner': return { main: 'Scaling & Cluster Planner', sub: 'Schedule daily drops and design semantic topic hierarchies' };
      case 'samples': return { main: 'Indian Compliance Library', sub: 'Hyper-realistic preloaded guides, outlines, and schema blocks' };
      default: return { main: 'SEO Content System', sub: 'AI-assisted, human-edited legal copywriting pipeline' };
    }
  };

  const headerInfo = getHeaderTitle();

  return (
    <div className="app-container">
      {/* Sidebar Navigation */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Workspace Frame */}
      <main className="main-content">
        
        {/* Sticky Header Row */}
        <header className="app-header">
          <div className="app-title-group">
            <h1>{headerInfo.main}</h1>
            <p>{headerInfo.sub}</p>
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            {basket.length > 0 && (
              <div 
                className="badge badge-accent" 
                style={{ cursor: 'pointer', padding: '0.5rem 0.8rem', display: 'flex', gap: '0.4rem' }}
                onClick={() => setActiveTab('keywords')}
              >
                <span>Basket:</span>
                <strong>{basket.length} keywords</strong>
              </div>
            )}
            <button className="theme-toggle-btn" onClick={toggleTheme} title="Toggle Dark/Light Mode">
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
        </header>

        {/* View Routing Panels */}
        <div style={{ flex: 1 }}>
          {activeTab === 'overview' && (
            <StatsOverview setActiveTab={setActiveTab} />
          )}
          {activeTab === 'keywords' && (
            <KeywordStudio 
              basket={basket} 
              setBasket={setBasket} 
              setActiveTab={setActiveTab} 
              setSeoSettings={setSeoSettings} 
            />
          )}
          {activeTab === 'blueprint' && (
            <StructureBlueprint 
              basket={basket} 
              seoSettings={seoSettings} 
              setSeoSettings={setSeoSettings} 
              setActiveTab={setActiveTab} 
              setContentText={setContentText} 
            />
          )}
          {activeTab === 'writer' && (
            <BlogWriter 
              contentText={contentText} 
              setContentText={setContentText} 
              seoSettings={seoSettings} 
              setSeoSettings={setSeoSettings} 
              setActiveTab={setActiveTab} 
            />
          )}
          {activeTab === 'wordpress' && (
            <WordPressSuite 
              contentText={contentText} 
              seoSettings={seoSettings} 
            />
          )}
          {activeTab === 'planner' && (
            <ClusterPlanner />
          )}
          {activeTab === 'samples' && (
            <SampleLibrary 
              setContentText={setContentText} 
              setSeoSettings={setSeoSettings} 
              setActiveTab={setActiveTab} 
            />
          )}
        </div>

      </main>
    </div>
  );
}
