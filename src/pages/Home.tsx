import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ChordBackground from '../components/common/ChordBackground';
import RaasLogo from '../components/common/RaasLogo';
import { DOMAINS } from '../data/domains';

/* ── Hexagonal Life Radar ── */
const LifeRadar: React.FC = () => {
  const S = 460;
  const cx = S / 2, cy = S / 2, r = S * 0.30;

  // DOMAINS order: Body, Mind, Connection, Purpose, Prosperity, Curiosity.
  // Keep one explicit angle per domain so labels, values and colored nodes can never drift apart.
  const DOMAIN_DEG = [240, 300, 180, 0, 120, 60];
  const angles = DOMAIN_DEG.map(d => d * Math.PI / 180);
  const vals = [0.78, 0.62, 0.48, 0.82, 0.55, 0.71];

  const ringPts = (scale: number) =>
    angles.map(a => `${cx + Math.cos(a) * r * scale},${cy + Math.sin(a) * r * scale}`).join(' ');
  const dataPts = angles.map((a, i) => [
    cx + Math.cos(a) * r * vals[i],
    cy + Math.sin(a) * r * vals[i],
  ]);

  const labelPoint = (a: number) => [
    cx + Math.cos(a) * (r + 48),
    cy + Math.sin(a) * (r + 48),
  ];

  return (
    <svg viewBox={`0 0 ${S} ${S}`} fill="none" style={{ width: '100%', maxWidth: S, overflow: 'visible' }}>
      {/* Stable, properly ordered hexagonal grid */}
      {[0.25, 0.5, 0.75, 1].map((scale, i) => (
        <polygon
          key={i}
          points={ringPts(scale)}
          stroke="currentColor"
          strokeOpacity={0.075 + i * 0.035}
          strokeWidth={i === 3 ? 1.4 : 1}
        />
      ))}
      {angles.map((a, i) => (
        <line
          key={i}
          x1={cx} y1={cy}
          x2={cx + Math.cos(a) * r}
          y2={cy + Math.sin(a) * r}
          stroke="currentColor"
          strokeOpacity="0.11"
          strokeWidth="1"
        />
      ))}

      <polygon
        points={dataPts.map(([x, y]) => `${x},${y}`).join(' ')}
        fill="rgba(59,130,246,0.09)"
        stroke="rgba(59,130,246,0.62)"
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {DOMAINS.map((d, i) => {
        const [dx, dy] = dataPts[i];
        const [lx, ly] = labelPoint(angles[i]);
        const cos = Math.cos(angles[i]);
        const anchor = cos > 0.35 ? 'start' : cos < -0.35 ? 'end' : 'middle';
        return (
          <g key={d.key}>
            <circle cx={dx} cy={dy} r="11" fill={d.color} fillOpacity="0.14" />
            <circle cx={dx} cy={dy} r="5.5" fill={d.color} />
            <text
              x={lx} y={ly}
              textAnchor={anchor}
              dominantBaseline="middle"
              fontSize="12"
              fontFamily="Sora,sans-serif"
              fontWeight="600"
              fill={d.color}
            >
              {d.title}
            </text>
          </g>
        );
      })}

      <circle cx={cx} cy={cy} r="27" fill="currentColor" fillOpacity="0.025" stroke="currentColor" strokeOpacity="0.08" />
      <text x={cx} y={cy - 6} textAnchor="middle" fontSize="9" fontFamily="Sora" fontWeight="700"
        fill="currentColor" fillOpacity="0.34" letterSpacing="0.2em">RAAS</text>
      <text x={cx} y={cy + 11} textAnchor="middle" fontSize="8" fontFamily="Sora"
        fill="currentColor" fillOpacity="0.25" letterSpacing="0.1em">LIFE MAP</text>
    </svg>
  );
};

const Home: React.FC = () => {
  const nav = useNavigate();
  return (
    <div>
      {/* ── HERO ── */}
      <section style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: 'var(--nav-h)', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 90% 70% at 50% -10%, rgba(30,58,95,0.45) 0%, transparent 65%)' }} />
        <ChordBackground opacity={1} />

        <div className="container" style={{ position: 'relative', zIndex: 1, paddingTop: '5rem', paddingBottom: '5rem' }}>
          <div style={{ maxWidth: 720 }}>
            {/* Eyebrow */}
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2.5rem', animation: 'fadeUp 0.5s ease-out both' }}>
              <span style={{ width: 5, height: 5, borderRadius: '50%', background: 'var(--blue-lt)', display: 'block', animation: 'dot-blink 2s ease-in-out infinite' }} />
              <span className="eyebrow">raasevolve.com</span>
            </div>

            {/* Headline */}
            <h1 className="display" style={{ color: 'var(--t-bright)', marginBottom: '1.75rem', animation: 'fadeUp 0.5s 0.08s ease-out both' }}>
              Your relationship<br />
              with <span style={{ background: 'linear-gradient(135deg, #60A5FA 0%, #3B82F6 50%, #8B5CF6 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>everything.</span>
            </h1>

            <p style={{ fontSize: 'clamp(1rem,1.8vw,1.2rem)', color: 'var(--t-secondary)', lineHeight: 1.75, maxWidth: 560, marginBottom: '2.5rem', animation: 'fadeUp 0.5s 0.16s ease-out both' }}>
              A science-based platform built around six relationships — with your body, your mind, others, what matters, money, and the world. Not six separate apps. One connected system.
            </p>

            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', animation: 'fadeUp 0.5s 0.24s ease-out both' }}>
              <Link to="/domain/body" className="btn btn--primary">Explore the six domains →</Link>
              <Link to="/coach" className="btn btn--ghost">Try your personalized coach →</Link>
            </div>

            {/* Domain color strip */}
            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '3.5rem', alignItems: 'center', animation: 'fadeUp 0.5s 0.32s ease-out both' }}>
              {DOMAINS.map(d => (
                <div key={d.key} onClick={() => nav(`/domain/${d.key}`)} title={d.title} style={{ width: 28, height: 4, borderRadius: 2, background: d.color, opacity: 0.7, cursor: 'pointer', transition: 'all var(--t-fast) var(--ease)' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.opacity = '1'; (e.currentTarget as HTMLElement).style.transform = 'scaleY(2)'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.opacity = '0.7'; (e.currentTarget as HTMLElement).style.transform = 'none'; }}
                />
              ))}
              <span style={{ marginLeft: '0.5rem', fontSize: '0.75rem', color: 'var(--t-muted)', letterSpacing: '0.05em' }}>6 domains</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── LIFE MAP SECTION ── */}
      <section id="life-map-example" style={{ padding: '8rem 0', borderTop: '1px solid var(--b1)' }}>
        <div className="container two-col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6rem', alignItems: 'center' }}>
          <div>
            <p className="eyebrow" style={{ marginBottom: '1rem' }}>Your RAAS Life Map</p>
            <h2 style={{ fontSize: 'clamp(1.75rem,3.5vw,2.75rem)', marginBottom: '1.5rem' }}>Wellbeing is a system.<br /><span style={{ color: 'var(--t-secondary)', fontWeight: 400 }}>Not a checklist.</span></h2>
            <p style={{ color: 'var(--t-secondary)', lineHeight: 1.8, marginBottom: '1.25rem', fontSize: '1rem' }}>
              Modern health culture treats wellbeing as isolated metrics — steps, macros, sleep score, net worth. RAAS sees the connections between them.
            </p>
            <p style={{ color: 'var(--t-secondary)', lineHeight: 1.8, marginBottom: '1.25rem', fontSize: '1rem' }}>
              Better sleep sharpens your mind. A clear mind deepens your connections. Strong connections clarify your purpose. Purpose shapes how you spend money. Financial security lets you explore freely.
            </p>
            <p style={{ color: 'var(--t-secondary)', lineHeight: 1.8, marginBottom: '2rem', fontSize: '1rem' }}>
              Your Life Map shows where you are right now — and how you are growing over time. Compared only to your past self.
            </p>
            <button className="btn btn--primary" onClick={() => document.getElementById('life-map-example')?.scrollIntoView({behavior:'smooth'})}>See an example Life Map ↓</button>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <LifeRadar />
          </div>
        </div>
      </section>

      {/* ── THE SIX DOMAINS ── */}
      <section style={{ padding: '6rem 0', background: 'var(--s1)' }}>
        <div className="container">
          <div style={{ marginBottom: '3.5rem' }}>
            <p className="eyebrow" style={{ marginBottom: '0.875rem' }}>Six relationships</p>
            <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
              <h2 style={{ fontSize: 'clamp(1.75rem,3.5vw,2.75rem)', maxWidth: 480 }}>Every dimension of a well-lived life.</h2>
              <Link to="/about" className="btn btn--ghost btn--sm">Our philosophy →</Link>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1px', background: 'var(--b1)', borderRadius: 'var(--r-lg)', overflow: 'hidden' }} className="domains-grid">
            {DOMAINS.map((d, i) => (
              <div key={d.key} onClick={() => nav(`/domain/${d.key}`)}
                style={{ background: 'var(--s2)', padding: '2rem 1.75rem', cursor: 'pointer', transition: 'all var(--t-med) var(--ease)', position: 'relative', overflow: 'hidden' }}
                onMouseEnter={e => { const el = e.currentTarget; el.style.background = 'var(--s3)'; el.querySelector('.d-arrow')?.setAttribute('style','opacity:1;transform:translateX(0)'); }}
                onMouseLeave={e => { const el = e.currentTarget; el.style.background = 'var(--s2)'; el.querySelector('.d-arrow')?.setAttribute('style','opacity:0;transform:translateX(-6px)'); }}
              >
                {/* Color accent line */}
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: d.color, opacity: 0.7 }} />

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.25rem' }}>
                  <div>
                    <p style={{ fontFamily: 'Sora', fontSize: '0.6875rem', fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', color: d.color, marginBottom: '0.375rem' }}>{d.verb}</p>
                    <h3 style={{ fontFamily: 'Sora', fontSize: '1.5rem', fontWeight: 700, color: 'var(--t-bright)', letterSpacing: '-0.02em' }}>{d.title}</h3>
                  </div>
                  <span className="d-arrow" style={{ color: d.color, fontSize: '1.25rem', opacity: 0, transform: 'translateX(-6px)', transition: 'all var(--t-fast) var(--ease)' }}>→</span>
                </div>

                <p style={{ fontSize: '0.875rem', color: 'var(--t-secondary)', lineHeight: 1.65, marginBottom: '1.25rem' }}>{d.tagline}</p>

                <p style={{ fontSize: '0.75rem', color: 'var(--t-muted)', lineHeight: 1.6, fontStyle: 'italic' }}>"{d.relationship}"</p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.375rem', marginTop: '1.25rem' }}>
                  {d.subdomains.slice(0, 3).map(s => (
                    <span key={s.name} style={{ fontSize: '0.6875rem', padding: '0.25rem 0.625rem', borderRadius: 100, background: `rgba(${d.colorRgb},0.08)`, color: 'var(--t-muted)', border: `1px solid rgba(${d.colorRgb},0.14)` }}>{s.name}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOUR TABS EXPLAINER ── */}
      <section style={{ padding: '8rem 0' }}>
        <div className="container">
          <div style={{ maxWidth: 680, marginBottom: '4rem' }}>
            <p className="eyebrow" style={{ marginBottom: '1rem' }}>Inside every domain</p>
            <h2 style={{ fontSize: 'clamp(1.75rem,3.5vw,2.5rem)', marginBottom: '1rem' }}>Four ways to engage.</h2>
            <p style={{ color: 'var(--t-secondary)', fontSize: '1rem', lineHeight: 1.75 }}>Each domain is structured around four distinct modes — from understanding the science to tracking your own growth, building real habits, and hearing honest perspectives from the RAAS team.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '1rem' }} className="tabs-explainer">
            {[
              { num: '01', name: 'Foundation', desc: 'The science. What we actually know — with honest evidence quality ratings. No hype, no headlines.' },
              { num: '02', name: 'My Growth', desc: 'Your personal map of this domain over time. Compared only to your past self. Never to anyone else.' },
              { num: '03', name: 'Practice', desc: 'What to do. Sustainable habits and evidence-based protocols adapted to your actual life.' },
              { num: '04', name: 'From the Lab', desc: 'Our honest thinking. Essays, research we find compelling, and questions we haven\'t answered yet.' },
            ].map((t, i) => (
              <div key={t.name} style={{ padding: '1.75rem', borderRadius: 'var(--r-lg)', border: '1px solid var(--b1)', background: 'var(--s2)', transition: 'border-color var(--t-med) var(--ease)' }}
                onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--b2)'}
                onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--b1)'}
              >
                <p style={{ fontFamily: 'Sora', fontSize: '0.6875rem', fontWeight: 600, letterSpacing: '0.15em', color: 'var(--blue-lt)', marginBottom: '0.75rem' }}>{t.num}</p>
                <h4 style={{ fontFamily: 'Sora', fontSize: '1.0625rem', fontWeight: 600, color: 'var(--t-bright)', marginBottom: '0.625rem' }}>{t.name}</h4>
                <p style={{ fontSize: '0.875rem', color: 'var(--t-secondary)', lineHeight: 1.65 }}>{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── COACH CTA ── */}
      <section style={{ padding: '0 0 8rem' }}>
        <div className="container">
          <div style={{ position: 'relative', overflow: 'hidden', borderRadius: 'var(--r-xl)', border: '1px solid var(--b2)', background: 'linear-gradient(135deg, var(--ink-3) 0%, var(--ink-2) 100%)', padding: '4rem' }}>
            <div style={{ position: 'absolute', top: '-40%', right: '-5%', width: '50%', paddingBottom: '50%', borderRadius: '50%', background: 'radial-gradient(circle, rgba(59,130,246,0.1) 0%, transparent 70%)', pointerEvents: 'none' }} />
            <div style={{ position: 'relative', zIndex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }} className="two-col">
              <div>
                <p className="eyebrow" style={{ marginBottom: '1rem' }}>RAAS Coach</p>
                <h2 style={{ fontSize: 'clamp(1.5rem,3vw,2.25rem)', marginBottom: '1.25rem' }}>Your guide across all six domains.</h2>
                <p style={{ color: 'var(--t-secondary)', lineHeight: 1.75, marginBottom: '2rem', fontSize: '1rem' }}>
                  Not generic advice. An AI that sees the connections between your domains and helps you understand yourself as a whole person — not a collection of metrics.
                </p>
                <div style={{ display: 'flex', gap: '0.875rem', flexWrap: 'wrap' }}>
                  <Link to="/coach" className="btn btn--primary">Start a conversation →</Link>
                  <Link to="/about" className="btn btn--ghost">Learn more</Link>
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
                {[
                  ["Sees the full system", "Understands how your sleep affects your mood, which affects your relationships, which shapes your purpose."],
                  ["Evidence-grounded", "Every suggestion comes with clear reasoning rooted in research — not trends."],
                  ["Your past self only", "No comparison to others. No leaderboards. Progress measured against who you were."],
                ].map(([title, desc]) => (
                  <div key={title} style={{ display: 'flex', gap: '1rem', padding: '1rem 1.25rem', borderRadius: 'var(--r-md)', background: 'rgba(59,130,246,0.05)', border: '1px solid rgba(59,130,246,0.1)' }}>
                    <span style={{ color: 'var(--blue-lt)', fontSize: '1rem', flexShrink: 0, marginTop: '0.1rem' }}>◎</span>
                    <div>
                      <p style={{ fontFamily: 'Sora', fontWeight: 600, fontSize: '0.875rem', color: 'var(--t-primary)', marginBottom: '0.25rem' }}>{title}</p>
                      <p style={{ fontSize: '0.8125rem', color: 'var(--t-muted)', lineHeight: 1.6 }}>{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .two-col { grid-template-columns: 1fr 1fr !important; }
        .domains-grid { grid-template-columns: repeat(3,1fr) !important; }
        .tabs-explainer { grid-template-columns: repeat(4,1fr) !important; }
        @media (max-width: 1024px) { .tabs-explainer { grid-template-columns: repeat(2,1fr) !important; } }
        @media (max-width: 768px) { .two-col { grid-template-columns: 1fr !important; gap: 2.5rem !important; } .domains-grid { grid-template-columns: 1fr !important; } }
        @media (max-width: 640px) { .tabs-explainer { grid-template-columns: 1fr !important; } }
      `}</style>
    </div>
  );
};

export default Home;
