import React from 'react';
import { 
  Sparkles, 
  Layers, 
  HelpCircle, 
  ArrowRight,
  RefreshCw,
  Link,
  DollarSign
} from 'lucide-react';

export default function StructureBlueprint({ basket, seoSettings, setSeoSettings, setActiveTab, setContentText }) {
  
  const handleTitleChange = (val) => {
    setSeoSettings(prev => ({ ...prev, title: val }));
  };

  const handleMetaDescChange = (val) => {
    setSeoSettings(prev => ({ ...prev, metaDesc: val }));
  };

  const handleSlugChange = (val) => {
    const formatted = val.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    setSeoSettings(prev => ({ ...prev, slug: formatted }));
  };

  // Live counter styling helper
  const getProgressColor = (current, min, max) => {
    if (current === 0) return 'var(--text-muted)';
    if (current >= min && current <= max) return 'var(--success)';
    return 'var(--warning)';
  };

  const autofillMetadata = () => {
    if (seoSettings.primaryKeyword) {
      const topic = seoSettings.primaryKeyword;
      const capTopic = topic.charAt(0).toUpperCase() + topic.slice(1);
      
      const sampleTitle = `${capTopic} in India: Step-by-Step Compliance Guide`;
      const sampleDesc = `Complete, legally updated guide on how to handle ${topic} in India. Learn about required documents, filing fees, portals, and post-compliance guidelines.`;
      const sampleSlug = topic.toLowerCase().replace(/[^a-z0-9]+/g, '-');

      setSeoSettings(prev => ({
        ...prev,
        title: sampleTitle,
        metaDesc: sampleDesc,
        slug: sampleSlug
      }));
    } else {
      // General fallbacks
      setSeoSettings(prev => ({
        ...prev,
        title: "Complete GST Registration Guide for Companies",
        metaDesc: "Step-by-step online registration guide. Learn about threshold turnover limits, mandatory documentation checklists, fees, and timelines.",
        slug: "gst-registration-company-guide"
      }));
    }
  };

  const exportToWriter = () => {
    // Generate a structural layout in Markdown to load in the writer
    const template = `# ${seoSettings.title || "Main Title of Your Article"}

Introduction paragraph introducing the core concepts. Make sure to mention the primary keyword "**${seoSettings.primaryKeyword || "primary keyword"}**" in this first 100 words.

---

## 1. What is ${seoSettings.primaryKeyword || "this compliance"}?
Detail the basic definitions, rules, and regulatory background of the subject here. Use conversational but professional language.

---

## 2. Who is Eligible for Registration?
List the conditions, threshold turnover limits, or compliance requirements. 
* Requirement A
* Requirement B

---

## 3. Documents Required Checklist
A clean, formatted table is highly recommended to improve readability and E-E-A-T.
| Category | Required Document | Remarks |
| :--- | :--- | :--- |
| **Identity Proof** | PAN & Aadhaar | Promoters |
| **Address Proof** | Electricity Bill / Rent NOC | Office Location |

---

## 4. Step-by-Step Registration Process Online
Provide clear, chronological guidelines.
1. **Step 1:** Logging into the portal.
2. **Step 2:** Form filling and document uploads.
3. **Step 3:** Digital signatures and e-verification.

---

## 5. Frequently Asked Questions (FAQs)
Detail answers for popular long-tail queries.
### Q: What is the renewal period?
A: Detail the validity and renewal instructions.

### Q: Are there penalties for late compliance?
A: Add regulatory context on penalty rates and consequences.
`;

    setContentText(template);
    setActiveTab('writer');
  };

  const titleLen = seoSettings.title.length;
  const descLen = seoSettings.metaDesc.length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      {/* Autofill / Configuration Trigger */}
      <section className="premium-card" style={{ padding: '1.25rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h3 style={{ fontSize: '1rem', fontWeight: '600' }}>Active Keywords Selected:</h3>
            <div style={{ display: 'flex', gap: '0.4rem', marginTop: '0.4rem', flexWrap: 'wrap' }}>
              <span className="badge badge-accent">Primary: {seoSettings.primaryKeyword || 'None'}</span>
              {basket.map((b, idx) => (
                <span key={idx} className="badge badge-success" style={{ fontSize: '0.7rem' }}>{b}</span>
              ))}
            </div>
          </div>
          <button className="btn-secondary" style={{ padding: '0.5rem 1.2rem', fontSize: '0.85rem' }} onClick={autofillMetadata}>
            <RefreshCw size={14} /> Autofill Blueprint
          </button>
        </div>
      </section>

      {/* Main Form Split */}
      <div className="grid-sidebar-layout">
        
        {/* Left Side: Outlining and Form Fields */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* SEO Snippet Card */}
          <div className="premium-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
            <h3 className="premium-card-title">
              Google Search Snippet Configurations
            </h3>

            {/* Title Field */}
            <div className="live-counter-group">
              <div className="live-counter-header" style={{ fontSize: '0.85rem' }}>
                <label style={{ fontWeight: '600' }}>SEO Page Title (H1 / title tag)</label>
                <span style={{ color: getProgressColor(titleLen, 50, 60), fontWeight: '600' }}>
                  {titleLen} / 60 characters
                </span>
              </div>
              <input 
                type="text" 
                className="premium-input" 
                placeholder="e.g., Complete Guide to GST Registration for Private Limited Company"
                value={seoSettings.title}
                onChange={(e) => handleTitleChange(e.target.value)}
              />
              <div className="live-counter-meter">
                <div 
                  className="live-counter-progress" 
                  style={{ 
                    width: `${Math.min(100, (titleLen / 60) * 100)}%`,
                    backgroundColor: getProgressColor(titleLen, 50, 60)
                  }}
                ></div>
              </div>
            </div>

            {/* Meta Description */}
            <div className="live-counter-group">
              <div className="live-counter-header" style={{ fontSize: '0.85rem' }}>
                <label style={{ fontWeight: '600' }}>Meta Description (Snippet Snippet)</label>
                <span style={{ color: getProgressColor(descLen, 130, 160), fontWeight: '600' }}>
                  {descLen} / 160 characters
                </span>
              </div>
              <textarea 
                className="premium-textarea" 
                placeholder="Summarize the article in 130-160 characters. Place primary and secondary keywords naturally to boost CTR."
                value={seoSettings.metaDesc}
                onChange={(e) => handleMetaDescChange(e.target.value)}
              />
              <div className="live-counter-meter">
                <div 
                  className="live-counter-progress" 
                  style={{ 
                    width: `${Math.min(100, (descLen / 160) * 100)}%`,
                    backgroundColor: getProgressColor(descLen, 130, 160)
                  }}
                ></div>
              </div>
            </div>

            {/* URL Slug */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <label style={{ fontSize: '0.85rem', fontWeight: '600' }}>Permaslug URL Structure</label>
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>mysite.com/blog/</span>
                <input 
                  type="text" 
                  className="premium-input" 
                  style={{ flex: 1 }}
                  placeholder="gst-registration-private-limited-company"
                  value={seoSettings.slug}
                  onChange={(e) => handleSlugChange(e.target.value)}
                />
              </div>
            </div>

          </div>

          {/* Heading Outliner Visual Card */}
          <div className="premium-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
            <h3 className="premium-card-title">
              <Layers size={18} style={{ color: 'var(--accent-primary)' }} />
              H2 / H3 Outline Blueprint
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
              Use structural subheadings to organize topics for E-E-A-T and secure Google's featured snippets.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', paddingLeft: '1rem', borderLeft: '2px solid var(--bg-tertiary)' }}>
              <div style={{ padding: '0.75rem', background: 'var(--bg-tertiary)', borderRadius: '6px', fontSize: '0.9rem', borderLeft: '3px solid var(--accent-primary)' }}>
                <strong>[H1]</strong> {seoSettings.title || "Pillar Headline"}
              </div>
              <div style={{ padding: '0.75rem', background: 'var(--bg-tertiary)', borderRadius: '6px', fontSize: '0.9rem', marginLeft: '1rem' }}>
                <strong>[H2]</strong> 1. Introduction and What is {seoSettings.primaryKeyword || "this topic"}
              </div>
              <div style={{ padding: '0.75rem', background: 'var(--bg-tertiary)', borderRadius: '6px', fontSize: '0.9rem', marginLeft: '1rem' }}>
                <strong>[H2]</strong> 2. Eligibility Requirements & Turnover Limits
              </div>
              <div style={{ padding: '0.75rem', background: 'var(--bg-tertiary)', borderRadius: '6px', fontSize: '0.9rem', marginLeft: '1rem' }}>
                <strong>[H2]</strong> 3. Complete Documents Checklist Table (E-E-A-T Proof)
              </div>
              <div style={{ padding: '0.75rem', background: 'var(--bg-tertiary)', borderRadius: '6px', fontSize: '0.9rem', marginLeft: '1rem' }}>
                <strong>[H2]</strong> 4. Step-by-Step Online Registration Filing Guide
              </div>
              <div style={{ padding: '0.75rem', background: 'var(--bg-tertiary)', borderRadius: '6px', fontSize: '0.9rem', marginLeft: '1rem' }}>
                <strong>[H2]</strong> 5. Frequently Asked Questions (FAQ) Section
              </div>
            </div>

            <button 
              className="btn-primary" 
              style={{ alignSelf: 'flex-start', marginTop: '1rem' }}
              onClick={exportToWriter}
            >
              Export Structure to Blog Writer <ArrowRight size={16} />
            </button>
          </div>

        </div>

        {/* Right Side: Linking Strategy and CTA Anchorings */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* E-E-A-T Internal & External Links */}
          <div className="premium-card">
            <h3 className="premium-card-title">
              <Link size={18} style={{ color: 'var(--accent-primary)' }} />
              Linking Architecture Strategy
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem', marginTop: '0.5rem' }}>
              <div>
                <span className="badge badge-accent" style={{ marginBottom: '0.4rem' }}>Internal Links (Topical Cluster)</span>
                <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
                  Link to these service pages within the article to pass link juice and improve conversion rates:
                </p>
                <ul style={{ paddingLeft: '1.2rem', fontSize: '0.82rem', marginTop: '0.4rem', color: 'var(--text-primary)' }}>
                  <li><code>/gst-compliance-filing</code> (Anchor: "GST filings")</li>
                  <li><code>/pricing</code> (Anchor: "professional registration packages")</li>
                  <li><code>/contact-us</code> (Anchor: "hire a compliance expert")</li>
                </ul>
              </div>

              <div>
                <span className="badge badge-success" style={{ marginBottom: '0.4rem' }}>External Authority Backings</span>
                <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
                  Reference official government portals to bolster academic authority under search evaluator guidelines:
                </p>
                <ul style={{ paddingLeft: '1.2rem', fontSize: '0.82rem', marginTop: '0.4rem', color: 'var(--text-primary)' }}>
                  <li>Ministry of Corporate Affairs (mca.gov.in)</li>
                  <li>Official GST Portal (gst.gov.in)</li>
                  <li>Intellectual Property Registry (ipindia.gov.in)</li>
                </ul>
              </div>
            </div>
          </div>

          {/* CTA & Lead Generation Suggestions */}
          <div className="premium-card">
            <h3 className="premium-card-title">
              <DollarSign size={18} style={{ color: 'var(--accent-primary)' }} />
              CTA Placement Rules
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.82rem', marginBottom: '0.8rem' }}>
              Ensure your informative traffic converts to business leads.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', fontSize: '0.82rem' }}>
              <div style={{ padding: '0.75rem', background: 'var(--bg-tertiary)', borderRadius: '6px' }}>
                <strong>🚀 Top-Fold Callout Box:</strong>
                <p style={{ color: 'var(--text-muted)', marginTop: '0.2rem' }}>"Short of time? Let our certified corporate experts file your registration for you. Pricing starts from just Rs. 1,499."</p>
              </div>
              <div style={{ padding: '0.75rem', background: 'var(--bg-tertiary)', borderRadius: '6px' }}>
                <strong>💼 Mid-Article Document Banner:</strong>
                <p style={{ color: 'var(--text-muted)', marginTop: '0.2rem' }}>Download-ready corporate document checklists and NOC templates requiring a name & email subscription.</p>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
