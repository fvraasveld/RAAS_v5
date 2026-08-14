import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import RaasLogo from '../common/RaasLogo';
import { useTheme } from '../common/ThemeContext';
import { DOMAINS } from '../../data/domains';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const loc = useLocation();
  const { theme, toggle } = useTheme();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);
  useEffect(() => { setOpen(false); }, [loc]);

  const isCoach = loc.pathname === '/coach';
  const alwaysSolid = isCoach;

  return (
    <>
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 200,
        height: 'var(--nav-h)',
        // ALWAYS use theme-correct background when scrolled — never hardcoded black
        background: (scrolled || alwaysSolid) ? 'var(--nav-bg-scrolled)' : 'transparent',
        backdropFilter: (scrolled || alwaysSolid) ? 'blur(20px)' : 'none',
        WebkitBackdropFilter: (scrolled || alwaysSolid) ? 'blur(20px)' : 'none',
        borderBottom: (scrolled || alwaysSolid) ? '1px solid var(--nav-border)' : 'none',
        transition: 'background 0.3s, border-color 0.3s, backdrop-filter 0.3s',
      }}>
        <div className="container" style={{ height: '100%', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <Link to="/" style={{ flexShrink: 0, color: 'var(--t-bright)' }}>
            <RaasLogo size={30} />
          </Link>

          <div style={{ display: 'flex', gap: '0', flex: 1, justifyContent: 'center' }} className="nav-links">
            {DOMAINS.map(d => {
              const active = loc.pathname === `/domain/${d.key}`;
              return (
                <Link key={d.key} to={`/domain/${d.key}`}
                  style={{
                    padding: '0.5rem 0.75rem',
                    fontFamily: 'Sora', fontSize: '0.8125rem', fontWeight: 500,
                    color: active ? d.color : 'var(--t-secondary)',
                    background: active ? `rgba(${d.colorRgb},0.09)` : 'transparent',
                    borderRadius: 'var(--r-sm)',
                    transition: 'all var(--t-fast) var(--ease)',
                  }}
                  onMouseEnter={e => { const el = e.currentTarget; if (!active) { el.style.color = d.color; el.style.background = `rgba(${d.colorRgb},0.07)`; }}}
                  onMouseLeave={e => { const el = e.currentTarget; if (!active) { el.style.color = 'var(--t-secondary)'; el.style.background = 'transparent'; }}}
                >{d.title}</Link>
              );
            })}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }} className="nav-actions">
            <button onClick={toggle} className="theme-toggle" aria-label="Toggle theme"
              title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'} />
            <Link to="/about" className="btn btn--ghost btn--sm">Our Philosophy</Link>
            <Link to="/coach" className="btn btn--primary btn--sm">RAAS Coach</Link>
          </div>

          <div style={{ display: 'none', marginLeft: 'auto', alignItems: 'center', gap: '0.75rem' }} className="nav-mobile-right">
            <button onClick={toggle} className="theme-toggle" />
            <button onClick={() => setOpen(!open)} style={{ display: 'flex', flexDirection: 'column', gap: '4px', padding: '4px' }}>
              {[0,1,2].map(i => <span key={i} style={{
                display: 'block', width: '20px', height: '1.5px',
                background: 'var(--t-secondary)', borderRadius: '2px',
                transition: 'all var(--t-fast) var(--ease)',
                transform: open ? (i===0?'rotate(45deg) translate(4px,4px)':i===2?'rotate(-45deg) translate(4px,-4px)':'none') : 'none',
                opacity: open && i===1 ? 0 : 1,
              }} />)}
            </button>
          </div>
        </div>
      </nav>

      {open && (
        <div style={{
          position: 'fixed', top: 'var(--nav-h)', left: 0, right: 0, zIndex: 199,
          background: 'var(--nav-bg-scrolled)', backdropFilter: 'blur(20px)',
          borderBottom: '1px solid var(--nav-border)', padding: '1.25rem',
        }}>
          {DOMAINS.map(d => (
            <Link key={d.key} to={`/domain/${d.key}`} style={{
              display: 'flex', alignItems: 'center', gap: '0.875rem',
              padding: '0.75rem 0.875rem', borderRadius: 'var(--r-md)',
              color: 'var(--t-secondary)', fontFamily: 'Sora', fontWeight: 500, fontSize: '0.9375rem', marginBottom: '0.125rem',
            }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: d.color, flexShrink: 0 }} />
              <span style={{ flex: 1 }}>{d.title}</span>
              <span style={{ fontSize: '0.6875rem', color: d.color, fontWeight: 600, letterSpacing: '0.06em' }}>{d.verb}</span>
            </Link>
          ))}
          <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--nav-border)' }}>
            <Link to="/about" className="btn btn--ghost" style={{ flex: 1, justifyContent: 'center' }}>Our Philosophy</Link>
            <Link to="/coach" className="btn btn--primary" style={{ flex: 1, justifyContent: 'center' }}>RAAS Coach</Link>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 860px) {
          .nav-links { display: none !important; }
          .nav-actions { display: none !important; }
          .nav-mobile-right { display: flex !important; }
        }
      `}</style>
    </>
  );
};

export default Navbar;
