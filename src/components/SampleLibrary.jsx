import React, { useState } from 'react';
import { sampleArticles } from '../data/sampleArticles';
import { 
  BookOpen, 
  ArrowUpRight, 
  Calendar, 
  FileText, 
  HelpCircle, 
  Code, 
  Copy, 
  Check, 
  CheckCircle,
  Eye,
  Settings
} from 'lucide-react';

export default function SampleLibrary({ setContentText, setSeoSettings, setActiveTab }) {
  const [selectedArticleId, setSelectedArticleId] = useState(1);
  const [viewMode, setViewMode] = useState('reading'); // reading | schema
  const [copied, setCopied] = useState(false);

  const activeArticle = sampleArticles.find(a => a.id === selectedArticleId) || sampleArticles[0];

  const loadIntoEditor = () => {
    // Populate editor texts
    setContentText(activeArticle.humanizedDraft);
    
    // Set SEO target settings
    setSeoSettings({
      title: activeArticle.title,
      metaDesc: activeArticle.metaDesc,
      slug: activeArticle.slug,
      primaryKeyword: activeArticle.primaryKeyword,
      secondaries: activeArticle.tags, // Use tags as secondaries
      semantics: ["compliance", "fees", "documents", "process", "portal", "registration"]
    });

    setActiveTab('writer');
  };

  const copySchema = () => {
    navigator.clipboard.writeText(JSON.stringify(activeArticle.faqSchema, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Quick markdown rendering replacement for visual layout
  const formatMarkdown = (text) => {
    if (!text) return '';
    let rendered = text;

    // Convert Headings
    rendered = rendered.replace(/^#\s+(.+)$/gm, '<h1 style="font-size:1.8rem; margin-top:2rem; margin-bottom:1rem; border-bottom:1px solid var(--border-color); padding-bottom:0.5rem; color:var(--text-primary);">$1</h1>');
    rendered = rendered.replace(/^##\s+(.+)$/gm, '<h2 style="font-size:1.4rem; margin-top:1.8rem; margin-bottom:0.8rem; color:var(--text-primary);">$1</h2>');
    rendered = rendered.replace(/^###\s+(.+)$/gm, '<h3 style="font-size:1.15rem; margin-top:1.5rem; margin-bottom:0.6rem; color:var(--text-primary);">$1</h3>');

    // Bold
    rendered = rendered.replace(/\*\*(.+?)\*\*/g, '<strong style="color:var(--text-primary); font-weight:600;">$1</strong>');

    // Bullet items
    rendered = rendered.replace(/^\*\s+(.+)$/gm, '<li style="margin-left:1.5rem; margin-bottom:0.5rem; color:var(--text-secondary);">$1</li>');

    // Callout boxes
    rendered = rendered.replace(/^>\s+\[!(NOTE|TIP|IMPORTANT|WARNING)\]\s*\n([\s\S]+?)(?=\n\n|\n$|$)/g, (match, type, content) => {
      const colors = {
        NOTE: 'var(--accent-primary)',
        TIP: 'var(--success)',
        IMPORTANT: 'var(--warning)',
        WARNING: 'var(--danger)'
      };
      return `<div style="border-left:4px solid ${colors[type]}; background:var(--bg-tertiary); padding:1rem; margin:1.5rem 0; border-radius:0 8px 8px 0;"><strong style="text-transform:uppercase; font-size:0.75rem; color:${colors[type]}; display:block; margin-bottom:0.25rem;">${type}</strong><p style="margin-bottom:0; color:var(--text-secondary);">${content.trim()}</p></div>`;
    });

    // Paragraph breaks
    rendered = rendered.split('\n\n').map(p => {
      if (p.trim().startsWith('<h') || p.trim().startsWith('<li') || p.trim().startsWith('<div') || p.trim().startsWith('<table')) {
        return p;
      }
      return `<p style="margin-bottom:1.2rem; color:var(--text-secondary); line-height:1.7;">${p.trim()}</p>`;
    }).join('\n');

    return rendered;
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      {/* Selector Accordion row */}
      <section className="grid-5" style={{ gap: '1rem' }}>
        {sampleArticles.map(a => (
          <button 
            key={a.id}
            className={`premium-card ${selectedArticleId === a.id ? 'active' : ''}`}
            onClick={() => { setSelectedArticleId(a.id); setViewMode('reading'); }}
            style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              gap: '0.4rem', 
              textAlign: 'left',
              cursor: 'pointer',
              borderColor: selectedArticleId === a.id ? 'var(--accent-primary)' : 'var(--border-color)',
              background: selectedArticleId === a.id ? 'var(--accent-glow)' : 'var(--glass-bg)'
            }}
          >
            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 'bold' }}>{a.category}</span>
            <span style={{ fontSize: '0.88rem', fontWeight: '600', color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', width: '100%' }}>
              {a.title.split(':')[0]}
            </span>
            <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{a.length}</span>
          </button>
        ))}
      </section>

      {/* Main Splits view */}
      <div className="grid-sidebar-layout">
        
        {/* Left Side: Text / Schema Reader */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          <div className="premium-card">
            
            {/* Nav header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button 
                  className={`btn-secondary ${viewMode === 'reading' ? 'active' : ''}`}
                  style={{ padding: '0.4rem 0.8rem', fontSize: '0.82rem', borderColor: viewMode === 'reading' ? 'var(--accent-primary)' : 'var(--border-color)' }}
                  onClick={() => setViewMode('reading')}
                >
                  <Eye size={14} /> View Article Draft
                </button>
                <button 
                  className={`btn-secondary ${viewMode === 'schema' ? 'active' : ''}`}
                  style={{ padding: '0.4rem 0.8rem', fontSize: '0.82rem', borderColor: viewMode === 'schema' ? 'var(--accent-primary)' : 'var(--border-color)' }}
                  onClick={() => setViewMode('schema')}
                >
                  <Code size={14} /> Inspect FAQ Schema
                </button>
              </div>

              <button 
                className="btn-primary" 
                onClick={loadIntoEditor}
              >
                Load Draft into Active Editor <ArrowUpRight size={14} />
              </button>
            </div>

            {/* Content view modes */}
            {viewMode === 'reading' ? (
              <article className="rendered-article-box">
                <div dangerouslySetInnerHTML={{ __html: formatMarkdown(activeArticle.humanizedDraft) }} />
              </article>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h4 style={{ fontSize: '1rem', fontWeight: '600' }}>Google Search Rich Snippet FAQ JSON-LD</h4>
                  <button className="btn-secondary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }} onClick={copySchema}>
                    {copied ? <Check size={14} style={{ color: 'var(--success)' }} /> : <Copy size={14} />} Copy Schema JSON
                  </button>
                </div>
                <div className="code-preview-block" style={{ maxHeight: '400px' }}>
                  {JSON.stringify(activeArticle.faqSchema, null, 2)}
                </div>
              </div>
            )}

          </div>

        </div>

        {/* Right Side: Article Metadata overview */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* Metadata Card */}
          <div className="premium-card">
            <h3 className="premium-card-title">SEO Audit Profile</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.85rem' }}>
              <div>
                <strong style={{ display: 'block', color: 'var(--text-muted)' }}>Target Primary Keyword</strong>
                <span style={{ fontSize: '1rem', fontWeight: '700', color: 'var(--accent-primary)' }}>{activeArticle.primaryKeyword}</span>
              </div>
              
              <div>
                <strong style={{ display: 'block', color: 'var(--text-muted)' }}>SEO Meta Title</strong>
                <p style={{ color: 'var(--text-primary)', marginTop: '0.2rem', fontWeight: '500' }}>{activeArticle.metaTitle}</p>
              </div>

              <div>
                <strong style={{ display: 'block', color: 'var(--text-muted)' }}>Meta Description</strong>
                <p style={{ color: 'var(--text-secondary)', marginTop: '0.2rem', lineHeight: '1.4' }}>{activeArticle.metaDesc}</p>
              </div>

              <div>
                <strong style={{ display: 'block', color: 'var(--text-muted)' }}>SEO Slug URL</strong>
                <code style={{ background: 'var(--bg-tertiary)', padding: '0.2rem 0.4rem', borderRadius: '4px', display: 'inline-block', marginTop: '0.2rem' }}>/{activeArticle.slug}</code>
              </div>

              <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '0.8rem' }}>
                <strong style={{ display: 'block', color: 'var(--text-muted)' }}>Semantic Focus Entities</strong>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginTop: '0.4rem' }}>
                  {activeArticle.tags.map(t => (
                    <span key={t} className="badge badge-accent" style={{ fontSize: '0.7rem' }}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* E-E-A-T Authority Factors */}
          <div className="premium-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            <h4 style={{ fontSize: '0.95rem', fontWeight: '600' }}>E-E-A-T Quality Signals</h4>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
              This draft is pre-optimized with core Google credibility guidelines:
            </p>
            <ul style={{ paddingLeft: '1.2rem', fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.4rem', lineHeight: '1.4' }}>
              <li><strong>Authoritative Backlinks:</strong> Connects to official sites ({activeArticle.externalLinks[0].replace('https://', '')}).</li>
              <li><strong>Expert Structure:</strong> Breaks down complex filings using clean, readable comparative tables.</li>
              <li><strong>Search Intent Alignment:</strong> Targets informational questions to capture Google's "People Also Ask" cards.</li>
            </ul>
          </div>

        </div>

      </div>

    </div>
  );
}
