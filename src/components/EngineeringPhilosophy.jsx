import React from 'react';
import { motion } from 'framer-motion';
import CodeAnnotation, { S_SYSTEMS_THINKING, S_DATA_ANALYTICS } from './CodeAnnotation';
import { EditorialRoleSwap } from './EditorialRoleSwap';
import { useRole } from '../context/RoleContext';

const inView = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] },
});

const PHILOSOPHY_COPY_BY_ROLE = {
  all: {
    sectionLabel: '02 — Engineering & Analytics Philosophy',
    quote: '"I build production software, AI workflows, and Power BI analytics that solve real problems — uniting scalable engineering with Python, SQL, and business intelligence."',
    leftTitle: 'My Engineering & Analytical Approach',
    leftP1: 'I approach every project by framing both the system requirements and the underlying business question. Whether designing a full-stack API or profiling a 40K-row dataset, clarity of purpose comes before code or charts.',
    leftP2: 'Clean software architecture, reproducible Python exploratory analysis, structured SQL queries, and disciplined DAX modeling matter more than clever tricks or vanity dashboards.',
    rightTitle: 'Learning Focus & Long-Term Goals',
    rightP1: 'Currently deepening expertise across production AI/ML applications and end-to-end Business Intelligence — connecting backend engineering with Python, MySQL, and executive Power BI storytelling.',
    rightP2: 'Long-term goal: building intelligent software products and insight-driven analytics systems that empower teams to act quickly and confidently on real-world data.',
    annotationLabel: 'systems thinking',
  },
  swe: {
    sectionLabel: '02 — Engineering Philosophy',
    quote: '"I don\'t build software to impress people. I build software that solves real problems through thoughtful engineering, scalable architecture, and clean user experiences."',
    leftTitle: 'My Engineering Approach',
    leftP1: 'I approach every problem by first understanding the users and the constraints. What is the actual problem being solved? What tradeoffs matter most here? Only then does the code begin.',
    leftP2: 'Clean architecture, readable code, and practical design decisions matter more than clever tricks or over-engineering. Code is read far more often than it is written — so clarity is a feature.',
    rightTitle: 'Learning Focus & Long-Term Goals',
    rightP1: 'Currently deepening expertise in AI/ML systems — specifically how models move from research environments into production with real performance constraints and real users.',
    rightP2: "Long-term goal: building intelligent systems that are accessible, performant, and genuinely useful — the kind of software that makes people's days easier without them noticing the engineering behind it.",
    annotationLabel: 'systems thinking',
  },
  data: {
    sectionLabel: '02 — Analytical Philosophy',
    quote: '"I don\'t build dashboards to show pretty charts. I build analytical models that answer real business questions through clean data, SQL rigor, and visual clarity."',
    leftTitle: 'My Analytical Approach',
    leftP1: 'I start every dataset by framing the business question and auditing data quality. What metric actually drives revenue, retention, or operational efficiency? Only after validating the grain does modeling begin.',
    leftP2: 'Reproducible Python EDA, clean MySQL transformations, and star-schema DAX measures matter more than crowded visuals — every KPI on a dashboard should earn its space.',
    rightTitle: 'Learning Focus & Long-Term Goals',
    rightP1: 'Currently deepening expertise in end-to-end Business Intelligence — moving smoothly from raw CSV and relational databases through Python cleaning to executive Power BI reporting.',
    rightP2: 'Long-term goal: partnering with product and operations teams to surface hidden growth opportunities, diagnose bottlenecks, and turn complex datasets into confident decisions.',
    annotationLabel: 'analytical workflow',
  },
};

const EngineeringPhilosophy = () => {
  const { role } = useRole();
  const copy = PHILOSOPHY_COPY_BY_ROLE[role] || PHILOSOPHY_COPY_BY_ROLE.all;

  return (
    <section
      id="philosophy"
      aria-label="Engineering Philosophy"
      style={{ background: '#F0ECE6', borderTop: '1px solid #DDD6CE' }}
    >
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 24px' }} className="md:px-12">

        <div style={{ paddingTop: '96px', paddingBottom: '64px' }}>
          {/* Section label */}
          <EditorialRoleSwap swapKey={`phil-label-${role}`}>
            <p className="section-label" style={{ marginBottom: '40px' }}>
              {copy.sectionLabel}
            </p>
          </EditorialRoleSwap>

          {/* Large serif statement */}
          <EditorialRoleSwap swapKey={`phil-quote-${role}`}>
            <blockquote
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
              {copy.quote}
            </blockquote>
          </EditorialRoleSwap>

          {/* Full-width thin rule */}
          <motion.div {...inView(0.2)} className="rule" style={{ marginBottom: '64px' }} />

          {/* Two-column explanation */}
          <EditorialRoleSwap swapKey={`phil-cols-${role}`}>
            <div className="flex flex-col md:flex-row gap-12 md:gap-20 lg:gap-32">

              {/* Left — approach */}
              <div className="flex-1">
                <h3 style={{ fontFamily: "'DM Mono', monospace", fontSize: '11px', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#B96A3C', marginBottom: '20px' }}>
                  {copy.leftTitle}
                </h3>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '16px', lineHeight: 1.85, color: '#444444', marginBottom: '20px' }}>
                  {copy.leftP1}
                </p>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '16px', lineHeight: 1.85, color: '#444444' }}>
                  {copy.leftP2}
                </p>
              </div>

              {/* Vertical divider — desktop only */}
              <div className="hidden md:block" style={{ width: '1px', background: '#DDD6CE', flexShrink: 0 }} />

              {/* Right — learning & goals */}
              <div className="flex-1">
                <h3 style={{ fontFamily: "'DM Mono', monospace", fontSize: '11px', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#B96A3C', marginBottom: '20px' }}>
                  {copy.rightTitle}
                </h3>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '16px', lineHeight: 1.85, color: '#444444', marginBottom: '20px' }}>
                  {copy.rightP1}
                </p>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '16px', lineHeight: 1.85, color: '#444444' }}>
                  {copy.rightP2}
                </p>
              </div>
            </div>
          </EditorialRoleSwap>

          {/* Code annotation — right-aligned */}
          <div className="flex justify-end" style={{ marginTop: '48px' }}>
            <EditorialRoleSwap swapKey={`phil-code-${role}`}>
              <CodeAnnotation
                snippet={role === 'data' ? S_DATA_ANALYTICS : S_SYSTEMS_THINKING}
                label={copy.annotationLabel}
                bg="ivory"
                style={{ maxWidth: '280px' }}
              />
            </EditorialRoleSwap>
          </div>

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
};

export default EngineeringPhilosophy;
