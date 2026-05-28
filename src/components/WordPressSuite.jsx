import React, { useState } from 'react';
import { 
  Copy, 
  Check, 
  FileCode, 
  Image, 
  Tag, 
  Download, 
  Share2, 
  CheckCircle,
  FileSpreadsheet
} from 'lucide-react';

export default function WordPressSuite({ contentText, seoSettings }) {
  const [copiedSection, setCopiedSection] = useState('');
  const [showAlert, setShowAlert] = useState(false);
  const [alertMsg, setAlertMsg] = useState('');

  const triggerCopyAlert = (sectionName) => {
    setCopiedSection(sectionName);
    setAlertMsg(`${sectionName} copied to clipboard!`);
    setShowAlert(true);
    setTimeout(() => {
      setCopiedSection('');
      setShowAlert(false);
    }, 2500);
  };

  const copyToClipboard = (text, name) => {
    navigator.clipboard.writeText(text);
    triggerCopyAlert(name);
  };

  // Convert markdown to clean, basic HTML
  const getCompiledHtml = () => {
    if (!contentText) return "<!-- Editor is empty. Please write or load a draft. -->";
    
    let html = contentText;

    // Convert Headings
    html = html.replace(/^#\s+(.+)$/gm, '<h1>$1</h1>');
    html = html.replace(/^##\s+(.+)$/gm, '<h2>$1</h2>');
    html = html.replace(/^###\s+(.+)$/gm, '<h3>$1</h3>');

    // Convert Bold
    html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

    // Convert Blockquotes
    html = html.replace(/^>\s+\[!(NOTE|TIP|IMPORTANT|WARNING)\]\s*\n([\s\S]+?)(?=\n\n|\n$|$)/g, (match, type, content) => {
      return `<blockquote class="compliance-callout callout-${type.toLowerCase()}"><p>${content.trim()}</p></blockquote>`;
    });

    // Convert lists
    html = html.replace(/^\*\s+(.+)$/gm, '<li>$1</li>');
    html = html.replace(/^\d\.\s+(.+)$/gm, '<li>$1</li>');
    
    // Quick wrap of lists
    html = html.replace(/(<li>.+<\/li>)/g, '<ul>$1</ul>');
    html = html.replace(/<\/ul>\n<ul>/g, '\n');

    // Convert Paragraphs (anything that doesn't start with h1-h3, li, ul, blockquote, table)
    html = html.replace(/^(?!<h|<li|<ul|<blockquote|<\/ul|<table|<tr|<td|<th)(.+)$/gm, '<p>$1</p>');

    return `<!-- WordPress Custom Gutenberg HTML Draft -->\n` + html;
  };

  // Generate Gutenberg FAQ blocks
  const getFaqGutenberg = () => {
    const defaultFaq = `<!-- Gutenberg FAQ Schema Block -->
<div class="wp-block-yoast-faq-block faq-compliance-block">
  <div class="schema-faq-section" id="faq-section">
    <div class="schema-faq-question" style="font-weight:600; font-size:1.1rem; margin-top:1.2rem;">
      Is ${seoSettings.primaryKeyword || "this registration"} mandatory?
    </div>
    <div class="schema-faq-answer" style="color:var(--text-secondary); margin-top:0.4rem;">
      Yes, it is legally mandatory in India if your aggregate turnover exceeds the prescribed threshold limits.
    </div>
  </div>
</div>`;
    return defaultFaq;
  };

  // OpenGraph & Meta Tags Suite
  const getMetaTagsCode = () => {
    return `<!-- Search Engine Optimization Meta Tag Suite -->
<title>${seoSettings.title || "Compliance Guide"}</title>
<meta name="description" content="${seoSettings.metaDesc || "Step by step compliance article."}">
<link rel="canonical" href="https://mysite.com/blog/${seoSettings.slug || "slug"}">

<!-- OpenGraph Protocol Meta Tags (Social Media CTR) -->
<meta property="og:locale" content="en_IN">
<meta property="og:type" content="article">
<meta property="og:title" content="${seoSettings.title || "Compliance Guide"}">
<meta property="og:description" content="${seoSettings.metaDesc || "Step by step compliance article."}">
<meta property="og:url" content="https://mysite.com/blog/${seoSettings.slug || "slug"}">
<meta property="og:site_name" content="Legal Compliance Hub">
<meta property="og:image" content="https://mysite.com/assets/img/compliance/${seoSettings.slug || "slug"}.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">`;
  };

  // CSV Generator for Content Calendars
  const downloadCsv = () => {
    const rows = [
      ["Title", "SEO Slug", "Primary Keyword", "Meta Description", "Status", "Word Count"],
      [
        seoSettings.title || "GST Registration Guide",
        seoSettings.slug || "gst-registration",
        seoSettings.primaryKeyword || "GST registration online",
        seoSettings.metaDesc || "Complete registration guide",
        "Ready to Publish",
        contentText ? contentText.split(/\s+/).length : 0
      ]
    ];

    let csvContent = "data:text/csv;charset=utf-8," 
      + rows.map(e => e.map(val => `"${val.toString().replace(/"/g, '""')}"`).join(",")).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `seo_pipeline_${seoSettings.slug || "draft"}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      {/* Alert popup */}
      {showAlert && (
        <div className="alert-popup">
          <CheckCircle size={18} />
          <span>{alertMsg}</span>
        </div>
      )}

      {/* Primary Panels splits */}
      <div className="grid-sidebar-layout">
        
        {/* Left Side: Compiled Codes */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* Gutenberg HTML Code */}
          <div className="premium-card wordpress-copy-panel">
            <div className="copy-block-header">
              <h3 className="premium-card-title" style={{ marginBottom: 0, borderBottom: 'none', paddingBottom: 0 }}>
                <FileCode size={18} style={{ color: 'var(--accent-primary)' }} />
                WordPress Gutenberg-Ready HTML
              </h3>
              <button 
                className="btn-secondary" 
                style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}
                onClick={() => copyToClipboard(getCompiledHtml(), 'Gutenberg HTML')}
              >
                {copiedSection === 'Gutenberg HTML' ? <Check size={14} /> : <Copy size={14} />} Copy Code
              </button>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.82rem' }}>
              Copy this clean, styled HTML directly into your WordPress Custom HTML blocks or classic editor code pane.
            </p>
            <div className="code-preview-block">
              {getCompiledHtml()}
            </div>
          </div>

          {/* Gutenberg FAQ Schema Block */}
          <div className="premium-card wordpress-copy-panel">
            <div className="copy-block-header">
              <h3 className="premium-card-title" style={{ marginBottom: 0, borderBottom: 'none', paddingBottom: 0 }}>
                <FileCode size={18} style={{ color: 'var(--success)' }} />
                Structured Gutenberg FAQ Block
              </h3>
              <button 
                className="btn-secondary" 
                style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}
                onClick={() => copyToClipboard(getFaqGutenberg(), 'FAQ Block')}
              >
                {copiedSection === 'FAQ Block' ? <Check size={14} /> : <Copy size={14} />} Copy Code
              </button>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.82rem' }}>
              Pre-integrated FAQ element with JSON-LD formatting to capture organic "People Also Ask" questions.
            </p>
            <div className="code-preview-block">
              {getFaqGutenberg()}
            </div>
          </div>

          {/* SEO and Social Meta tags Code */}
          <div className="premium-card wordpress-copy-panel">
            <div className="copy-block-header">
              <h3 className="premium-card-title" style={{ marginBottom: 0, borderBottom: 'none', paddingBottom: 0 }}>
                <Share2 size={18} style={{ color: 'var(--warning)' }} />
                SEO Header & OpenGraph Meta Tags
              </h3>
              <button 
                className="btn-secondary" 
                style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}
                onClick={() => copyToClipboard(getMetaTagsCode(), 'Meta Suite')}
              >
                {copiedSection === 'Meta Suite' ? <Check size={14} /> : <Copy size={14} />} Copy Code
              </button>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.82rem' }}>
              Add these into your header template or SEO plugin custom fields to optimize search crawls and WhatsApp/LinkedIn link card graphics.
            </p>
            <div className="code-preview-block">
              {getMetaTagsCode()}
            </div>
          </div>

        </div>

        {/* Right Side: Media Suite and CSV Downloads */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* Featured Image prompts & ALT suggestions */}
          <div className="premium-card">
            <h3 className="premium-card-title">
              <Image size={18} style={{ color: 'var(--accent-primary)' }} />
              DALL-E Featured Image Suite
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem', marginTop: '0.5rem' }}>
              <div>
                <span className="badge badge-accent" style={{ marginBottom: '0.4rem' }}>Featured Image Prompt</span>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-primary)', lineHeight: '1.4', background: 'var(--bg-tertiary)', padding: '0.6rem', borderRadius: '6px', border: '1px solid var(--border-color)' }}>
                  "Minimalist professional 3D vector illustration of an Indian business workplace showing modern laptops, corporate compliance documents, Indian national tax symbol colors, sleek wooden accents, bright studio lighting, photorealistic 8k render, aspect ratio 16:9"
                </p>
              </div>

              <div>
                <span className="badge badge-success" style={{ marginBottom: '0.4rem' }}>Descriptive ALT Text</span>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-primary)', lineHeight: '1.4', background: 'var(--bg-tertiary)', padding: '0.6rem', borderRadius: '6px', border: '1px solid var(--border-color)' }}>
                  "Complete online step-by-step ${seoSettings.primaryKeyword || "compliance"} certificate registration process guide for Indian startups and corporations."
                </p>
              </div>

              <div>
                <span className="badge badge-warning" style={{ marginBottom: '0.4rem' }}>Categorization Suggestions</span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.25rem' }}>
                  <span className="badge badge-accent" style={{ fontSize: '0.7rem' }}>Category: Business Compliance</span>
                  <span className="badge badge-success" style={{ fontSize: '0.7rem' }}>Tag: GSTIN Filing</span>
                  <span className="badge badge-warning" style={{ fontSize: '0.7rem' }}>Tag: Legal Service</span>
                </div>
              </div>
            </div>
          </div>

          {/* Export Workflows */}
          <div className="premium-card">
            <h3 className="premium-card-title">Pipeline Integration</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.82rem', marginBottom: '1rem' }}>
              Download pre-compiled pipelines to automate tracking in Notion or Google Sheets.
            </p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <button 
                className="btn-primary" 
                style={{ width: '100%', justifyContent: 'center' }}
                onClick={downloadCsv}
              >
                <FileSpreadsheet size={16} /> Export Notion CSV Template
              </button>
              <div style={{ padding: '0.75rem', background: 'var(--bg-tertiary)', borderRadius: '6px', fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: '1.4', border: '1px solid var(--border-color)' }}>
                <strong>🚀 Automation Hook:</strong> Import the downloaded CSV into your Google Sheets workspace to auto-fill content trackers and trigger Zapier publishing calendars.
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
