import React from 'react';
import { Link } from 'react-router-dom';
import RaasLogo from '../common/RaasLogo';
import { DOMAINS } from '../../data/domains';

const Footer: React.FC = () => (
  <footer style={{ borderTop: '1px solid var(--b1)', marginTop: '6rem', paddingTop: '4rem', paddingBottom: '2rem', background: 'var(--s1)' }}>
    <div className="container">
      <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: '4rem', paddingBottom: '3rem' }} className="footer-grid">
        <div>
          <RaasLogo size={30} />
          <p style={{ marginTop: '1.25rem', color: 'var(--blue-lt)', fontFamily: 'Sora', fontWeight: 500, fontSize: '1rem' }}>Evolve intentionally.</p>
          <p style={{ marginTop: '0.75rem', color: 'var(--t-muted)', fontSize: '0.875rem', lineHeight: 1.75, maxWidth: 360 }}>
            A science-based platform connecting six domains of human wellbeing. Your body. Your mind. Your connections. Your purpose. Your prosperity. Your curiosity.
          </p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
          <div>
            <p style={{ fontSize: '0.6875rem', fontFamily: 'Sora', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--t-muted)', marginBottom: '1rem' }}>Domains</p>
            {DOMAINS.map(d => (
              <Link key={d.key} to={`/domain/${d.key}`} style={{ display: 'block', fontSize: '0.875rem', color: 'var(--t-muted)', marginBottom: '0.5rem', transition: 'color var(--t-fast) var(--ease)' }}
                onMouseEnter={e => (e.target as HTMLElement).style.color = d.color}
                onMouseLeave={e => (e.target as HTMLElement).style.color = 'var(--t-muted)'}
              >{d.title}</Link>
            ))}
          </div>
          <div>
            <p style={{ fontSize: '0.6875rem', fontFamily: 'Sora', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--t-muted)', marginBottom: '1rem' }}>Platform</p>
            {[['RAAS Coach', '/coach'], ['Our Philosophy', '/about'], ['Community', '/about']].map(([l, p]) => (
              <Link key={l} to={p} style={{ display: 'block', fontSize: '0.875rem', color: 'var(--t-muted)', marginBottom: '0.5rem', transition: 'color var(--t-fast) var(--ease)' }}
                onMouseEnter={e => (e.target as HTMLElement).style.color = 'var(--blue-lt)'}
                onMouseLeave={e => (e.target as HTMLElement).style.color = 'var(--t-muted)'}
              >{l}</Link>
            ))}
          </div>
        </div>
      </div>
      <div style={{ borderTop: '1px solid var(--b1)', paddingTop: '1.5rem', display: 'flex', justifyContent: 'space-between', fontSize: '0.8125rem', color: 'var(--t-muted)', flexWrap: 'wrap', gap: '0.5rem' }}>
        <span>© 2026 RAAS — raasevolve.com</span>
        <span>Built on science. Designed for humans.</span>
      </div>
    </div>
    <style>{`@media(max-width:640px){.footer-grid{grid-template-columns:1fr!important}}`}</style>
  </footer>
);

export default Footer;
