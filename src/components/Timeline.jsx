import React from 'react';
import { motion } from 'framer-motion';
import { useRole } from '../context/RoleContext';

const inView = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] },
});

const getTimelineEntries = (role) => {
  const base = [
    {
      year: '2022',
      title: 'Programming Foundations',
      desc: 'Started learning programming fundamentals — C, C++, data structures, and algorithms. Built the logical thinking that underpins both software engineering and analytical problem-solving.',
    },
    {
      year: '2023',
      title: 'Web Development Entry',
      desc: 'Built frontend projects using HTML, CSS, and JavaScript. Explored the architecture of the web and how browsers interpret code.',
    },
    {
      year: '2024',
      title: 'Full Stack & Database Systems',
      desc: 'Moved into full stack development with React, Node.js, Express, and relational/NoSQL databases while pursuing B.Tech Computer Science & Engineering and building complete, deployable systems.',
    },
    {
      year: '2025',
      title: 'AI & Production Projects',
      desc: 'Developed AI/ML projects: Plant Disease Detection (TensorFlow + OpenCV), AI-powered Resume Builder, and SERPScout SEO intelligence platform.',
    },
  ];

  if (role === 'all' || role === 'data') {
    base.push({
      year: '2026',
      title: 'Data Analytics & BI Pipelines',
      desc: 'Built end-to-end analytics solutions with Python (Pandas, NumPy), MySQL, and Power BI across 3,900 retail customer transactions and 40K Indian aviation flight records.',
    });
  }

  const currentByRole = {
    all: {
      year: 'Now',
      title: 'Fourth-Year B.Tech CSE · Open to SWE, AI & Data Roles',
      desc: 'Fourth-Year B.Tech CSE student (CGPA 8.08) actively seeking Software Engineering, AI, and Data Analytics / BI internship and full-time opportunities.',
      isCurrent: true,
    },
    swe: {
      year: 'Now',
      title: 'Fourth-Year B.Tech CSE · Open to Engineering Roles',
      desc: 'Fourth-Year B.Tech CSE student (CGPA 8.08) actively seeking Software Engineering and AI internship and full-time roles, remote or on-site.',
      isCurrent: true,
    },
    data: {
      year: 'Now',
      title: 'Fourth-Year B.Tech CSE · Open to Data & BI Roles',
      desc: 'Fourth-Year B.Tech CSE student (CGPA 8.08) actively seeking Data Analyst and Business Intelligence opportunities (Python, SQL, Power BI).',
      isCurrent: true,
    },
  };

  return [...base, currentByRole[role] || currentByRole.all];
};

const Timeline = () => {
  const { role } = useRole();
  const entries = getTimelineEntries(role);

  return (
    <section
      id="journey"
      aria-label="Journey Timeline"
      style={{ background: '#F8F5F1', borderTop: '1px solid #DDD6CE' }}
    >
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 24px' }} className="md:px-12">
        <div style={{ paddingTop: '96px', paddingBottom: '96px' }}>

          {/* Header */}
          <motion.p {...inView(0)} className="section-label" style={{ marginBottom: '16px' }}>
            03 — Journey
          </motion.p>
          <motion.p {...inView(0.1)} style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', fontSize: 'clamp(20px, 2.5vw, 32px)', color: '#111111', marginBottom: '72px' }}>
            The path so far.
          </motion.p>

          {/* Timeline */}
          <div className="flex flex-col md:flex-row gap-0 md:gap-16" style={{ maxWidth: '960px' }}>

            {/* Vertical line — desktop left gutter */}
            <div className="hidden md:block" style={{ position: 'relative', width: '120px', flexShrink: 0 }}>
              <div style={{ position: 'absolute', top: '16px', left: '50%', width: '1px', height: 'calc(100% - 16px)', background: '#DDD6CE' }} />
            </div>

            {/* Entries */}
            <div className="flex-1">
              {entries.map(({ year, title, desc, isCurrent }, i) => (
                <motion.div
                  key={`${role}-${year}`}
                  {...inView(i * 0.08)}
                  style={{ position: 'relative', paddingBottom: i < entries.length - 1 ? '52px' : '0' }}
                >
                  {/* Connecting line — mobile */}
                  {i < entries.length - 1 && (
                    <div className="md:hidden" style={{ position: 'absolute', left: '19px', top: '32px', width: '1px', height: 'calc(100% - 8px)', background: '#DDD6CE' }} />
                  )}

                  <div className="flex gap-6 md:gap-8">
                    {/* Circle marker */}
                    <div style={{ flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: '4px' }}>
                      <div style={{ width: '10px', height: '10px', borderRadius: '50%', border: `2px solid ${isCurrent ? '#B96A3C' : '#DDD6CE'}`, background: isCurrent ? '#B96A3C' : '#F8F5F1', position: 'relative', zIndex: 1 }} />
                    </div>

                    {/* Content */}
                    <div style={{ paddingBottom: '0' }}>
                      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: '12px', marginBottom: '10px' }}>
                        <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '14px', fontWeight: 500, color: '#B96A3C', letterSpacing: '0.04em' }}>
                          {year}
                        </span>
                        <span style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600, fontSize: 'clamp(16px, 2vw, 22px)', color: '#111111' }}>
                          {title}
                        </span>
                      </div>
                      <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '15px', lineHeight: 1.75, color: '#666666', maxWidth: '520px' }}>
                        {desc}
                      </p>

                      {isCurrent && (
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginTop: '14px', border: '1px solid #DDD6CE', padding: '6px 14px' }}>
                          <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#B96A3C', animation: 'pulse 2s infinite' }} />
                          <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '10px', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#B96A3C' }}>Open to Opportunities</span>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <style>{`@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }`}</style>
    </section>
  );
};

export default Timeline;
