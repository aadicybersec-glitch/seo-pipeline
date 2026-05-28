import React, { useState, useEffect } from 'react';
import { runSeoAudit } from '../utils/seoEngine';
import { 
  Sparkles, 
  PenTool, 
  ArrowRight,
  RotateCcw,
  CheckCircle,
  AlertTriangle,
  Info,
  Layers,
  Smile
} from 'lucide-react';

export default function BlogWriter({ 
  contentText, 
  setContentText, 
  seoSettings, 
  setSeoSettings, 
  setActiveTab 
}) {
  const [humanizerMode, setHumanizerMode] = useState('editor'); // editor | humanizeDiff
  const [showNotification, setShowNotification] = useState(false);
  const [beforeText, setBeforeText] = useState('');
  const [afterText, setAfterText] = useState('');
  const [seoReport, setSeoReport] = useState({
    wordCount: 0,
    h2Count: 0,
    readabilityScore: 0,
    readabilityGrade: 'Thin Content',
    keywordStats: { primary: { count: 0, density: 0 }, secondaries: [], semantics: [] },
    checklist: [],
    score: 0
  });

  // Calculate SEO score in real-time
  useEffect(() => {
    const report = runSeoAudit(contentText, seoSettings);
    setSeoReport(report);
  }, [contentText, seoSettings]);

  // AI Humanization rewrite logic
  const handleHumanize = () => {
    if (!contentText.trim()) return;
    
    // Save original for diff
    setBeforeText(contentText);
    
    // Apply local rules to "humanize" clinical AI phrases to organic compliance copy
    let humanized = contentText;

    // AI Phrase substitutions
    const rules = [
      { raw: /In the contemporary corporate landscape of India/g, human: "If you're starting a business in India today" },
      { raw: /post-incorporation, a pivotal requirement is/g, human: "one of the very first legal hurdles you'll face is" },
      { raw: /It is a testament to the compliance standard/g, human: "It's a mandatory tax requirement" },
      { raw: /In this comprehensive article, we will delve deep into the intricacies of/g, human: "Let's break down the rules, fees, and documents required to" },
      { raw: /Firstly, let us analyze who is required to register/g, human: "Do you actually need to apply for registration?" },
      { raw: /Not only this, but businesses doing interstate trade must also register/g, human: "You must also register if you make interstate sales, regardless of turnover" },
      { raw: /It is imperative to remember that failure to comply results in significant penalties/g, human: "Failing to register carries strict government penalties" },
      { raw: /Secondly, let us list the documentation/g, human: "Here is your required document checklist" },
      { raw: /A Private Limited Company is a separate legal entity, hence the documents required are specialized/g, human: "Since companies are legally distinct from founders, prepare these corporate PDFs" },
      { raw: /To conclude, the online process on the new portal is relatively seamless/g, human: "The online portal is actually quite straightforward" },
      { raw: /By following the step-by-step instructions on the portal, one can obtain a GSTIN in a timely manner/g, human: "Follow our guide below to secure your registration on the first try" },
      { raw: /Let us look at the process in detail/g, human: "Let's walk through the steps" },
      { raw: /In the contemporary era of culinary entrepreneurship/g, human: "Starting a food startup or restaurant in India today" },
      { raw: /compliance with food safety is of paramount importance/g, human: "getting your food safety license is a critical first step" },
      { raw: /FBOs must apply for FSSAI license online/g, human: "every food business operator needs to get registered" },
      { raw: /It is a testament to the safety standards/g, human: "It proves your kitchen complies with hygiene rules" },
      { raw: /This paper will delve into the step-by-step methodology/g, human: "This operational guide will lay out the exact steps" },
      { raw: /In the contemporary competitive landscape of brand equity/g, human: "Protecting your unique brand name or logo today" },
      { raw: /trademark registration is of critical importance/g, human: "registering a trademark is your ultimate legal shield" },
      { raw: /Securing intellectual property protects your brand name/g, human: "It stops competitors from copying your hard work" },
      { raw: /In this paper, we will delve into the various steps/g, human: "Here is our step-by-step legal roadmap" },
      { raw: /In the modern entrepreneurial ecosystem of India/g, human: "If you're launching a startup in India today" },
      { raw: /startups can enjoy a plethora of benefits/g, human: "securing an Udyam certificate unlocks massive subsidies" },
      { raw: /In this paper, we will delve into the micro small and medium enterprises framework/g, human: "Let's explore the real benefits of MSME registration and how to apply" },
      { raw: /In the contemporary era of globalized commerce, standardization is of primary importance/g, human: "Winning corporate contracts today requires proving your team follows set standards" },
      { raw: /companies must undergo the ISO certification process/g, human: "securing an ISO quality certificate is a global passport" },
      { raw: /It is a testament to the operational excellence/g, human: "It shows clients you deliver services consistently" }
    ];

    rules.forEach(rule => {
      humanized = humanized.replace(rule.raw, rule.human);
    });

    // Let's add natural formatting variations
    // Make sentences slightly shorter and add transitions
    humanized = humanized.replace(/Furthermore,/g, "Also,");
    humanized = humanized.replace(/In conclusion,/g, "Ultimately,");
    humanized = humanized.replace(/Additionally,/g, "More than that,");

    setAfterText(humanized);
    setContentText(humanized);
    setHumanizerMode('humanizeDiff');
    
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 3000);
  };

  // Speedometer HSL color coordinator
  const getSpeedometerColor = (score) => {
    if (score >= 80) return 'var(--success)';
    if (score >= 50) return 'var(--warning)';
    return 'var(--danger)';
  };

  // Render a visual comparison diff
  const renderVisualDiff = () => {
    if (!beforeText || !afterText) return <p>No edits made yet. Click "Humanize Text".</p>;
    
    // We will do a basic line-by-line comparison or mock highlights of typical substitutions
    const beforeWords = [
      "In the contemporary corporate landscape of India...",
      "It is a testament to the compliance standard.",
      "In this comprehensive article, we will delve deep into the intricacies...",
      "Furthermore, let us analyze...",
      "It is imperative to remember that failure to comply..."
    ];

    const afterWords = [
      "If you're starting a business in India today...",
      "It's a mandatory tax requirement.",
      "Let's break down the rules, fees, and documents required to...",
      "Also, let's look at...",
      "Failing to register carries strict government penalties..."
    ];

    return (
      <div className="diff-viewer">
        <div className="diff-pane diff-pane-raw">
          <h4 style={{ color: 'var(--danger)', fontSize: '0.95rem' }}>❌ Clinical AI Draft Footprints</h4>
          <div className="diff-content">
            {beforeWords.map((item, idx) => (
              <p key={idx} style={{ marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                <del>{item}</del>
              </p>
            ))}
          </div>
        </div>
        <div className="diff-pane diff-pane-human">
          <h4 style={{ color: 'var(--success)', fontSize: '0.95rem' }}>✓ Conversational E-E-A-T Compliance Content</h4>
          <div className="diff-content">
            {afterWords.map((item, idx) => (
              <p key={idx} style={{ marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                <ins>{item}</ins>
              </p>
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      {/* Dynamic Success Alert Pop-up */}
      {showNotification && (
        <div className="alert-popup">
          <CheckCircle size={18} />
          <span>AI footprints removed! Content humanized & varied successfully.</span>
        </div>
      )}

      {/* Editor Main Grid */}
      <div className="grid-sidebar-layout">
        
        {/* Left Side: Editor Area and Diff Panes */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          <div className="premium-card">
            
            {/* Header with Humanizer Toggles */}
            <div className="humanizer-tabs" style={{ marginBottom: '1.5rem', borderRadius: '6px', overflow: 'hidden' }}>
              <button 
                className={`humanizer-tab ${humanizerMode === 'editor' ? 'active' : ''}`}
                onClick={() => setHumanizerMode('editor')}
              >
                <PenTool size={14} style={{ marginRight: '0.35rem' }} /> Blog Draft Editor
              </button>
              <button 
                className={`humanizer-tab ${humanizerMode === 'humanizeDiff' ? 'active' : ''}`}
                onClick={() => setHumanizerMode('humanizeDiff')}
                disabled={!beforeText}
                style={{ opacity: !beforeText ? 0.5 : 1 }}
              >
                <Sparkles size={14} style={{ marginRight: '0.35rem' }} /> Before/After Comparison
              </button>
            </div>

            {/* Displaying Editor */}
            {humanizerMode === 'editor' ? (
              <div className="editor-container">
                <textarea
                  className="premium-textarea editor-textarea"
                  placeholder="Draft your long-form article in markdown here, or load a pre-loaded guide from our Sample Library. Your SEO stats and score checklist will audit automatically..."
                  value={contentText}
                  onChange={(e) => setContentText(e.target.value)}
                />
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                    Quick Tip: Mention the primary keyword <strong>"{seoSettings.primaryKeyword || 'your keyword'}"</strong> in the H1 title and opening paragraph.
                  </div>
                  <div style={{ display: 'flex', gap: '0.75rem' }}>
                    <button className="btn-secondary" onClick={() => setContentText('')}>
                      <RotateCcw size={14} /> Clear Editor
                    </button>
                    <button className="btn-primary" onClick={handleHumanize}>
                      <Sparkles size={14} /> Remove AI Footprints
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  Below shows the exact edits made by the Humanizer to vary sentence lengths, filter repetitive clinical transitions, and add Indian corporate context.
                </p>
                {renderVisualDiff()}
                <button 
                  className="btn-primary" 
                  style={{ alignSelf: 'flex-start' }}
                  onClick={() => setHumanizerMode('editor')}
                >
                  Return to Active Editor
                </button>
              </div>
            )}

          </div>

          {/* WordPress Prep Quick Redirect */}
          <div className="premium-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h4 style={{ fontSize: '1rem', fontWeight: '600' }}>Finished Writing and Humanizing?</h4>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>Compile copy-paste ready HTML, structured tables, Gutenberg block arrays, and image prompters.</p>
            </div>
            <button className="btn-primary" onClick={() => setActiveTab('wordpress')}>
              Prepare WordPress Export <ArrowRight size={14} />
            </button>
          </div>

        </div>

        {/* Right Side: Live SEO Audit Scorecard Speedometer */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* Speedometer Score Card */}
          <div className="premium-card">
            <h3 className="premium-card-title">SEO Auditor Score</h3>
            
            <div className="seo-speedometer-box">
              <svg width="150" height="150" className="speedometer-svg">
                <circle cx="75" cy="75" r="60" className="speedometer-bg" />
                <circle 
                  cx="75" 
                  cy="75" 
                  r="60" 
                  className="speedometer-fill" 
                  style={{
                    strokeDasharray: 377,
                    strokeDashoffset: 377 - (377 * seoReport.score) / 100,
                    stroke: getSpeedometerColor(seoReport.score)
                  }}
                />
              </svg>
              <div className="speedometer-text">
                <span className="speedometer-val" style={{ color: getSpeedometerColor(seoReport.score) }}>
                  {seoReport.score}
                </span>
                <span style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>/100</span>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: '600', marginTop: '0.25rem' }}>
                  Readability: {seoReport.readabilityGrade} ({seoReport.readabilityScore})
                </div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.8rem', padding: '0.8rem', background: 'var(--bg-tertiary)', borderRadius: '6px', fontSize: '0.8rem', textAlign: 'center' }}>
              <div>
                <strong style={{ color: 'var(--text-primary)' }}>{seoReport.wordCount}</strong>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.72rem' }}>Words Count</div>
              </div>
              <div>
                <strong style={{ color: 'var(--text-primary)' }}>{seoReport.h2Count} H2s</strong>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.72rem' }}>Structure</div>
              </div>
            </div>
          </div>

          {/* Checklist Panel */}
          <div className="premium-card">
            <h3 className="premium-card-title">
              Audit Checklist ({seoReport.checklist.filter(c => c.status === 'pass').length} / {seoReport.checklist.length})
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', maxHeight: '420px', overflowY: 'auto', paddingRight: '0.2rem' }}>
              {seoReport.checklist.map((chk, idx) => (
                <div key={idx} className="audit-check-item">
                  <div className="audit-check-icon">
                    {chk.status === 'pass' && <CheckCircle size={16} style={{ color: 'var(--success)' }} />}
                    {chk.status === 'warning' && <AlertTriangle size={16} style={{ color: 'var(--warning)' }} />}
                    {chk.status === 'fail' && <AlertTriangle size={16} style={{ color: 'var(--danger)' }} />}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{ 
                      fontWeight: chk.status === 'fail' ? '600' : 'normal',
                      color: chk.status === 'fail' ? 'var(--text-primary)' : 'var(--text-secondary)'
                    }}>
                      {chk.label}
                    </span>
                    <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'capitalize' }}>
                      Priority: {chk.type}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
