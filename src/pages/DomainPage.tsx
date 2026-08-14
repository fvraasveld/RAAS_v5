import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import ChordBackground from '../components/common/ChordBackground';
import { DOMAINS, getDomain } from '../data/domains';

type Tab = 'foundation' | 'growth' | 'practice' | 'thinking';

const TABS: { key: Tab; label: string; num: string }[] = [
  { key: 'foundation', label: 'Foundation', num: '01' },
  { key: 'growth',     label: 'My Growth',  num: '02' },
  { key: 'practice',  label: 'Practice',    num: '03' },
  { key: 'thinking',       label: 'Our Thinking',num: '04' },
];

const DomainPage: React.FC = () => {
  const { key } = useParams<{ key: string }>();
  const [activeTab, setActiveTab] = useState<Tab>('foundation');
  const domain = getDomain(key || '');

  if (!domain) return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '1.5rem' }}>
      <h2>Domain not found</h2>
      <Link to="/" className="btn btn--primary">← Back Home</Link>
    </div>
  );

  const idx = DOMAINS.findIndex(d => d.key === domain.key);
  const prev = DOMAINS[(idx - 1 + DOMAINS.length) % DOMAINS.length];
  const next = DOMAINS[(idx + 1) % DOMAINS.length];

  const tabContent: Record<Tab, string> = {
    foundation: domain.foundation,
    growth:     domain.myGrowth,
    practice:   domain.practice,
    thinking: domain.ourThinking,
  };

  const comingSoonTabs: Tab[] = ['growth', 'practice'];

  return (
    <div style={{ minHeight: '100vh' }}>

      {/* ── HERO ── */}
      <section style={{ position: 'relative', paddingTop: 'var(--nav-h)', paddingBottom: '5rem', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(ellipse 80% 60% at 15% 60%, rgba(${domain.colorRgb},0.08) 0%, transparent 65%), var(--s0)` }} />
        <ChordBackground opacity={0.5} />

        <div className="container" style={{ position: 'relative', zIndex: 1, paddingTop: '3.5rem' }}>
          {/* Breadcrumb */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2.5rem', fontSize: '0.8125rem', color: 'var(--t-muted)' }}>
            <Link to="/" style={{ color: 'var(--t-muted)', transition: 'color var(--t-fast) var(--ease)' }} onMouseEnter={e => (e.target as HTMLElement).style.color = 'var(--t-primary)'} onMouseLeave={e => (e.target as HTMLElement).style.color = 'var(--t-muted)'}>RAAS</Link>
            <span style={{ opacity: 0.4 }}>›</span>
            <span style={{ color: domain.color }}>{domain.title}</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '3rem', alignItems: 'start' }} className="hero-grid">
            <div>
              {/* Verb badge */}
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.375rem 0.875rem', borderRadius: 100, background: `rgba(${domain.colorRgb},0.1)`, border: `1px solid rgba(${domain.colorRgb},0.2)`, marginBottom: '1.5rem' }}>
                <span style={{ width: 5, height: 5, borderRadius: '50%', background: domain.color, display: 'block' }} />
                <span style={{ fontFamily: 'Sora', fontSize: '0.6875rem', fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', color: domain.color }}>{domain.verb}</span>
              </div>

              <h1 style={{ fontSize: 'clamp(3rem,6vw,5.5rem)', letterSpacing: '-0.035em', lineHeight: 1.0, color: 'var(--t-bright)', marginBottom: '0.75rem' }}>{domain.title}</h1>
              <p style={{ fontSize: '1.0625rem', color: domain.color, marginBottom: '1.5rem', fontStyle: 'italic', fontFamily: 'Sora', fontWeight: 300 }}>{domain.relationship}</p>
              <p style={{ fontSize: '1.0625rem', color: 'var(--t-secondary)', lineHeight: 1.78, maxWidth: 580 }}>{domain.description}</p>
            </div>

            {/* Subdomains list */}
            <div style={{ background: 'var(--s2)', border: '1px solid var(--b1)', borderRadius: 'var(--r-lg)', padding: '1.5rem', minWidth: 240 }} className="subdomain-card">
              <p style={{ fontFamily: 'Sora', fontSize: '0.6875rem', fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--t-muted)', marginBottom: '1rem' }}>Areas within {domain.title}</p>
              {domain.subdomains.map((s, i) => (
                <div key={s.name} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', padding: '0.625rem 0', borderBottom: i < domain.subdomains.length - 1 ? '1px solid var(--b1)' : 'none' }}>
                  <span style={{ width: 5, height: 5, borderRadius: '50%', background: domain.color, marginTop: '0.45rem', flexShrink: 0 }} />
                  <div>
                    <p style={{ fontFamily: 'Sora', fontWeight: 500, fontSize: '0.875rem', color: 'var(--t-primary)' }}>{s.name}</p>
                    <p style={{ fontSize: '0.75rem', color: 'var(--t-muted)', marginTop: '0.125rem' }}>{s.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FOUR TABS ── */}
      <section style={{ borderTop: '1px solid var(--b1)', background: 'var(--s1)' }}>
        {/* Tab bar */}
        <div className="container">
          <div style={{ display: 'flex', borderBottom: '1px solid var(--b1)', overflowX: 'auto' }}>
            {TABS.map(t => (
              <button key={t.key} onClick={() => setActiveTab(t.key)} style={{
                padding: '1.25rem 1.5rem',
                fontFamily: 'Sora', fontSize: '0.875rem', fontWeight: 600,
                color: activeTab === t.key ? domain.color : 'var(--t-muted)',
                borderBottom: `2px solid ${activeTab === t.key ? domain.color : 'transparent'}`,
                background: 'none', cursor: 'pointer',
                transition: 'all var(--t-fast) var(--ease)',
                whiteSpace: 'nowrap', flexShrink: 0, marginBottom: '-1px',
              }}
              onMouseEnter={e => { if (activeTab !== t.key) (e.currentTarget as HTMLElement).style.color = 'var(--t-secondary)'; }}
              onMouseLeave={e => { if (activeTab !== t.key) (e.currentTarget as HTMLElement).style.color = 'var(--t-muted)'; }}
              >
                <span style={{ opacity: 0.5, marginRight: '0.5rem', fontSize: '0.6875rem' }}>{t.num}</span>
                {t.label}
                {comingSoonTabs.includes(t.key) && (
                  <span style={{ marginLeft: '0.5rem', fontSize: '0.5625rem', padding: '0.125rem 0.375rem', borderRadius: 100, background: 'rgba(96,165,250,0.1)', color: 'var(--blue-lt)', letterSpacing: '0.06em' }}>SOON</span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Tab content */}
        <div className="container" style={{ padding: '3rem 2rem 5rem' }}>
          {activeTab === 'foundation' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'start' }} className="two-col">
              <div>
                <p className="eyebrow" style={{ marginBottom: '1rem', color: domain.color }}>Foundation</p>
                <h2 style={{ fontSize: 'clamp(1.5rem,2.5vw,2rem)', marginBottom: '1.25rem' }}>What we know.</h2>
                <p style={{ color: 'var(--t-secondary)', lineHeight: 1.8, fontSize: '1rem' }}>{domain.foundation}</p>
              </div>
              <div style={{ background: 'var(--s2)', border: `1px solid rgba(${domain.colorRgb},0.15)`, borderRadius: 'var(--r-lg)', padding: '2rem' }}>
                <p style={{ fontFamily: 'Sora', fontWeight: 600, fontSize: '0.875rem', color: domain.color, marginBottom: '1.25rem', letterSpacing: '-0.01em' }}>Our philosophy on {domain.title}</p>
                <p style={{ color: 'var(--t-secondary)', lineHeight: 1.8, fontSize: '0.9375rem', fontStyle: 'italic' }}>"{domain.philosophy}"</p>
              </div>
            </div>
          )}

          {activeTab === 'growth' && (
            <div style={{ textAlign: 'center', padding: '4rem 0' }}>
              <div style={{ width: 64, height: 64, borderRadius: 'var(--r-lg)', background: `rgba(${domain.colorRgb},0.1)`, border: `1px solid rgba(${domain.colorRgb},0.2)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.75rem', margin: '0 auto 1.5rem' }}>◑</div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '0.875rem' }}>My Growth is coming.</h3>
              <p style={{ color: 'var(--t-secondary)', fontSize: '1rem', lineHeight: 1.75, maxWidth: 480, margin: '0 auto 2rem' }}>{domain.myGrowth}</p>
              <Link to="/coach" className="btn btn--primary">Track your growth via RAAS Coach →</Link>
            </div>
          )}

          {activeTab === 'practice' && (
            <div style={{ textAlign: 'center', padding: '4rem 0' }}>
              <div style={{ width: 64, height: 64, borderRadius: 'var(--r-lg)', background: `rgba(${domain.colorRgb},0.1)`, border: `1px solid rgba(${domain.colorRgb},0.2)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.75rem', margin: '0 auto 1.5rem' }}>◆</div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '0.875rem' }}>Practice protocols coming soon.</h3>
              <p style={{ color: 'var(--t-secondary)', fontSize: '1rem', lineHeight: 1.75, maxWidth: 480, margin: '0 auto 2rem' }}>{domain.practice}</p>
              <Link to="/coach" className="btn btn--primary">Get personalized guidance now →</Link>
            </div>
          )}

          {activeTab === 'thinking' && (
            <div style={{ maxWidth: 680 }}>
              <p className="eyebrow" style={{ marginBottom: '1rem', color: domain.color }}>Our Thinking</p>
              <h2 style={{ fontSize: 'clamp(1.5rem,2.5vw,2rem)', marginBottom: '1.25rem' }}>Our current thinking.</h2>
              <p style={{ color: 'var(--t-secondary)', lineHeight: 1.8, fontSize: '1rem', marginBottom: '2.5rem' }}>{domain.ourThinking}</p>
              <div style={{ padding: '1.5rem 2rem', borderRadius: 'var(--r-lg)', border: '1px solid var(--b1)', background: 'var(--s2)' }}>
                <p style={{ fontFamily: 'Sora', fontWeight: 600, fontSize: '0.875rem', color: 'var(--t-secondary)', marginBottom: '0.5rem' }}>This section is evolving.</p>
                <p style={{ fontSize: '0.875rem', color: 'var(--t-muted)', lineHeight: 1.7 }}>We will share essays, research summaries, honest takes, and open questions from the RAAS team. Not a blog. Not PR. Just real thinking.</p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ── PREV / NEXT ── */}
      <div style={{ borderTop: '1px solid var(--b1)', padding: '2.5rem 0' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
          <Link to={`/domain/${prev.key}`} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem 1.25rem', borderRadius: 'var(--r-lg)', border: '1px solid var(--b1)', background: 'var(--s2)', color: 'var(--t-secondary)', transition: 'all var(--t-fast) var(--ease)', flex: 1, maxWidth: 220, minWidth: 150 }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = prev.color; e.currentTarget.style.transform = 'translateX(-3px)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--b1)'; e.currentTarget.style.transform = 'none'; }}
          >
            <span style={{ color: prev.color }}>←</span>
            <div><p style={{ fontSize: '0.625rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--t-muted)' }}>Previous</p><p style={{ fontFamily: 'Sora', fontWeight: 600, fontSize: '0.9375rem', color: 'var(--t-primary)' }}>{prev.title}</p></div>
          </Link>
          <Link to="/" className="btn btn--ghost btn--sm">All domains</Link>
          <Link to={`/domain/${next.key}`} style={{ display: 'flex', alignItems: 'center', flexDirection: 'row-reverse', gap: '1rem', padding: '1rem 1.25rem', borderRadius: 'var(--r-lg)', border: '1px solid var(--b1)', background: 'var(--s2)', color: 'var(--t-secondary)', transition: 'all var(--t-fast) var(--ease)', flex: 1, maxWidth: 220, minWidth: 150 }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = next.color; e.currentTarget.style.transform = 'translateX(3px)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--b1)'; e.currentTarget.style.transform = 'none'; }}
          >
            <span style={{ color: next.color }}>→</span>
            <div style={{ textAlign: 'right' }}><p style={{ fontSize: '0.625rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--t-muted)' }}>Next</p><p style={{ fontFamily: 'Sora', fontWeight: 600, fontSize: '0.9375rem', color: 'var(--t-primary)' }}>{next.title}</p></div>
          </Link>
        </div>
      </div>

      <style>{`
        .hero-grid { grid-template-columns: 1fr auto !important; }
        .two-col { grid-template-columns: 1fr 1fr !important; }
        @media (max-width: 860px) { .hero-grid { grid-template-columns: 1fr !important; } .subdomain-card { display: none; } }
        @media (max-width: 768px) { .two-col { grid-template-columns: 1fr !important; } }
      `}</style>
    </div>
  );
};

export default DomainPage;
