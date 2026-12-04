import React from 'react';
import { EditorialRoleSwap } from './EditorialRoleSwap';
import { useRole } from '../context/RoleContext';

const NAV_LINKS = [
  { label: 'About',   href: '#about' },
  { label: 'Work',    href: '#projects' },
  { label: 'Stack',   href: '#stack' },
  { label: 'Contact', href: '#contact' },
];

const FOOTER_TAGLINE_BY_ROLE = {
  all: {
    title: 'Software Engineer, AI Builder & Data Analyst.',
    subtitle: 'Building scalable systems and insight-driven Power BI dashboards.',
  },
  swe: {
    title: 'Software Engineer & AI Builder.',
    subtitle: 'Building thoughtful systems, one commit at a time.',
  },
  data: {
    title: 'Data Analyst & BI Developer.',
    subtitle: 'Turning raw datasets into SQL insights and Power BI dashboards.',
  },
};

const Footer = () => {
  const { role } = useRole();
  const tagline = FOOTER_TAGLINE_BY_ROLE[role] || FOOTER_TAGLINE_BY_ROLE.all;

  return (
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
          <EditorialRoleSwap swapKey={`footer-${role}`}>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '14px', lineHeight: 1.7, color: '#666666', maxWidth: '340px', textAlign: 'right' }}>
              {tagline.title}<br />
              {tagline.subtitle}
            </p>
          </EditorialRoleSwap>
        </div>

        {/* Bottom row */}
        <div style={{ paddingTop: '24px', paddingBottom: '40px', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '16px' }}>

          {/* Copyright */}
          <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '11px', letterSpacing: '0.08em', color: '#999' }}>
            © 2026 Abhisek Singh. Built with React.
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
};

export default Footer;
