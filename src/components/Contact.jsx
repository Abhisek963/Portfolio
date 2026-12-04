import React from 'react';
import { motion } from 'framer-motion';
import CodeAnnotation, { S_CRAFTSMANSHIP } from './CodeAnnotation';
import { useRole } from '../context/RoleContext';

const inView = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] },
});

const SOCIALS = [
  { label: 'GitHub', href: 'https://github.com/Abhisek963' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/abhisek-singh-555b1b291' },
  { label: 'Resume', href: '/resume.pdf', newTab: true },
];

const AVAILABILITY_BY_ROLE = {
  all: 'Based in India · Available for remote and on-site Software Engineering, AI & Data Analytics opportunities.',
  swe: 'Based in India · Available for remote and on-site Software Engineering & AI opportunities.',
  data: 'Based in India · Available for remote and on-site Data Analytics & Business Intelligence opportunities.',
};

const Contact = () => {
  const { role } = useRole();
  const availability = AVAILABILITY_BY_ROLE[role] || AVAILABILITY_BY_ROLE.all;

  return (
  <section
    id="contact"
    aria-label="Contact Abhisek Singh"
    style={{ background: '#F8F5F1', borderTop: '1px solid #DDD6CE' }}
  >
    <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 24px' }} className="md:px-12">
      <div style={{ paddingTop: '96px', paddingBottom: '112px' }}>

        {/* Section label */}
        <motion.p {...inView(0)} className="section-label" style={{ marginBottom: '40px' }}>
          08 — Contact
        </motion.p>

        {/* Large editorial statement */}
        <motion.h2
          {...inView(0.1)}
          style={{
            fontFamily: "'Playfair Display', serif",
            fontWeight: 800,
            fontSize: 'clamp(40px, 7vw, 110px)',
            lineHeight: 0.95,
            letterSpacing: '-0.02em',
            color: '#111111',
            marginBottom: '32px',
          }}
        >
          Let's Build
          <br />
          <em style={{ fontStyle: 'italic', color: '#B96A3C' }}>Something</em>
          <br />
          Meaningful.
        </motion.h2>

        <motion.p {...inView(0.2)} style={{ fontFamily: "'Inter', sans-serif", fontSize: '17px', lineHeight: 1.8, color: '#666666', maxWidth: '480px', marginBottom: '64px' }}>
          Open to internships, collaborations, and conversations that lead somewhere worthwhile.
        </motion.p>

        {/* Thin rule */}
        <motion.div {...inView(0.28)} className="rule" style={{ marginBottom: '48px' }} />

        {/* Email — large typographic link */}
        <motion.div {...inView(0.35)} style={{ marginBottom: '48px' }}>
          <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '10px', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#999', marginBottom: '14px' }}>Email</p>
          <a
            href="mailto:noname20040224@gmail.com"
            aria-label="Send email to Abhisek Singh"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(18px, 2.8vw, 36px)',
              fontWeight: 500,
              color: '#111111',
              textDecoration: 'none',
              borderBottom: '1px solid #DDD6CE',
              paddingBottom: '4px',
              display: 'inline-block',
              transition: 'color 0.3s, border-color 0.3s',
            }}
            onMouseEnter={e => { e.currentTarget.style.color = '#B96A3C'; e.currentTarget.style.borderColor = '#B96A3C'; }}
            onMouseLeave={e => { e.currentTarget.style.color = '#111111'; e.currentTarget.style.borderColor = '#DDD6CE'; }}
          >
            noname20040224@gmail.com
          </a>
        </motion.div>

        {/* Social links */}
        <motion.div {...inView(0.42)} style={{ display: 'flex', flexWrap: 'wrap', gap: '24px', marginBottom: '56px', alignItems: 'center' }}>
          <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '10px', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#999' }}>Find me on</span>
          {SOCIALS.map(({ label, href, newTab }) => (
            <a
              key={label}
              href={href}
              target={newTab ? '_blank' : undefined}
              rel={newTab ? 'noopener noreferrer' : undefined}
              aria-label={`Abhisek Singh on ${label}`}
              className="underline-slide"
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: '13px',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                color: '#111111',
                textDecoration: 'none',
                transition: 'color 0.25s',
              }}
              onMouseEnter={e => e.currentTarget.style.color = '#B96A3C'}
              onMouseLeave={e => e.currentTarget.style.color = '#111111'}
            >
              {label}
            </a>
          ))}
        </motion.div>

        {/* Code annotation — Minimal Craftsmanship */}
        <motion.div {...inView(0.46)} style={{ marginBottom: '48px' }}>
          <CodeAnnotation
            snippet={S_CRAFTSMANSHIP}
            label="minimal craftsmanship"
            bg="transparent"
            delay={0}
            style={{ maxWidth: '220px' }}
          />
        </motion.div>

        {/* Professional closing statement */}
        <motion.div {...inView(0.5)} style={{ borderTop: '1px solid #EAE5DF', paddingTop: '32px' }}>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '14px', color: '#999', lineHeight: 1.7 }}>
            {availability}
          </p>
        </motion.div>
      </div>
    </div>
  </section>
  );
};

export default Contact;
