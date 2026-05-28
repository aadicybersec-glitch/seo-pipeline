import React from 'react';
import { 
  TrendingUp, 
  Layers, 
  FileText, 
  Sliders, 
  Compass, 
  Sparkles,
  ArrowRight
} from 'lucide-react';

export default function StatsOverview({ setActiveTab }) {
  const stats = [
    { label: 'Avg SEO Score', value: '94/100', change: '+3% this week', icon: TrendingUp, color: 'var(--success)', bg: 'var(--success-glow)' },
    { label: 'Total Words Scaffolded', value: '8,300', change: '5 samples preloaded', icon: FileText, color: 'var(--accent-primary)', bg: 'var(--accent-glow)' },
    { label: 'SEO Clusters Managed', value: '5 Pillars', change: '25 supporting articles', icon: Layers, color: 'var(--warning)', bg: 'var(--warning-glow)' },
    { label: 'Topical Authority Index', value: '88%', change: 'Excellent ranking probability', icon: Compass, color: 'var(--success)', bg: 'var(--success-glow)' }
  ];

  const categories = [
    { name: 'GST & Taxation Compliance', count: 92, progress: '92%' },
    { name: 'Intellectual Property & Trademark', count: 85, progress: '85%' },
    { name: 'FSSAI Food Safety Licensing', count: 78, progress: '78%' },
    { name: 'Business Incorporations & MSME', count: 96, progress: '96%' },
    { name: 'ISO Auditing Standards', count: 80, progress: '80%' }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Statistics Cards */}
      <section className="grid-4">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div key={idx} className="premium-card stat-card">
              <div className="stat-info">
                <h4>{stat.label}</h4>
                <p>{stat.value}</p>
                <span style={{ fontSize: '0.75rem', color: stat.color, fontWeight: '600' }}>
                  {stat.change}
                </span>
              </div>
              <div className="stat-icon-wrap" style={{ backgroundColor: stat.bg, color: stat.color }}>
                <Icon size={24} />
              </div>
            </div>
          );
        })}
      </section>

      {/* Grid of details */}
      <section className="grid-sidebar-layout">
        {/* Left Side: Pipeline Workflow Map */}
        <div className="premium-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <h2 className="premium-card-title">
            <Sparkles size={20} style={{ color: 'var(--accent-primary)' }} />
            SEO Content Production Workflow
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.6' }}>
            Our compliance content writing pipeline is designed to eliminate generic artificial footprints and deliver authoritative, E-E-A-T rich business guides. Follow the sequential steps:
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
              <div className="badge badge-accent" style={{ flexShrink: 0, width: '28px', height: '28px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.9rem' }}>1</div>
              <div>
                <h4 style={{ fontSize: '1rem', fontWeight: '600' }}>Step 1: Keyword Research & Basket Filtering</h4>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>Identify high-intent primary, secondary, and semantic LSI terms. Click them to add directly to your content builder basket.</p>
                <button className="btn-secondary" style={{ padding: '0.35rem 0.8rem', fontSize: '0.8rem', marginTop: '0.5rem' }} onClick={() => setActiveTab('keywords')}>Launch Keyword Studio <ArrowRight size={12} /></button>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
              <div className="badge badge-accent" style={{ flexShrink: 0, width: '28px', height: '28px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.9rem' }}>2</div>
              <div>
                <h4 style={{ fontSize: '1rem', fontWeight: '600' }}>Step 2: SEO Outline Structure Planning</h4>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>Configure SEO titles and meta descriptions with responsive character counters. Formulate optimal H2/H3 hierarchies, schema outlines, and CTA anchors.</p>
                <button className="btn-secondary" style={{ padding: '0.35rem 0.8rem', fontSize: '0.8rem', marginTop: '0.5rem' }} onClick={() => setActiveTab('blueprint')}>Design Structure <ArrowRight size={12} /></button>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
              <div className="badge badge-accent" style={{ flexShrink: 0, width: '28px', height: '28px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.9rem' }}>3</div>
              <div>
                <h4 style={{ fontSize: '1rem', fontWeight: '600' }}>Step 3: AI Humanizer & Real-Time Audit</h4>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>Compose or load compliance articles. Toggle the Humanizer to filter out clinical corporate repetition, vary sentences organically, and pass SEO score audits.</p>
                <button className="btn-secondary" style={{ padding: '0.35rem 0.8rem', fontSize: '0.8rem', marginTop: '0.5rem' }} onClick={() => setActiveTab('writer')}>Open Editor <ArrowRight size={12} /></button>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
              <div className="badge badge-accent" style={{ flexShrink: 0, width: '28px', height: '28px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.9rem' }}>4</div>
              <div>
                <h4 style={{ fontSize: '1rem', fontWeight: '600' }}>Step 4: WordPress Gutenberg Blocks Prep</h4>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>Compile copy-paste ready HTML, structured tables, and clean FAQ blocks. Generate featured image prompts (DALL-E) and ALT text catalogs.</p>
                <button className="btn-secondary" style={{ padding: '0.35rem 0.8rem', fontSize: '0.8rem', marginTop: '0.5rem' }} onClick={() => setActiveTab('wordpress')}>Prepare Publish <ArrowRight size={12} /></button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Topical Authority Meters */}
        <div className="premium-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
          <h2 className="premium-card-title">
            <Sliders size={20} style={{ color: 'var(--accent-primary)' }} />
            Topical Authority Score
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
            Build depth across compliance clusters to secure high Google trust indexes.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem', marginTop: '0.5rem' }}>
            {categories.map((cat, idx) => (
              <div key={idx} className="live-counter-group">
                <div className="live-counter-header" style={{ fontSize: '0.85rem' }}>
                  <span style={{ fontWeight: '500' }}>{cat.name}</span>
                  <span style={{ color: 'var(--accent-primary)', fontWeight: '600' }}>{cat.progress}</span>
                </div>
                <div className="live-counter-meter">
                  <div 
                    className="live-counter-progress" 
                    style={{ 
                      width: cat.progress, 
                      backgroundColor: idx % 2 === 0 ? 'var(--accent-primary)' : 'var(--success)' 
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ padding: '1rem', background: 'var(--bg-tertiary)', borderRadius: '8px', border: '1px solid var(--border-color)', marginTop: '0.5rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
            <strong>💡 E-E-A-T Recommendation:</strong> GST & Incorporation clusters are highly saturated. Anchor these topics with state-level localized sub-articles to establish initial topical dominance.
          </div>
        </div>
      </section>
    </div>
  );
}
