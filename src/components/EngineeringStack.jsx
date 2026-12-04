import React from 'react';
import { motion } from 'framer-motion';
import { EditorialRoleSwap, LensHairlineSweep, EDITORIAL_EASE } from './EditorialRoleSwap';
import { useRole } from '../context/RoleContext';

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
    dataPriority: 3,
  },
  {
    category: 'Frontend Engineering',
    items: ['React', 'HTML', 'CSS', 'TailwindCSS', 'Bootstrap', 'Framer Motion'],
    dataPriority: 99,
  },
  {
    category: 'Backend Systems',
    items: ['Node.js', 'Express.js', 'Flask', 'REST APIs'],
    dataPriority: 99,
  },
  {
    category: 'Artificial Intelligence',
    items: ['TensorFlow', 'OpenCV', 'Scikit-learn', 'ML Pipelines'],
    dataPriority: 99,
  },
  {
    category: 'Data Analytics & BI',
    items: ['Power BI', 'Pandas', 'NumPy', 'SQL', 'EDA', 'DAX', 'Data Modeling'],
    dataPriority: 1,
  },
  {
    category: 'Databases',
    items: ['MySQL', 'PostgreSQL', 'MongoDB'],
    dataPriority: 2,
  },
  {
    category: 'Cloud & Deployment',
    items: ['AWS', 'Docker', 'Vercel', 'Git', 'GitHub', 'Linux'],
    dataPriority: 99,
  },
  {
    category: 'Developer Tools',
    items: ['Figma', 'VS Code', 'Postman'],
    dataPriority: 99,
  },
];

const DATA_HIGHLIGHT_CATEGORIES = new Set([
  'Data Analytics & BI',
  'Databases',
  'Programming Languages',
]);

const stackContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
    },
  },
};

const stackRowVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.36, ease: EDITORIAL_EASE },
  },
};

const STACK_HEADER_BY_ROLE = {
  all: {
    heading: 'Full-stack, AI & BI tools I work with daily.',
    desc: 'Eight categories spanning production software engineering, machine learning, SQL databases, and Power BI analytics.',
  },
  swe: {
    heading: 'Technologies I work with daily.',
    desc: 'Eight categories. Chosen for their production maturity, community strength, and the specific engineering problems they solve well.',
  },
  data: {
    heading: 'Tools for analytical rigor & BI.',
    desc: 'Prioritizing Data Analytics & BI, relational databases, and Python foundations — alongside full-stack deployment capabilities.',
  },
};

const EngineeringStack = () => {
  const { role } = useRole();
  const headerCopy = STACK_HEADER_BY_ROLE[role] || STACK_HEADER_BY_ROLE.all;

  const orderedStack = role === 'data'
    ? [...STACK].sort((a, b) => a.dataPriority - b.dataPriority)
    : STACK;

  const totalCount = STACK.reduce((acc, g) => acc + g.items.length, 0);
  const roundedMilestone = Math.floor(totalCount / 5) * 5;

  return (
    <section
      id="stack"
      aria-label="Engineering Stack"
      style={{ background: '#F0ECE6', borderTop: '1px solid #DDD6CE', position: 'relative' }}
    >
      <LensHairlineSweep roleKey={role} />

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
              <EditorialRoleSwap swapKey={`stack-hdr-${role}`}>
                <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 'clamp(28px, 3vw, 42px)', lineHeight: 1.2, color: '#111111', marginBottom: '28px' }}>
                  {headerCopy.heading}
                </h2>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '15px', lineHeight: 1.8, color: '#666666', marginBottom: '32px' }}>
                  {headerCopy.desc}
                </p>
              </EditorialRoleSwap>
              <motion.p {...inView(0.28)} style={{ fontFamily: "'Inter', sans-serif", fontSize: '15px', lineHeight: 1.8, color: '#666666' }}>
                The stack evolves. The principles stay the same.
              </motion.p>

              {/* Count display */}
              <motion.div {...inView(0.36)} style={{ marginTop: '48px', borderTop: '1px solid #DDD6CE', paddingTop: '28px' }}>
                <span style={{ fontFamily: "'Playfair Display', serif", fontSize: '48px', fontWeight: 700, color: '#111111', lineHeight: 1 }}>
                  {roundedMilestone}+
                </span>
                <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '10px', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#999', marginTop: '6px' }}>Technologies</p>
              </motion.div>
            </div>

            {/* Right — grouped skills */}
            <motion.div
              key={`stack-list-${role}`}
              variants={stackContainerVariants}
              initial="hidden"
              animate="visible"
              className="flex-1"
            >
              {orderedStack.map(({ category, items }) => {
                const isDataHighlight = role === 'data' && DATA_HIGHLIGHT_CATEGORIES.has(category);
                return (
                  <motion.div
                    layout="position"
                    variants={stackRowVariants}
                    key={category}
                    style={{
                      borderBottom: '1px solid #DDD6CE',
                      borderLeft: isDataHighlight ? '2px solid #B96A3C' : '2px solid transparent',
                      background: isDataHighlight ? 'rgba(248, 245, 241, 0.65)' : 'transparent',
                      paddingTop: '24px',
                      paddingBottom: '24px',
                      paddingLeft: isDataHighlight ? '16px' : '0px',
                      paddingRight: isDataHighlight ? '16px' : '0px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '10px',
                      transition: 'background 0.3s ease, border-color 0.3s ease, padding 0.3s ease',
                    }}
                    className="sm:flex-row sm:items-start"
                  >
                    <div className="flex flex-col sm:flex-row sm:gap-12 gap-3 w-full">
                      {/* Category label */}
                      <div style={{ minWidth: '210px', flexShrink: 0 }}>
                        <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '10px', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#B96A3C', display: 'block' }}>
                          {category}
                        </span>
                        {isDataHighlight && (
                          <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '9px', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#888888', marginTop: '4px', display: 'inline-block' }}>
                            Core · Data &amp; BI
                          </span>
                        )}
                      </div>
                      {/* Technologies */}
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 20px' }}>
                        {items.map((item, j) => (
                          <span
                            key={item}
                            style={{
                              fontFamily: "'Inter', sans-serif",
                              fontSize: '15px',
                              fontWeight: isDataHighlight ? 600 : 500,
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
                );
              })}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EngineeringStack;
