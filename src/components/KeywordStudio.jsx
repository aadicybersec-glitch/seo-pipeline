import React, { useState } from 'react';
import { keywordsDatabase } from '../data/keywordsDatabase';
import { 
  Search, 
  Plus, 
  Trash2, 
  ArrowRight, 
  CheckCircle,
  HelpCircle,
  HelpCircle as FaqIcon,
  TrendingUp,
  BookmarkPlus
} from 'lucide-react';

export default function KeywordStudio({ basket, setBasket, setActiveTab, setSeoSettings }) {
  const topicsList = Object.keys(keywordsDatabase);
  const [selectedTopic, setSelectedTopic] = useState(topicsList[0]);
  const topicData = keywordsDatabase[selectedTopic];

  const addToBasket = (kw) => {
    if (!basket.includes(kw)) {
      setBasket([...basket, kw]);
    }
  };

  const removeFromBasket = (kw) => {
    setBasket(basket.filter(item => item !== kw));
  };

  const useBasketForBlueprint = () => {
    // Populate SEO settings in App.jsx parent
    setSeoSettings(prev => ({
      ...prev,
      primaryKeyword: topicData.primary.term,
      secondaries: topicData.secondaries.map(s => s.term),
      semantics: topicData.semantics.map(s => s.term)
    }));
    setActiveTab('blueprint');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      {/* Selector Area */}
      <section className="premium-card" style={{ padding: '1.5rem' }}>
        <div style={{ display: 'flex', gap: '1.2rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <label style={{ fontFamily: 'var(--font-display)', fontWeight: '600', fontSize: '1rem', color: 'var(--text-primary)' }}>
            Select Target Topic:
          </label>
          <select 
            className="premium-select" 
            style={{ maxWidth: '320px' }}
            value={selectedTopic}
            onChange={(e) => setSelectedTopic(e.target.value)}
          >
            {topicsList.map(t => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
            Loaded compliance data for <strong>{selectedTopic}</strong>
          </div>
        </div>
      </section>

      {/* Grid of Results */}
      <div className="grid-sidebar-layout">
        
        {/* Left Side: Keyword Details */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* Primary Keyword Hero Card */}
          <div className="premium-card" style={{ borderLeft: '4px solid var(--accent-primary)' }}>
            <h3 className="premium-card-title">
              <TrendingUp size={18} style={{ color: 'var(--accent-primary)' }} />
              Primary Search Term
            </h3>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
              <div>
                <span style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--text-primary)' }}>
                  {topicData.primary.term}
                </span>
                <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem', flexWrap: 'wrap' }}>
                  <span className="badge badge-accent">Vol: {topicData.primary.volume}</span>
                  <span className="badge badge-success">Intent: {topicData.primary.intent}</span>
                  <span className="badge badge-warning">Difficulty: {topicData.primary.difficulty}</span>
                </div>
              </div>
              <button 
                className="btn-primary" 
                style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}
                onClick={() => addToBasket(topicData.primary.term)}
              >
                <BookmarkPlus size={16} /> Add to Basket
              </button>
            </div>
            <div style={{ display: 'flex', gap: '1.5rem', marginTop: '1.2rem', padding: '0.8rem', background: 'var(--bg-tertiary)', borderRadius: '6px', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
              <div><strong>Suggested Word Count:</strong> {topicData.primary.length}</div>
              <div><strong>Topical Niche:</strong> {selectedTopic}</div>
            </div>
          </div>

          {/* Secondary & Semantic Tabulars */}
          <div className="premium-card">
            <h3 className="premium-card-title" style={{ marginBottom: '1.5rem' }}>
              Secondary Keywords (Search Intent Focused)
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              {topicData.secondaries.map((sec, idx) => (
                <div key={idx} className="keyword-item">
                  <div>
                    <span style={{ fontWeight: '500' }}>{sec.term}</span>
                    <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.25rem' }}>
                      <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Vol: {sec.volume}</span>
                      <span style={{ fontSize: '0.72rem', color: 'var(--accent-primary)', fontWeight: '600' }}>{sec.intent}</span>
                      <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Diff: {sec.difficulty}</span>
                    </div>
                  </div>
                  <button 
                    className="btn-secondary" 
                    style={{ padding: '0.35rem 0.6rem', fontSize: '0.75rem' }}
                    onClick={() => addToBasket(sec.term)}
                  >
                    <Plus size={12} /> Add
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Semantic (LSI) Keywords */}
          <div className="premium-card">
            <h3 className="premium-card-title">
              Semantic (LSI) & Contextual Keywords
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.2rem' }}>
              Sprinkle these throughout headings and paragraphs to establish high topical relevance under Google's Hummingbird algorithm.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '0.8rem' }}>
              {topicData.semantics.map((sem, idx) => (
                <div key={idx} className="keyword-item" style={{ padding: '0.6rem 0.8rem' }}>
                  <div style={{ fontSize: '0.88rem' }}>
                    <span style={{ fontWeight: '550' }}>{sem.term}</span>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>Vol: {sem.volume}</div>
                  </div>
                  <button 
                    className="btn-secondary" 
                    style={{ padding: '0.25rem 0.5rem', fontSize: '0.7rem' }}
                    onClick={() => addToBasket(sem.term)}
                  >
                    <Plus size={10} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Long Tail & competitor Headings */}
          <div className="premium-card">
            <h3 className="premium-card-title">Competitor Heading & Structural Ideas</h3>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', paddingLeft: '1.2rem', color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.5' }}>
              {topicData.competitorHeadings.map((head, idx) => (
                <li key={idx} style={{ marginBottom: '0.25rem' }}>
                  {head}
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Right Side: Long Tail Questions and Basket */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* Keyword Basket */}
          <div className="premium-card" style={{ borderColor: basket.length > 0 ? 'var(--accent-primary)' : 'var(--border-color)' }}>
            <h3 className="premium-card-title">
              Keyword Basket ({basket.length})
            </h3>
            {basket.length === 0 ? (
              <div style={{ padding: '1rem 0', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                Basket is empty. Select keywords from the list to build your collection.
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div className="keyword-basket-box">
                  {basket.map(item => (
                    <span key={item} className="basket-tag">
                      {item}
                      <button onClick={() => removeFromBasket(item)}>×</button>
                    </span>
                  ))}
                </div>
                <button 
                  className="btn-primary" 
                  style={{ width: '100%', justifyContent: 'center' }}
                  onClick={useBasketForBlueprint}
                >
                  Configure Outline Structure <ArrowRight size={16} />
                </button>
                <button 
                  className="btn-secondary" 
                  style={{ width: '100%', justifyContent: 'center', borderColor: 'var(--danger-glow)', color: 'var(--danger)' }}
                  onClick={() => setBasket([])}
                >
                  <Trash2 size={14} /> Clear Basket
                </button>
              </div>
            )}
          </div>

          {/* Long Tail Queries */}
          <div className="premium-card">
            <h3 className="premium-card-title">
              <FaqIcon size={18} style={{ color: 'var(--accent-primary)' }} />
              Long-Tail Search Intent
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.82rem', marginBottom: '1rem' }}>
              Perfect for target paragraph headings or schema FAQ questions.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              {topicData.longtails.map((lt, idx) => (
                <div key={idx} style={{ padding: '0.75rem', background: 'var(--bg-tertiary)', borderRadius: '6px', fontSize: '0.85rem' }}>
                  <div style={{ fontWeight: '600', color: 'var(--text-primary)' }}>{lt.term}</div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.35rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    <span>Vol: {lt.volume}</span>
                    <span style={{ color: 'var(--accent-primary)' }}>{lt.intent}</span>
                  </div>
                  <button 
                    className="btn-secondary" 
                    style={{ padding: '0.2rem 0.4rem', fontSize: '0.7rem', marginTop: '0.4rem', width: '100%', justifyContent: 'center' }}
                    onClick={() => addToBasket(lt.term)}
                  >
                    Add to Basket
                  </button>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
