import React from 'react';

const NAV_LINKS = [
  { label: 'About',   href: '#about' },
  { label: 'Work',    href: '#projects' },
  { label: 'Stack',   href: '#stack' },
  { label: 'Contact', href: '#contact' },
];

const Footer = () => (
  <footer
    aria-label="Site footer"
    style={{ background: '#F0ECE6', borderTop: '1px solid #DDD6CE' }}
  >
    <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 24px' }} className="md:px-12">

      {/* Top row — large signature */}
      <div style={{ paddingTop: '64px', paddingBottom: '40px', borderBottom: '1px solid #DDD6CE', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '24px' }}>
        <p style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', fontWeight: 700, fontSize: 'clamp(48px, 8vw, 96px)', color: '#111111', lineHeight: 1, letterSpacing: '-0.02em' }}>
          A.S
        </p>
        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '14px', lineHeight: 1.7, color: '#666666', maxWidth: '320px', textAlign: 'right' }}>
          Software Engineer &amp; AI Builder.<br />
          Building thoughtful systems, one commit at a time.
        </p>
      </div>

      {/* Bottom row */}
      <div style={{ paddingTop: '24px', paddingBottom: '40px', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '16px' }}>

        {/* Copyright */}
        <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '11px', letterSpacing: '0.08em', color: '#999' }}>
          © 2025 Abhisek Singh. Built with React.
        </p>

        {/* Nav links */}
        <nav aria-label="Footer navigation">
          <ul style={{ listStyle: 'none', display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
            {NAV_LINKS.map(({ label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  style={{
                    fontFamily: "'DM Mono', monospace",
                    fontSize: '11px',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: '#666',
                    textDecoration: 'none',
                    transition: 'color 0.25s',
                  }}
                  onMouseEnter={e => e.currentTarget.style.color = '#B96A3C'}
                  onMouseLeave={e => e.currentTarget.style.color = '#666'}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  </footer>
);

export default Footer;
