import React from 'react';
import { motion } from 'framer-motion';
import { EditorialRoleSwap } from './EditorialRoleSwap';
import { useRole } from '../context/RoleContext';

const inView = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] },
});

const ABOUT_COPY_BY_ROLE = {
  all: {
    quote: '"I\'m a Fourth-Year B.Tech CSE student bridging full-stack software engineering, applied AI, and data analytics — building scalable systems and executive BI dashboards."',
    p1: "I'm a Fourth-Year B.Tech CSE student building production full-stack applications and applied AI systems alongside end-to-end data analytics solutions. Whether architecting React and Node.js services or uncovering revenue drivers with Python, SQL, and Power BI, I connect engineering execution with business impact.",
    p2: 'My approach pairs clean software architecture with analytical rigor — writing maintainable APIs and ML workflows while transforming raw datasets into normalized SQL queries, DAX measures, and clear visual narratives.',
    logic: 'Clean full-stack architecture, reproducible Python EDA, normalized SQL schemas, and practical DAX modeling over clever tricks.',
    vision: 'Shipping scalable software and AI systems alongside decision-ready Power BI dashboards that solve real engineering and business problems.',
    status: 'Open to SWE, AI & Data Roles',
    focus: 'Full Stack, AI & Data BI',
  },
  swe: {
    quote: '"I\'m a Fourth-Year B.Tech CSE student building practical software systems that are immersive, scalable, and alive."',
    p1: "I'm a Fourth-Year B.Tech CSE student focused on building AI-powered applications and modern web systems. I create solutions using machine learning, full-stack development, and clean system architecture to tackle real-world problems.",
    p2: 'My approach centres on clean code, efficient architecture, and user experiences that feel effortless. I believe the best software is invisible — it just works.',
    logic: 'Clean code, efficient algorithms, and practical system design over clever tricks.',
    vision: 'Building useful software and intelligent systems that solve real problems — not impressive demos.',
    status: 'Open to SWE & AI Internships',
    focus: 'Full Stack & AI',
  },
  data: {
    quote: '"I\'m a Fourth-Year B.Tech CSE student turning raw datasets into structured SQL models, clear narratives, and decision-ready BI dashboards."',
    p1: "I'm a Fourth-Year B.Tech CSE student specializing in data analytics, relational querying, and business intelligence. I use Python, SQL, and Power BI to uncover revenue drivers, operational trends, and customer behavior insights.",
    p2: 'My approach centres on rigorous data cleaning, accurate DAX modeling, and visual clarity. I believe the best analytics turn noisy spreadsheets into immediate, confident decisions.',
    logic: 'Reproducible Python EDA, normalized SQL schemas, and accurate DAX measures over vanity charts.',
    vision: 'Turning raw operational and customer data into clear KPIs and insights that directly guide business strategy.',
    status: 'Open to Data & BI Internships',
    focus: 'Data Analytics & BI',
  },
};

const About = () => {
  const { role } = useRole();
  const copy = ABOUT_COPY_BY_ROLE[role] || ABOUT_COPY_BY_ROLE.all;

  return (
    <section
      id="about"
      aria-label="About Abhisek Singh"
      style={{ background: '#F8F5F1', borderTop: '1px solid #DDD6CE' }}
    >
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 24px' }} className="md:px-12">

        {/* ── Section header ── */}
        <div style={{ paddingTop: '96px', paddingBottom: '64px' }}>
          <motion.p {...inView(0)} className="section-label" style={{ marginBottom: '24px' }}>
            01 — About
          </motion.p>

          {/* Large pull quote */}
          <EditorialRoleSwap swapKey={`about-quote-${role}`}>
            <blockquote
              style={{
                fontFamily: "'Playfair Display', serif",
                fontStyle: 'italic',
                fontWeight: 500,
                fontSize: 'clamp(24px, 3.5vw, 46px)',
                lineHeight: 1.25,
                color: '#111111',
                maxWidth: '940px',
                borderLeft: '2px solid #B96A3C',
                paddingLeft: '28px',
              }}
            >
              {copy.quote}
            </blockquote>
          </EditorialRoleSwap>
        </div>

        {/* ── Thin rule ── */}
        <div className="rule" />

        {/* ── Two-column body ── */}
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 py-16">

          {/* Left — prose */}
          <div className="flex-1">
            <EditorialRoleSwap swapKey={`about-prose-${role}`}>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '17px', lineHeight: 1.85, color: '#444444', marginBottom: '24px', maxWidth: '560px' }}>
                {copy.p1}
              </p>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '17px', lineHeight: 1.85, color: '#444444', maxWidth: '560px' }}>
                {copy.p2}
              </p>

              {/* Philosophy statements */}
              <div style={{ marginTop: '48px', borderTop: '1px solid #EAE5DF', paddingTop: '40px' }}>
                <div style={{ marginBottom: '28px' }}>
                  <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '10px', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#B96A3C', marginBottom: '10px' }}>The Logic</p>
                  <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '15px', color: '#555555', lineHeight: 1.7 }}>{copy.logic}</p>
                </div>
                <div style={{ width: '100%', height: '1px', background: '#EAE5DF', marginBottom: '28px' }} />
                <div>
                  <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '10px', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#B96A3C', marginBottom: '10px' }}>The Vision</p>
                  <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '15px', color: '#555555', lineHeight: 1.7 }}>{copy.vision}</p>
                </div>
              </div>
            </EditorialRoleSwap>
          </div>

          {/* Right — editorial data column */}
          <div className="flex-shrink-0" style={{ width: '100%', maxWidth: '320px' }}>

            {/* CGPA card — editorial number display */}
            <motion.div {...inView(0.15)} style={{ borderTop: '1px solid #DDD6CE', paddingTop: '24px', marginBottom: '32px' }}>
              <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '10px', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#999', marginBottom: '8px' }}>Academic Excellence</p>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                <span style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: '64px', color: '#111111', lineHeight: 1 }}>8.08</span>
                <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '12px', color: '#B96A3C', letterSpacing: '0.1em', textTransform: 'uppercase' }}>CGPA</span>
              </div>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', color: '#666', marginTop: '6px' }}>4th Year B.Tech Computer Science &amp; Engineering</p>
            </motion.div>

            <div style={{ height: '1px', background: '#DDD6CE', marginBottom: '32px' }} />

            {/* Status */}
            <motion.div {...inView(0.25)} style={{ marginBottom: '32px' }}>
              <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '10px', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#999', marginBottom: '12px' }}>Current Status</p>
              <EditorialRoleSwap swapKey={`about-status-${role}`}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', border: '1px solid #DDD6CE', padding: '8px 14px' }}>
                  <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#B96A3C', animation: 'pulse 2s infinite' }} />
                  <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '11px', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#B96A3C' }}>{copy.status}</span>
                </div>
              </EditorialRoleSwap>
            </motion.div>

            <div style={{ height: '1px', background: '#DDD6CE', marginBottom: '32px' }} />

            {/* Location / focus */}
            <motion.div {...inView(0.35)}>
              {[
                { label: 'Location', value: 'India' },
                { label: 'Focus', value: copy.focus, dynamic: true },
                { label: 'Year', value: 'Fourth-Year B.Tech CSE' },
              ].map(({ label, value, dynamic }) => (
                <div key={label} style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '16px', marginBottom: '16px', borderBottom: '1px solid #EAE5DF' }}>
                  <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '10px', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#999' }}>{label}</span>
                  {dynamic ? (
                    <EditorialRoleSwap swapKey={`about-focus-${role}`}>
                      <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', color: '#111111', fontWeight: 500 }}>{value}</span>
                    </EditorialRoleSwap>
                  ) : (
                    <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', color: '#111111', fontWeight: 500 }}>{value}</span>
                  )}
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      <style>{`@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }`}</style>
    </section>
  );
};

export default About;
