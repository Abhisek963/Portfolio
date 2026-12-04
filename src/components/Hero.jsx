import React from 'react';
import { motion } from 'framer-motion';
import HeroCodeBlock from './HeroCodeBlock';
import CodeAnnotation, { S_BUILDERS_PHILOSOPHY, S_DATA_ANALYTICS } from './CodeAnnotation';
import RoleSwitcher from './RoleSwitcher';
import { EditorialRoleSwap } from './EditorialRoleSwap';
import { useRole } from '../context/RoleContext';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] },
});

const HERO_COPY_BY_ROLE = {
  all: {
    eyebrow: 'Software Engineer · AI & Data Analytics',
    subheadline: 'Fourth-Year B.Tech CSE · Full Stack, AI & Data Analytics · India',
    bio: 'Bridging full-stack software engineering, applied AI, and data analytics to build scalable applications and executive BI solutions that turn raw data and complex problems into real-world impact.',
    projectCount: '5+',
    projectLabel: 'Featured Projects',
  },
  swe: {
    eyebrow: 'Software Engineer & AI Builder',
    subheadline: 'Fourth-Year B.Tech CSE · Full Stack & AI · India',
    bio: 'Building practical software systems that are scalable, purposeful, and solve real-world problems through thoughtful engineering.',
    projectCount: '3+',
    projectLabel: 'SWE & AI Projects',
  },
  data: {
    eyebrow: 'Data Analyst & BI Developer',
    subheadline: 'Fourth-Year B.Tech CSE · Python, SQL & Power BI · India',
    bio: 'Transforming raw datasets into clean data models, actionable SQL insights, and executive Power BI dashboards that drive business decisions.',
    projectCount: '2+',
    projectLabel: 'BI Case Studies',
  },
};

const Hero = () => {
  const { role } = useRole();
  const copy = HERO_COPY_BY_ROLE[role] || HERO_COPY_BY_ROLE.all;

  return (
    <section
      id="hero"
      aria-label="Hero"
      style={{ background: '#F8F5F1', minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: '80px', position: 'relative' }}
    >
      <div
        style={{ maxWidth: '1400px', margin: '0 auto', width: '100%', padding: '0 24px' }}
        className="md:px-12"
      >
        {/* ── Main grid ── */}
        <div className="flex flex-col lg:flex-row lg:items-center items-start gap-12 lg:gap-16 xl:gap-24 py-16 lg:py-24">

          {/* ─── Left column — editorial copy ─── */}
          <div className="flex-1 flex flex-col justify-center">

            {/* Quick Role-Lens Switcher at the very top */}
            <motion.div
              {...fadeUp(0.05)}
              style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px', marginBottom: '24px' }}
            >
              <span style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: '10px',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: '#999999',
              }}>
                Lens
              </span>
              <RoleSwitcher layoutId="heroActiveRolePill" compact showCounts={false} />
            </motion.div>

            {/* Eyebrow */}
            <EditorialRoleSwap swapKey={`eyebrow-${role}`}>
              <p
                style={{
                  fontFamily: "'DM Mono', monospace",
                  fontSize: '12px',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: '#B96A3C',
                  marginBottom: '28px',
                }}
              >
                {copy.eyebrow}
              </p>
            </EditorialRoleSwap>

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
            <EditorialRoleSwap swapKey={`sub-${role}`}>
              <p
                style={{
                  fontFamily: "'DM Mono', monospace",
                  fontSize: '12px',
                  color: '#666666',
                  letterSpacing: '0.06em',
                  marginBottom: '24px',
                }}
              >
                {copy.subheadline}
              </p>
            </EditorialRoleSwap>

            {/* Bio */}
            <EditorialRoleSwap swapKey={`bio-${role}`}>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '17px',
                  lineHeight: '1.75',
                  color: '#555555',
                  maxWidth: '500px',
                  marginBottom: '44px',
                }}
              >
                {copy.bio}
              </p>
            </EditorialRoleSwap>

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

            {/* Code annotation — adapts to active role */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 1.0, ease: [0.16, 1, 0.3, 1] }}
              style={{ marginTop: '40px' }}
            >
              <EditorialRoleSwap swapKey={`hero-code-${role}`}>
                <CodeAnnotation
                  snippet={role === 'data' ? S_DATA_ANALYTICS : S_BUILDERS_PHILOSOPHY}
                  label={role === 'data' ? 'analytical workflow' : "builder's philosophy"}
                  bg="transparent"
                />
              </EditorialRoleSwap>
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
              <HeroCodeBlock key={role} activeRole={role} />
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
                16 snippets expressing how I think across engineering and data. Not tutorials — philosophy.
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
            { value: copy.projectCount, label: copy.projectLabel, dynamic: true },
            { value: '8', label: 'Tech Categories' },
            { value: '4th Year', label: 'B.Tech CSE · Class of 2027' },
          ].map(({ value, label, dynamic }) => (
            <div key={label}>
              {dynamic ? (
                <EditorialRoleSwap swapKey={`stat-${role}`}>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '28px', fontWeight: 700, color: '#111111', lineHeight: 1.1 }}>
                    {value}
                  </div>
                  <div style={{ fontFamily: "'DM Mono', monospace", fontSize: '10px', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#999', marginTop: '4px' }}>
                    {label}
                  </div>
                </EditorialRoleSwap>
              ) : (
                <>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '28px', fontWeight: 700, color: '#111111', lineHeight: 1.1 }}>
                    {value}
                  </div>
                  <div style={{ fontFamily: "'DM Mono', monospace", fontSize: '10px', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#999', marginTop: '4px' }}>
                    {label}
                  </div>
                </>
              )}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
