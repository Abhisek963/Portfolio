import React from 'react';
import { motion } from 'framer-motion';
import CodeAnnotation, { S_SYSTEMS_THINKING } from './CodeAnnotation';

const inView = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] },
});

const EngineeringPhilosophy = () => (
  <section
    id="philosophy"
    aria-label="Engineering Philosophy"
    style={{ background: '#F0ECE6', borderTop: '1px solid #DDD6CE' }}
  >
    <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 24px' }} className="md:px-12">

      <div style={{ paddingTop: '96px', paddingBottom: '64px' }}>
        {/* Section label */}
        <motion.p {...inView(0)} className="section-label" style={{ marginBottom: '40px' }}>
          02 — Engineering Philosophy
        </motion.p>

        {/* Large serif statement */}
        <motion.blockquote
          {...inView(0.12)}
          style={{
            fontFamily: "'Playfair Display', serif",
            fontStyle: 'italic',
            fontWeight: 600,
            fontSize: 'clamp(26px, 3.8vw, 52px)',
            lineHeight: 1.2,
            color: '#111111',
            maxWidth: '1000px',
            marginBottom: '64px',
          }}
        >
          "I don't build software to impress people. I build software that solves real problems through thoughtful engineering, scalable architecture, and clean user experiences."
        </motion.blockquote>

        {/* Full-width thin rule */}
        <motion.div {...inView(0.2)} className="rule" style={{ marginBottom: '64px' }} />

        {/* Two-column explanation */}
        <div className="flex flex-col md:flex-row gap-12 md:gap-20 lg:gap-32">

          {/* Left — engineering approach */}
          <div className="flex-1">
            <motion.h3 {...inView(0.25)} style={{ fontFamily: "'DM Mono', monospace", fontSize: '11px', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#B96A3C', marginBottom: '20px' }}>
              My Engineering Approach
            </motion.h3>
            <motion.p {...inView(0.35)} style={{ fontFamily: "'Inter', sans-serif", fontSize: '16px', lineHeight: 1.85, color: '#444444', marginBottom: '20px' }}>
              I approach every problem by first understanding the users and the constraints. What is the actual problem being solved? What tradeoffs matter most here? Only then does the code begin.
            </motion.p>
            <motion.p {...inView(0.42)} style={{ fontFamily: "'Inter', sans-serif", fontSize: '16px', lineHeight: 1.85, color: '#444444' }}>
              Clean architecture, readable code, and practical design decisions matter more than clever tricks or over-engineering. Code is read far more often than it is written — so clarity is a feature.
            </motion.p>
          </div>

          {/* Vertical divider — desktop only */}
          <div className="hidden md:block" style={{ width: '1px', background: '#DDD6CE', flexShrink: 0 }} />

          {/* Right — learning & goals */}
          <div className="flex-1">
            <motion.h3 {...inView(0.25)} style={{ fontFamily: "'DM Mono', monospace", fontSize: '11px', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#B96A3C', marginBottom: '20px' }}>
              Learning Focus &amp; Long-Term Goals
            </motion.h3>
            <motion.p {...inView(0.35)} style={{ fontFamily: "'Inter', sans-serif", fontSize: '16px', lineHeight: 1.85, color: '#444444', marginBottom: '20px' }}>
              Currently deepening expertise in AI/ML systems — specifically how models move from research environments into production with real performance constraints and real users.
            </motion.p>
            <motion.p {...inView(0.42)} style={{ fontFamily: "'Inter', sans-serif", fontSize: '16px', lineHeight: 1.85, color: '#444444' }}>
              Long-term goal: building intelligent systems that are accessible, performant, and genuinely useful — the kind of software that makes people's days easier without them noticing the engineering behind it.
            </motion.p>
          </div>
        </div>

        {/* Code annotation — Systems Thinking, right-aligned */}
        <motion.div
          {...inView(0.55)}
          className="flex justify-end"
          style={{ marginTop: '48px' }}
        >
          <CodeAnnotation
            snippet={S_SYSTEMS_THINKING}
            label="systems thinking"
            bg="ivory"
            style={{ maxWidth: '260px' }}
          />
        </motion.div>

        {/* Bottom accent line */}
        <motion.div
          {...inView(0.65)}
          style={{ marginTop: '32px', display: 'flex', alignItems: 'center', gap: '16px' }}
        >
          <div style={{ width: '32px', height: '1px', background: '#B96A3C' }} />
          <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '10px', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#999' }}>Built on first principles</span>
        </motion.div>
      </div>
    </div>
  </section>
);

export default EngineeringPhilosophy;
