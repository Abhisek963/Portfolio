import React from 'react';
import { motion } from 'framer-motion';
import HeroCodeBlock from './HeroCodeBlock';
import CodeAnnotation, { S_BUILDERS_PHILOSOPHY } from './CodeAnnotation';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] },
});

const Hero = () => (
  <section
    id="hero"
    aria-label="Hero"
    style={{ background: '#F8F5F1', minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: '80px' }}
  >
    <div style={{ maxWidth: '1400px', margin: '0 auto', width: '100%', padding: '0 24px' }}
      className="md:px-12">

      {/* ── Main grid ── */}
      <div className="flex flex-col lg:flex-row lg:items-center items-start gap-12 lg:gap-16 xl:gap-24 py-16 lg:py-24">

        {/* ─── Left column — editorial copy ─── */}
        <div className="flex-1 flex flex-col justify-center">

          {/* Eyebrow */}
          <motion.p {...fadeUp(0.1)} style={{
            fontFamily: "'DM Mono', monospace",
            fontSize: '12px',
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: '#B96A3C',
            marginBottom: '28px',
          }}>
            Software Engineer &amp; AI Builder
          </motion.p>

          {/* H1 — oversized editorial name */}
          <div style={{ overflow: 'hidden', marginBottom: '4px' }}>
            <motion.h1
              initial={{ y: '105%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 1.1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 900,
                lineHeight: 0.92,
                letterSpacing: '-0.02em',
                color: '#111111',
                fontSize: 'clamp(64px, 9vw, 148px)',
                display: 'block',
              }}
            >
              Abhisek
            </motion.h1>
          </div>

          <div style={{ overflow: 'hidden', marginBottom: '44px' }}>
            <motion.span
              initial={{ y: '105%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 1.1, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
              style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 400,
                fontStyle: 'italic',
                lineHeight: 0.92,
                letterSpacing: '-0.02em',
                color: '#B96A3C',
                fontSize: 'clamp(64px, 9vw, 148px)',
                display: 'block',
              }}
            >
              Singh.
            </motion.span>
          </div>

          {/* Role descriptor */}
          <motion.p {...fadeUp(0.55)} style={{
            fontFamily: "'DM Mono', monospace",
            fontSize: '12px',
            color: '#666666',
            letterSpacing: '0.06em',
            marginBottom: '24px',
          }}>
            B.Tech Computer Science · Full Stack &amp; AI · India
          </motion.p>

          {/* Bio */}
          <motion.p {...fadeUp(0.68)} style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '17px',
            lineHeight: '1.75',
            color: '#555555',
            maxWidth: '460px',
            marginBottom: '44px',
          }}>
            Building practical software systems that are scalable, purposeful, and solve real-world problems through thoughtful engineering.
          </motion.p>

          {/* CTAs */}
          <motion.div {...fadeUp(0.80)} className="flex flex-wrap gap-4 items-center">
            <a
              href="#projects"
              aria-label="View my work"
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: '11px',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                background: '#111111',
                color: '#F8F5F1',
                padding: '14px 28px',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                transition: 'background 0.25s ease',
              }}
              onMouseEnter={e => e.currentTarget.style.background = '#B96A3C'}
              onMouseLeave={e => e.currentTarget.style.background = '#111111'}
            >
              View Work <span>↓</span>
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Download resume"
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: '11px',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: '#111111',
                padding: '14px 28px',
                border: '1px solid #DDD6CE',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                transition: 'border-color 0.25s ease, color 0.25s ease',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = '#B96A3C'; e.currentTarget.style.color = '#B96A3C'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = '#DDD6CE'; e.currentTarget.style.color = '#111111'; }}
            >
              Resume ↗
            </a>
          </motion.div>

          {/* Code annotation — Builder's Philosophy */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.0, ease: [0.16, 1, 0.3, 1] }}
            style={{ marginTop: '40px' }}
          >
            <CodeAnnotation
              snippet={S_BUILDERS_PHILOSOPHY}
              label="builder's philosophy"
              bg="transparent"
            />
          </motion.div>

          {/* Scroll hint */}
          <motion.div {...fadeUp(1.2)} className="hidden lg:flex items-center gap-3 mt-10">
            <div style={{ width: '40px', height: '1px', background: '#DDD6CE' }} />
            <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '10px', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#BBBBBB' }}>Scroll</span>
          </motion.div>
        </div>

        {/* ─── Right column — code block visual ─── */}
        <div
          className="w-full lg:flex-shrink-0"
          style={{ maxWidth: '520px' }}
        >
          {/* Code block reveal */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <HeroCodeBlock />
          </motion.div>

          {/* Caption below code block */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.9 }}
            style={{ marginTop: '20px', display: 'flex', alignItems: 'flex-start', gap: '12px' }}
          >
            <div style={{ width: '20px', height: '1px', background: '#DDD6CE', marginTop: '8px', flexShrink: 0 }} />
            <p style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '13px',
              lineHeight: 1.65,
              color: '#999999',
              fontStyle: 'italic',
            }}>
              10 snippets expressing how I think as an engineer. Not tutorials — philosophy.
            </p>
          </motion.div>
        </div>
      </div>

      {/* ── Stats bar ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.1 }}
        style={{ borderTop: '1px solid #DDD6CE', paddingTop: '32px', paddingBottom: '48px' }}
        className="flex flex-wrap gap-8 md:gap-16"
      >
        {[
          { value: '8.08', label: 'CGPA' },
          { value: '2+', label: 'Live Projects' },
          { value: '7+', label: 'Tech Categories' },
          { value: '2027', label: 'Graduating Year' },
        ].map(({ value, label }) => (
          <div key={label}>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '28px', fontWeight: 700, color: '#111111', lineHeight: 1.1 }}>
              {value}
            </div>
            <div style={{ fontFamily: "'DM Mono', monospace", fontSize: '10px', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#999', marginTop: '4px' }}>
              {label}
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  </section>
);

export default Hero;
