import React from 'react';
import { motion } from 'framer-motion';

/**
 * CodeAnnotation
 * ─────────────────────────────────────────────────────────────
 * A pure editorial design element — decorative, not interactive.
 * Place it sparingly as a visual annotation alongside content.
 *
 * Props:
 *  snippet   — array of strings, one per line
 *  label     — tiny DM Mono caption above the block (optional)
 *  bg        — 'transparent' | 'ivory' | 'warm' (default: 'transparent')
 *  delay     — framer-motion entrance delay (default: 0)
 *  className — additional Tailwind classes (optional)
 *  style     — additional inline styles (optional)
 */

const BG = {
  transparent: 'transparent',
  ivory:       '#F8F5F1',
  warm:        '#F0ECE6',
};

const CodeAnnotation = ({
  snippet = [],
  label,
  bg = 'transparent',
  delay = 0,
  className = '',
  style = {},
}) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-40px' }}
    transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    className={className}
    style={{ display: 'inline-flex', flexDirection: 'column', gap: '8px', ...style }}
    aria-hidden="true"   /* purely decorative — hidden from screen readers */
  >
    {/* Optional label */}
    {label && (
      <span style={{
        fontFamily:    "'DM Mono', monospace",
        fontSize:      '10px',
        letterSpacing: '0.12em',
        textTransform: 'uppercase',
        color:         '#B96A3C',
        opacity:       0.7,
      }}>
        {label}
      </span>
    )}

    {/* Code block */}
    <div style={{
      border:     '1px solid #DDD6CE',
      padding:    '14px 18px',
      background: BG[bg] || bg,
    }}>
      <pre style={{
        fontFamily:  "'DM Mono', 'JetBrains Mono', monospace",
        fontSize:    '12px',
        lineHeight:  '1.85',
        color:       '#111111',
        margin:      0,
        opacity:     0.72,
        whiteSpace:  'pre',
        overflowX:   'auto',
        letterSpacing: '0.01em',
      }}>
        {snippet.join('\n')}
      </pre>
    </div>
  </motion.div>
);

/* ─── Named snippet presets ─────────────────────────────────────────────── */

/** Snippet 10 — Builder's Philosophy (Hero) */
export const S_BUILDERS_PHILOSOPHY = [
  'if idea:',
  '    build()',
  '',
  'while building:',
  '    learn()',
];

/** Snippet 11 — Systems Thinking (Philosophy section) */
export const S_SYSTEMS_THINKING = [
  'def solve(problem):',
  '    observe()',
  '    decompose()',
  '    architect()',
  '    implement()',
  '    iterate()',
];

/** Snippet 03 — AI Workflow (Project 01: AI Resume Builder) */
export const S_AI_WORKFLOW = [
  'def build_ai(data):',
  '    preprocess(data)',
  '    train(model)',
  '    evaluate(results)',
  '    deploy(api)',
  '    learn(feedback)',
];

/** Snippet 01 — Engineering Mindset (Project 02: Plant Disease Detector) */
export const S_ENGINEERING_MINDSET = [
  'def engineer(problem):',
  '    understand(problem)',
  '    design(architecture)',
  '    build(solution)',
  '    validate(results)',
  '    improve(iteratively)',
];

/** Snippet 16 — Data & Analytical Thinking (Data Analytics projects) */
export const S_DATA_ANALYTICS = [
  'def analytics_pipeline(dataset):',
  '    ingest(raw_data)',
  '    clean(anomalies)',
  '    query_sql(metrics)',
  '    model_dax(measures)',
  '    visualize(insights)',
];

/** Snippet 09 — Minimal Craftsmanship (Contact) */
export const S_CRAFTSMANSHIP = [
  'def craft():',
  '    think()',
  '    build()',
  '    refine()',
];

export default CodeAnnotation;
