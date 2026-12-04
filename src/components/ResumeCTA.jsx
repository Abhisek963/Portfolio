import React from 'react';
import { motion } from 'framer-motion';

const inView = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] },
});

const ResumeCTA = () => (
  <section
    id="resume"
    aria-label="Resume Download"
    style={{ background: '#F0ECE6', borderTop: '1px solid #DDD6CE' }}
  >
    <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 24px' }} className="md:px-12">
      <div style={{ paddingTop: '96px', paddingBottom: '96px' }}>

        {/* Large statement */}
        <motion.h2
          {...inView(0)}
          style={{
            fontFamily: "'Playfair Display', serif",
            fontWeight: 800,
            fontSize: 'clamp(36px, 6vw, 88px)',
            lineHeight: 1.0,
            letterSpacing: '-0.02em',
            color: '#111111',
            marginBottom: '24px',
          }}
        >
          Interested in
          <br />
          <em style={{ fontStyle: 'italic', color: '#B96A3C' }}>my work?</em>
        </motion.h2>

        <motion.p {...inView(0.12)} style={{ fontFamily: "'Inter', sans-serif", fontSize: '18px', lineHeight: 1.7, color: '#666666', maxWidth: '560px', marginBottom: '48px' }}>
          Download my resume to learn more about my Fourth-Year B.Tech CSE background, full-stack &amp; AI systems, and Data Analytics / BI projects.
        </motion.p>

        {/* Thin rule */}
        <motion.div {...inView(0.18)} className="rule" style={{ marginBottom: '48px' }} />

        {/* Action buttons */}
        <motion.div {...inView(0.25)} style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Download Abhisek Singh's resume"
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: '12px',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              background: '#111111',
              color: '#F8F5F1',
              padding: '16px 32px',
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              transition: 'background 0.25s',
            }}
            onMouseEnter={e => e.currentTarget.style.background = '#B96A3C'}
            onMouseLeave={e => e.currentTarget.style.background = '#111111'}
          >
            Download Resume ↓
          </a>
          <a
            href="https://github.com/Abhisek963"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit Abhisek's GitHub profile"
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: '12px',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: '#111111',
              border: '1px solid #DDD6CE',
              padding: '16px 32px',
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              transition: 'border-color 0.25s, color 0.25s',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = '#B96A3C'; e.currentTarget.style.color = '#B96A3C'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = '#DDD6CE'; e.currentTarget.style.color = '#111111'; }}
          >
            GitHub ↗
          </a>
          <a
            href="https://linkedin.com/in/abhisek-singh-555b1b291"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit Abhisek's LinkedIn profile"
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: '12px',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: '#111111',
              border: '1px solid #DDD6CE',
              padding: '16px 32px',
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              transition: 'border-color 0.25s, color 0.25s',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = '#B96A3C'; e.currentTarget.style.color = '#B96A3C'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = '#DDD6CE'; e.currentTarget.style.color = '#111111'; }}
          >
            LinkedIn ↗
          </a>
        </motion.div>
      </div>
    </div>
  </section>
);

export default ResumeCTA;
