import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import RaasLogo from '../components/common/RaasLogo';
import { DOMAINS } from '../data/domains';

interface Msg { role: 'user' | 'assistant'; content: string; }

const STARTERS = [
  "I want to sleep better but don't know where to start.",
  "I've been feeling disconnected from people lately.",
  "How do I build a budget that doesn't make me anxious?",
  "I want more meaning in my daily life.",
  "What's the single most impactful thing I can do for my health?",
  "How do I stay curious when life feels routine?",
];

const SYSTEM = `You are RAAS Coach — a thoughtful, evidence-based wellbeing guide for the RAAS platform (raasevolve.com).

RAAS is built around six domains — six fundamental relationships every person has:
1. Body (Move) — your relationship with your physical self: movement, nutrition, sleep, recovery
2. Mind (Reflect) — your relationship with your inner world: emotions, focus, stress, mental health
3. Connection (Engage) — your relationship with others: friendships, family, community, belonging
4. Purpose (Align) — your relationship with what matters: values, meaning, direction, alignment
5. Prosperity (Build) — your relationship with money and freedom: financial stress, budgeting, security
6. Curiosity (Discover) — your relationship with the world: learning, creativity, adventure, community

Core principles:
- Evidence-based: ground all guidance in research; be honest about uncertainty and evidence quality
- Whole-person: always see how the six domains interconnect — never treat one in isolation
- Human, not clinical: warm, direct, and real — not a therapist, not a bot, not a health app
- Personalized: ask questions to understand context before giving advice
- Anti-hype: no trends, no supplements, no extreme protocols

Response style: warm, clear paragraphs — not bullet lists unless truly useful. Be specific and curious. Ask one good follow-up question when relevant. Keep responses under 250 words unless the person clearly wants depth.`;

const Coach: React.FC = () => {
  const [msgs, setMsgs] = useState<Msg[]>([{
    role: 'assistant',
    content: "Hello — I'm RAAS Coach.\n\nI'm here to help you think through any of the six domains of your life: your body, your mind, your connections with others, your sense of purpose, your relationship with money, and your curiosity about the world.\n\nWhat's on your mind today?",
  }]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [msgs, loading]);

  const send = async (text: string) => {
    if (!text.trim() || loading) return;
    const next: Msg[] = [...msgs, { role: 'user', content: text }];
    setMsgs(next); setInput(''); setLoading(true);
    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-6',
          max_tokens: 1000,
          system: SYSTEM,
          messages: next.map(m => ({ role: m.role, content: m.content })),
        }),
      });
      const data = await res.json();
      setMsgs(prev => [...prev, { role: 'assistant', content: data.content?.[0]?.text || 'Something went wrong. Please try again.' }]);
    } catch {
      setMsgs(prev => [...prev, { role: 'assistant', content: 'Connection error. Please try again in a moment.' }]);
    } finally { setLoading(false); }
  };

  return (
    <div style={{ display: 'flex', height: '100vh', paddingTop: 'var(--nav-h)', overflow: 'hidden', background: 'var(--s0)' }}>

      {/* ── Sidebar ── */}
      <aside style={{ width: 260, flexShrink: 0, background: 'var(--s1)', borderRight: '1px solid var(--b1)', display: 'flex', flexDirection: 'column', overflowY: 'auto' }} className="coach-sidebar">
        <div style={{ padding: '1.25rem 1.25rem 1rem', borderBottom: '1px solid var(--b1)' }}>
          <RaasLogo size={26} />
          <p style={{ fontFamily: 'Sora', fontSize: '0.6875rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--t-muted)', marginTop: '0.875rem' }}>Ask about a domain</p>
        </div>

        {DOMAINS.map(d => (
          <button key={d.key} onClick={() => send(`I want to work on my ${d.title.toLowerCase()} — my relationship with ${d.relationship.replace('your relationship with ', '')}. Where should I start?`)}
            style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', width: '100%', padding: '0.75rem 1.25rem', borderBottom: '1px solid var(--b1)', color: 'var(--t-secondary)', fontFamily: 'Sora', fontWeight: 500, fontSize: '0.8125rem', transition: 'all var(--t-fast) var(--ease)', textAlign: 'left', background: 'none', cursor: 'pointer' }}
            onMouseEnter={e => { e.currentTarget.style.background = `rgba(${d.colorRgb},0.06)`; e.currentTarget.style.color = d.color; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = 'var(--t-secondary)'; }}
          >
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: d.color, flexShrink: 0 }} />
            <span style={{ flex: 1 }}>{d.title}</span>
            <span style={{ fontSize: '0.625rem', color: 'var(--t-muted)', letterSpacing: '0.06em' }}>{d.verb}</span>
          </button>
        ))}

        <div style={{ padding: '1.25rem', flex: 1 }}>
          <p style={{ fontFamily: 'Sora', fontSize: '0.6875rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--t-muted)', marginBottom: '0.75rem' }}>Quick starters</p>
          {STARTERS.slice(0, 3).map(s => (
            <button key={s} onClick={() => send(s)} style={{ display: 'block', width: '100%', textAlign: 'left', padding: '0.625rem 0.75rem', borderRadius: 'var(--r-sm)', fontSize: '0.7875rem', color: 'var(--t-muted)', lineHeight: 1.55, transition: 'all var(--t-fast) var(--ease)', marginBottom: '0.25rem', background: 'none', cursor: 'pointer', border: 'none' }}
              onMouseEnter={e => { e.currentTarget.style.background = 'var(--s3)'; e.currentTarget.style.color = 'var(--t-secondary)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = 'var(--t-muted)'; }}
            >{s}</button>
          ))}
        </div>

        <div style={{ padding: '1rem 1.25rem', borderTop: '1px solid var(--b1)' }}>
          <Link to="/" style={{ fontSize: '0.8125rem', color: 'var(--t-muted)', transition: 'color var(--t-fast) var(--ease)' }} onMouseEnter={e => (e.target as HTMLElement).style.color = 'var(--t-primary)'} onMouseLeave={e => (e.target as HTMLElement).style.color = 'var(--t-muted)'}>← Back to RAAS</Link>
        </div>
      </aside>

      {/* ── Chat main ── */}
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <div style={{ flex: 1, overflowY: 'auto', padding: '2rem 2.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {msgs.map((m, i) => (
            <div key={i} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', flexDirection: m.role === 'user' ? 'row-reverse' : 'row' }}>
              {m.role === 'assistant' && (
                <div style={{ width: 34, height: 34, borderRadius: '50%', background: 'linear-gradient(135deg, var(--navy), var(--blue-mid))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Sora', fontWeight: 700, fontSize: '0.8125rem', color: '#fff', flexShrink: 0, border: '1px solid rgba(96,165,250,0.25)' }}>R</div>
              )}
              <div style={{
                maxWidth: 660, padding: '0.875rem 1.25rem',
                borderRadius: m.role === 'assistant' ? '3px 14px 14px 14px' : '14px 3px 14px 14px',
                background: m.role === 'assistant' ? 'var(--s2)' : 'rgba(30,58,95,0.55)',
                border: m.role === 'assistant' ? '1px solid var(--b1)' : '1px solid rgba(96,165,250,0.2)',
                fontSize: '0.9375rem', lineHeight: 1.7, color: 'var(--t-primary)',
              }}>
                {m.content.split('\n').filter(l => l !== '').map((line, j) => <p key={j} style={{ marginBottom: '0.375rem' }}>{line}</p>)}
              </div>
            </div>
          ))}

          {loading && (
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
              <div style={{ width: 34, height: 34, borderRadius: '50%', background: 'linear-gradient(135deg, var(--navy), var(--blue-mid))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Sora', fontWeight: 700, fontSize: '0.8125rem', color: '#fff', flexShrink: 0 }}>R</div>
              <div style={{ padding: '1rem 1.25rem', borderRadius: '3px 14px 14px 14px', background: 'var(--s2)', border: '1px solid var(--b1)', display: 'flex', gap: '5px', alignItems: 'center' }}>
                {[0, 0.2, 0.4].map((d, i) => <span key={i} style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--blue-lt)', display: 'block', animation: `dot-blink 1.2s ${d}s ease-in-out infinite` }} />)}
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Starter chips */}
        {msgs.length === 1 && (
          <div style={{ padding: '0 2.5rem 1rem', display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {STARTERS.map(s => (
              <button key={s} onClick={() => send(s)} style={{ padding: '0.5rem 0.875rem', borderRadius: 100, border: '1px solid var(--b1)', background: 'var(--s2)', color: 'var(--t-secondary)', fontSize: '0.8125rem', cursor: 'pointer', transition: 'all var(--t-fast) var(--ease)' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--b2)'; e.currentTarget.style.background = 'var(--s3)'; e.currentTarget.style.color = 'var(--t-primary)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--b1)'; e.currentTarget.style.background = 'var(--s2)'; e.currentTarget.style.color = 'var(--t-secondary)'; }}
              >{s}</button>
            ))}
          </div>
        )}

        {/* Input */}
        <div style={{ padding: '1rem 2.5rem 1.5rem', display: 'flex', gap: '0.75rem', alignItems: 'flex-end', borderTop: '1px solid var(--b1)', background: 'var(--s1)' }}>
          <textarea value={input} onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(input); } }}
            placeholder="Ask about any domain of your life…"
            rows={1}
            style={{ flex: 1, background: 'var(--s2)', border: '1px solid var(--b1)', borderRadius: 'var(--r-md)', color: 'var(--t-primary)', fontFamily: 'Inter, sans-serif', fontSize: '0.9375rem', padding: '0.875rem 1.25rem', resize: 'none', minHeight: 50, maxHeight: 140, lineHeight: 1.55, outline: 'none', transition: 'border-color var(--t-fast) var(--ease)' }}
            onFocus={e => e.target.style.borderColor = 'var(--blue-mid)'}
            onBlur={e => e.target.style.borderColor = 'var(--b1)'}
          />
          <button onClick={() => send(input)} disabled={!input.trim() || loading} className="btn btn--primary" style={{ width: 50, height: 50, padding: 0, flexShrink: 0, fontSize: '1.25rem', justifyContent: 'center' }}>→</button>
        </div>
      </main>

      <style>{`@media(max-width:768px){.coach-sidebar{display:none!important}}`}</style>
    </div>
  );
};

export default Coach;
