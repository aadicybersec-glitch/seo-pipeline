import React, { useState } from 'react';
import { templatesData } from '../data/templatesData';
import { 
  Calendar, 
  Layers, 
  Map, 
  Plus, 
  CheckCircle, 
  Clock, 
  ChevronRight,
  TrendingUp,
  FileSpreadsheet
} from 'lucide-react';

export default function ClusterPlanner() {
  const [clusters, setClusters] = useState(templatesData.clusters);
  const [calendar, setCalendar] = useState(templatesData.calendar);

  // Status badge selector
  const getStatusBadge = (status) => {
    if (status === 'Sample Ready') return <span className="badge badge-success">Sample Ready</span>;
    if (status === 'Drafting') return <span className="badge badge-warning">Drafting</span>;
    return <span className="badge badge-accent">Planned</span>;
  };

  const exportClusterCsv = () => {
    let rows = [["Cluster Hub", "Content Tier", "Article Title", "Status", "Slug"]];
    
    clusters.forEach(c => {
      rows.push([c.title, "Pillar Page", c.pillar, "Planned", "pillar-page"]);
      c.supportings.forEach(s => {
        rows.push([c.title, "Supporting Post", s.title, s.status, s.slug]);
      });
    });

    let csvContent = "data:text/csv;charset=utf-8," 
      + rows.map(e => e.map(val => `"${val.toString().replace(/"/g, '""')}"`).join(",")).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `content_cluster_architecture.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      {/* Overview Card */}
      <section className="premium-card" style={{ padding: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: '600' }}>Topical Authority & Content Cluster Planner</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginTop: '0.2rem' }}>
              Strengthen search relevance by building semantic hubs (Pillars) and linking them to contextual sub-pages (Supporting posts).
            </p>
          </div>
          <button className="btn-primary" onClick={exportClusterCsv}>
            <FileSpreadsheet size={16} /> Export Cluster Blueprint
          </button>
        </div>
      </section>

      {/* Main Framework Splits */}
      <div className="grid-sidebar-layout">
        
        {/* Left Side: Interactive Hub Visual maps */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <h3 style={{ fontSize: '1.2rem', fontWeight: '600', fontFamily: 'var(--font-display)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Map size={18} style={{ color: 'var(--accent-primary)' }} /> Visual Cluster Topology
          </h3>

          <div className="cluster-map">
            {clusters.map((c) => (
              <div key={c.id} className="cluster-group">
                
                {/* Header */}
                <div className="cluster-header">
                  <h4 style={{ fontSize: '1.1rem', fontWeight: '600', color: 'var(--text-primary)' }}>
                    {c.title}
                  </h4>
                  <span className="badge badge-accent">
                    {c.supportings.length + 1} Pages Hub
                  </span>
                </div>

                {/* Pillar Page */}
                <div className="cluster-pillar">
                  <Layers size={16} />
                  <div>
                    <span style={{ fontSize: '0.72rem', color: 'var(--accent-primary)', textTransform: 'uppercase', display: 'block', fontWeight: 'bold' }}>Pillar Hub Page</span>
                    <span style={{ fontSize: '0.9rem' }}>{c.pillar}</span>
                  </div>
                </div>

                {/* Supporting children nodes */}
                <div className="cluster-children">
                  {c.supportings.map((s, idx) => (
                    <div key={idx} className="cluster-child-node">
                      <div>
                        <span style={{ display: 'block', fontWeight: '500' }}>{s.title}</span>
                        <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Tier: Supporting Post</span>
                      </div>
                      {getStatusBadge(s.status)}
                    </div>
                  ))}
                </div>

              </div>
            ))}
          </div>

        </div>

        {/* Right Side: Content Calendar Drops */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <h3 style={{ fontSize: '1.2rem', fontWeight: '600', fontFamily: 'var(--font-display)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Calendar size={18} style={{ color: 'var(--accent-primary)' }} /> Daily Content Pipeline
          </h3>

          <div className="premium-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.82rem', marginBottom: '0.5rem' }}>
              Schedule daily article drops to maintain fresh content crawling frequencies.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              {calendar.map((item, idx) => (
                <div key={idx} style={{ display: 'flex', gap: '0.75rem', padding: '0.8rem', background: 'var(--bg-tertiary)', borderRadius: '8px', border: '1px solid var(--border-color)', alignItems: 'center' }}>
                  <div style={{ padding: '0.4rem 0.6rem', background: 'var(--accent-glow)', color: 'var(--accent-primary)', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 'bold', minWidth: '55px', textAlign: 'center' }}>
                    {item.date}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-primary)' }}>{item.topic}</div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Cluster: {item.cluster}</div>
                  </div>
                  {item.status === 'Scheduled' && <CheckCircle size={14} style={{ color: 'var(--success)' }} />}
                  {item.status === 'Drafting' && <Clock size={14} style={{ color: 'var(--warning)' }} />}
                  {item.status === 'Planned' && <Clock size={14} style={{ color: 'var(--text-muted)' }} />}
                </div>
              ))}
            </div>

            <button className="btn-secondary" style={{ width: '100%', justifyContent: 'center', fontSize: '0.82rem', marginTop: '0.5rem' }}>
              <Plus size={14} /> Add Calendar Slot
            </button>
          </div>

          {/* Topical Hub Advice */}
          <div className="premium-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            <h4 style={{ fontSize: '0.95rem', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <TrendingUp size={16} style={{ color: 'var(--success)' }} />
              Topical Scaling Guidelines
            </h4>
            <ul style={{ paddingLeft: '1.2rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: '1.5', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <li>Link supporting posts to the primary pillar post using exact keyword matching anchors.</li>
              <li>Always reference state-specific differences to target low-competition localized searches.</li>
              <li>Consistently update compliance portals (like SPICe+ / FoSCoS rules) to retain E-E-A-T indexes.</li>
            </ul>
          </div>

        </div>

      </div>

    </div>
  );
}
