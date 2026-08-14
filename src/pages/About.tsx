import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import ChordBackground from '../components/common/ChordBackground';
import { DOMAINS } from '../data/domains';

const About: React.FC = () => {
  const [form, setForm] = useState({ email: '', topic: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = () => {
    if (form.email && form.message) setSent(true);
  };

  return (
    <div style={{ minHeight: '100vh' }}>

      {/* ── HERO ── */}
      <section style={{ position: 'relative', paddingTop: 'var(--nav-h)', paddingBottom: '6rem', overflow: 'hidden', background: 'radial-gradient(ellipse 80% 60% at 50% -5%, rgba(30,58,95,0.22) 0%, transparent 65%)' }}>
        <ChordBackground opacity={0.5} />
        <div className="container" style={{ position: 'relative', zIndex: 1, paddingTop: '5rem', maxWidth: 760 }}>
          <p className="eyebrow" style={{ marginBottom: '1.25rem' }}>Our Philosophy</p>
          <h1 style={{ fontSize: 'clamp(2.75rem,6vw,5rem)', letterSpacing: '-0.035em', lineHeight: 1.05, marginBottom: '2rem', color: 'var(--t-bright)' }}>
            Science-based.<br />
            <span style={{ background: 'linear-gradient(135deg,#60A5FA,#3B82F6,#8B5CF6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Human-centered.</span>
          </h1>
          <p style={{ fontSize: 'clamp(1rem,1.8vw,1.2rem)', color: 'var(--t-secondary)', lineHeight: 1.8, maxWidth: 600 }}>
            RAAS exists because human beings are worth understanding deeply. We built a platform around a simple conviction: wellbeing is interconnected, and treating it as a set of isolated metrics misses what makes us human.
          </p>
        </div>
      </section>

      {/* ── CELEBRATE HUMANITY ── */}
      <section style={{ padding: '5rem 0', borderTop: '1px solid var(--b1)' }}>
        <div className="container" style={{ maxWidth: 800 }}>
          <div style={{ borderLeft: '2px solid var(--blue-mid)', paddingLeft: '2rem' }}>
            <p style={{ fontFamily: 'Sora, sans-serif', fontSize: 'clamp(1.25rem,2.5vw,1.875rem)', fontWeight: 400, color: 'var(--t-primary)', lineHeight: 1.6, letterSpacing: '-0.015em', marginBottom: '1.5rem' }}>
              "Every person is a moving, breathing, contradictory, growing thing. Not a problem to optimize. Not a metric to improve. A human being — with all the complexity, beauty, and potential that entails."
            </p>
            <p style={{ color: 'var(--t-muted)', fontSize: '0.875rem', letterSpacing: '0.06em', fontFamily: 'Sora, sans-serif' }}>RAAS — raasevolve.com</p>
          </div>
        </div>
      </section>

      {/* ── WHAT WE BELIEVE ── */}
      <section style={{ padding: '5rem 0', borderTop: '1px solid var(--b1)', background: 'var(--s1)' }}>
        <div className="container">
          <p className="eyebrow" style={{ marginBottom: '2rem' }}>What we believe</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1px', background: 'var(--b1)', borderRadius: 'var(--r-xl)', overflow: 'hidden' }} className="beliefs-grid">
            {[
              ['Evidence first', 'Every recommendation is grounded in research. We rate evidence quality honestly. No trends, no pseudoscience, no motivated reasoning.'],
              ['Complexity is real', 'Human wellbeing is genuinely complex. We help you navigate that complexity with real tools — not a 5-step program or a single score.'],
              ['Interconnection is the point', 'Sleep affects mood. Mood affects relationships. Relationships shape purpose. Purpose influences money. RAAS sees the full system.'],
              ['You are already whole', 'Every human being is capable of growth, clarity, and change. We help you understand yourself more deeply — and build from what is already there.'],
              ['Small changes compound', 'Sustainable, values-aligned improvements accumulate into a genuinely different life. We believe in consistency far more than transformation.'],
              ['Individual differences matter', 'What works for one person may not work for another. We guide toward evidence-based approaches while respecting your unique context.'],
            ].map(([title, body]) => (
              <div key={title} style={{ background: 'var(--s2)', padding: '2rem', transition: 'background var(--t-fast) var(--ease)' }}
                onMouseEnter={e => e.currentTarget.style.background = 'var(--s3)'}
                onMouseLeave={e => e.currentTarget.style.background = 'var(--s2)'}
              >
                <h3 style={{ fontFamily: 'Sora', fontSize: '1rem', fontWeight: 600, color: 'var(--t-bright)', marginBottom: '0.625rem' }}>{title}.</h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--t-secondary)', lineHeight: 1.7 }}>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── THE SIX DOMAINS ── */}
      <section style={{ padding: '5rem 0', borderTop: '1px solid var(--b1)' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <p className="eyebrow" style={{ marginBottom: '0.875rem' }}>Six relationships</p>
              <h2 style={{ fontSize: 'clamp(1.75rem,3vw,2.5rem)' }}>A complete map of human wellbeing.</h2>
            </div>
          </div>
          <div style={{ border: '1px solid var(--b1)', borderRadius: 'var(--r-xl)', overflow: 'hidden' }}>
            {DOMAINS.map((d, i) => (
              <Link key={d.key} to={`/domain/${d.key}`} style={{
                display: 'flex', alignItems: 'center', gap: '1.5rem',
                padding: '1.125rem 1.75rem',
                borderBottom: i < DOMAINS.length - 1 ? '1px solid var(--b1)' : 'none',
                color: 'var(--t-primary)', transition: 'background var(--t-fast) var(--ease)',
              }}
                onMouseEnter={e => e.currentTarget.style.background = 'var(--s2)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                <div style={{ width: 3, height: 36, borderRadius: 2, background: d.color, flexShrink: 0 }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontFamily: 'Sora', fontWeight: 600, color: 'var(--t-bright)', fontSize: '1rem' }}>{d.title}</p>
                  <p style={{ fontSize: '0.8125rem', color: 'var(--t-muted)', marginTop: '0.125rem' }}>{d.relationship}</p>
                </div>
                <p style={{ fontSize: '0.8125rem', color: 'var(--t-secondary)', maxWidth: 320, lineHeight: 1.5 }} className="about-tagline">{d.tagline}</p>
                <span style={{ fontFamily: 'Sora', fontWeight: 600, fontSize: '0.75rem', color: d.color, flexShrink: 0 }}>{d.verb} →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section style={{ padding: '5rem 0', borderTop: '1px solid var(--b1)', background: 'var(--s1)' }}>
        <div className="container" style={{ maxWidth: 640 }}>
          <p className="eyebrow" style={{ marginBottom: '1rem' }}>Get in touch</p>
          <h2 style={{ fontSize: 'clamp(1.5rem,3vw,2.25rem)', marginBottom: '0.875rem' }}>We'd love to hear from you.</h2>
          <p style={{ color: 'var(--t-secondary)', marginBottom: '2.5rem', lineHeight: 1.75, fontSize: '1rem' }}>
            Questions, ideas, feedback, or just want to say hello — share your thoughts and we'll do our best to get back to you.
          </p>

          {sent ? (
            <div style={{ padding: '2rem', borderRadius: 'var(--r-lg)', border: '1px solid var(--b2)', background: 'rgba(59,130,246,0.05)', textAlign: 'center' }}>
              <p style={{ fontFamily: 'Sora', fontWeight: 600, fontSize: '1.125rem', color: 'var(--t-bright)', marginBottom: '0.5rem' }}>Thank you.</p>
              <p style={{ color: 'var(--t-secondary)', fontSize: '0.9375rem' }}>We appreciate you reaching out. We'll be in touch soon.</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontFamily: 'Sora', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--t-secondary)', marginBottom: '0.5rem', letterSpacing: '0.04em' }}>Email</label>
                <input
                  type="email"
                  placeholder="your@email.com"
                  value={form.email}
                  onChange={e => setForm({...form, email: e.target.value})}
                  style={{ width: '100%', padding: '0.875rem 1rem', background: 'var(--s2)', border: '1px solid var(--b1)', borderRadius: 'var(--r-md)', color: 'var(--t-primary)', fontFamily: 'Inter', fontSize: '0.9375rem', outline: 'none', transition: 'border-color var(--t-fast) var(--ease)' }}
                  onFocus={e => e.target.style.borderColor = 'var(--blue-mid)'}
                  onBlur={e => e.target.style.borderColor = 'var(--b1)'}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontFamily: 'Sora', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--t-secondary)', marginBottom: '0.5rem', letterSpacing: '0.04em' }}>Topic</label>
                <select
                  value={form.topic}
                  onChange={e => setForm({...form, topic: e.target.value})}
                  style={{ width: '100%', padding: '0.875rem 1rem', background: 'var(--s2)', border: '1px solid var(--b1)', borderRadius: 'var(--r-md)', color: form.topic ? 'var(--t-primary)' : 'var(--t-muted)', fontFamily: 'Inter', fontSize: '0.9375rem', outline: 'none', cursor: 'pointer' }}
                >
                  <option value="">Select a topic…</option>
                  <option value="general">General question</option>
                  <option value="feedback">Platform feedback</option>
                  <option value="community">Community events</option>
                  <option value="partnership">Partnership or collaboration</option>
                  <option value="press">Press inquiry</option>
                  <option value="other">Something else</option>
                </select>
              </div>
              <div>
                <label style={{ display: 'block', fontFamily: 'Sora', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--t-secondary)', marginBottom: '0.5rem', letterSpacing: '0.04em' }}>Message</label>
                <textarea
                  placeholder="Share your thoughts…"
                  value={form.message}
                  onChange={e => setForm({...form, message: e.target.value})}
                  rows={4}
                  style={{ width: '100%', padding: '0.875rem 1rem', background: 'var(--s2)', border: '1px solid var(--b1)', borderRadius: 'var(--r-md)', color: 'var(--t-primary)', fontFamily: 'Inter', fontSize: '0.9375rem', outline: 'none', resize: 'vertical', transition: 'border-color var(--t-fast) var(--ease)' }}
                  onFocus={e => e.target.style.borderColor = 'var(--blue-mid)'}
                  onBlur={e => e.target.style.borderColor = 'var(--b1)'}
                />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
                <button onClick={handleSubmit} disabled={!form.email || !form.message} className="btn btn--primary">Send message</button>
                <p style={{ fontSize: '0.8125rem', color: 'var(--t-muted)' }}>We aim to respond within a few days.</p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ── READY ── */}
      <section style={{ padding: '5rem 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', padding: '4rem', borderRadius: 'var(--r-xl)', border: '1px solid var(--b2)', background: 'linear-gradient(135deg, var(--s3) 0%, var(--s2) 100%)' }}>
            <h2 style={{ fontSize: 'clamp(1.75rem,3vw,2.5rem)', marginBottom: '1rem' }}>Ready to start?</h2>
            <p style={{ color: 'var(--t-secondary)', marginBottom: '2rem', fontSize: '1.0625rem' }}>Explore the six domains or have a real conversation with RAAS Coach.</p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/coach" className="btn btn--primary">Try your personalized coach →</Link>
              <Link to="/" className="btn btn--ghost">Explore domains</Link>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .beliefs-grid { grid-template-columns: repeat(3,1fr) !important; }
        @media (max-width: 900px) { .beliefs-grid { grid-template-columns: 1fr 1fr !important; } .about-tagline { display: none; } }
        @media (max-width: 600px) { .beliefs-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </div>
  );
};

export default About;
