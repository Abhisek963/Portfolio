import React from 'react';
import { motion } from 'framer-motion';

const inView = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] },
});

const STACK = [
  {
    category: 'Programming Languages',
    items: ['C', 'C++', 'Python', 'JavaScript'],
  },
  {
    category: 'Frontend Engineering',
    items: ['React', 'HTML', 'CSS', 'TailwindCSS', 'Bootstrap', 'Framer Motion'],
  },
  {
    category: 'Backend Systems',
    items: ['Node.js', 'Express.js', 'Flask', 'REST APIs'],
  },
  {
    category: 'Artificial Intelligence',
    items: ['TensorFlow', 'OpenCV', 'Scikit-learn', 'ML Pipelines'],
  },
  {
    category: 'Databases',
    items: ['MongoDB', 'MySQL'],
  },
  {
    category: 'Cloud & Deployment',
    items: ['AWS', 'Docker', 'Vercel', 'Git', 'GitHub', 'Linux'],
  },
  {
    category: 'Developer Tools',
    items: ['Figma', 'VS Code', 'Postman'],
  },
];

const EngineeringStack = () => (
  <section
    id="stack"
    aria-label="Engineering Stack"
    style={{ background: '#F0ECE6', borderTop: '1px solid #DDD6CE' }}
  >
    <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 24px' }} className="md:px-12">
      <div style={{ paddingTop: '96px', paddingBottom: '96px' }}>

        {/* ── Header ── */}
        <motion.p {...inView(0)} className="section-label" style={{ marginBottom: '16px' }}>
          04 — Engineering Stack
        </motion.p>

        {/* ── Split layout: statement left, skills right ── */}
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 mt-2">

          {/* Left — editorial statement */}
          <div className="flex-shrink-0 lg:max-w-[340px]">
            <motion.h2 {...inView(0.1)} style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 'clamp(28px, 3vw, 42px)', lineHeight: 1.2, color: '#111111', marginBottom: '28px' }}>
              Technologies I work with daily.
            </motion.h2>
            <motion.p {...inView(0.2)} style={{ fontFamily: "'Inter', sans-serif", fontSize: '15px', lineHeight: 1.8, color: '#666666', marginBottom: '32px' }}>
              Seven categories. Chosen for their production maturity, community strength, and the specific problems they solve well.
            </motion.p>
            <motion.p {...inView(0.28)} style={{ fontFamily: "'Inter', sans-serif", fontSize: '15px', lineHeight: 1.8, color: '#666666' }}>
              The stack evolves. The principles stay the same.
            </motion.p>

            {/* Count display */}
            <motion.div {...inView(0.36)} style={{ marginTop: '48px', borderTop: '1px solid #DDD6CE', paddingTop: '28px' }}>
              <span style={{ fontFamily: "'Playfair Display', serif", fontSize: '48px', fontWeight: 700, color: '#111111', lineHeight: 1 }}>
                {STACK.reduce((acc, g) => acc + g.items.length, 0)}+
              </span>
              <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '10px', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#999', marginTop: '6px' }}>Technologies</p>
            </motion.div>
          </div>

          {/* Right — grouped skills */}
          <div className="flex-1">
            {STACK.map(({ category, items }, i) => (
              <motion.div
                key={category}
                {...inView(0.08 * i)}
                style={{ borderBottom: '1px solid #DDD6CE', paddingTop: '24px', paddingBottom: '24px', display: 'flex', flexDirection: 'column', gap: '10px' }}
                className="sm:flex-row sm:items-start"
              >
                <div className="flex flex-col sm:flex-row sm:gap-12 gap-3">
                  {/* Category label */}
                  <div style={{ minWidth: '200px', flexShrink: 0 }}>
                    <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '10px', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#B96A3C' }}>
                      {category}
                    </span>
                  </div>
                  {/* Technologies */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 20px' }}>
                    {items.map((item, j) => (
                      <span
                        key={item}
                        style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: '15px',
                          fontWeight: 500,
                          color: '#111111',
                          position: 'relative',
                        }}
                      >
                        {item}
                        {j < items.length - 1 && (
                          <span style={{ color: '#DDD6CE', marginLeft: '20px', position: 'absolute', right: '-20px' }}>·</span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default EngineeringStack;
