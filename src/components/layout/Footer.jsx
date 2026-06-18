import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer style={{ background: '#080808', borderTop: '1px solid #1e1e1e', padding: '4rem 4rem 2rem', marginTop: '6rem' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '3rem', marginBottom: '3rem' }}>
        <div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', color: 'var(--color-gold)', marginBottom: '1rem', letterSpacing: '0.1em' }}>LUXURIANCE</div>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '12px', lineHeight: 1.8 }}>Crafting eternal beauty since 1924. Our artisans merge ancestral techniques with future-forward vision.</p>
        </div>
        {[
          { title: 'DISCOVER', links: ['Bespoke Services', 'Gift Guide', 'Sustainability', 'Store Locator'] },
          { title: 'INFORMATION', links: ['Privacy Policy', 'Terms of Service', 'Shipping & Returns', 'Contact Us'] },
        ].map(col => (
          <div key={col.title}>
            <div style={{ fontSize: '10px', letterSpacing: '0.2em', color: 'var(--color-gold)', marginBottom: '1.2rem' }}>{col.title}</div>
            {col.links.map(l => (
              <div key={l} style={{ marginBottom: '0.6rem' }}>
                <Link to="/contact" style={{ color: 'var(--color-text-muted)', fontSize: '12px', transition: 'color 0.2s' }}
                  onMouseEnter={e => e.target.style.color = 'var(--color-text-primary)'}
                  onMouseLeave={e => e.target.style.color = 'var(--color-text-muted)'}>{l}</Link>
              </div>
            ))}
          </div>
        ))}
        <div>
          <div style={{ fontSize: '10px', letterSpacing: '0.2em', color: 'var(--color-gold)', marginBottom: '1.2rem' }}>NEWSLETTER</div>
          <div style={{ display: 'flex', gap: '0' }}>
            <input placeholder="Email Address" style={{
              background: '#111', border: '1px solid #2a2a2a', borderRight: 'none',
              color: '#fff', padding: '0.6rem 1rem', fontSize: '12px', flex: 1, outline: 'none',
            }} />
            <button style={{ background: 'var(--color-gold)', border: 'none', padding: '0.6rem 1rem', cursor: 'pointer', color: '#000', fontSize: '12px' }}>→</button>
          </div>
        </div>
      </div>
      <div style={{ borderTop: '1px solid #1e1e1e', paddingTop: '1.5rem', textAlign: 'center', color: 'var(--color-text-muted)', fontSize: '11px' }}>
        © 2024 LUXURIANCE. All Rights Reserved.
      </div>
    </footer>
  );
}