import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import techfestImg from '../assets/certificates/techfest_iit_bombay.png';

const inView = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] },
});

const ACHIEVEMENTS = [
  {
    period:  'Dec 2025',
    title:   '2nd Place at Techfest, IIT Bombay',
    context: 'Secured 2nd position in Aarohan: The Viksit Bharat Challenge, a prestigious national level competition conducted by Techfest, IIT Bombay.',
    type:    'Competition',
    image:   techfestImg,
  },
  {
    period:  '2024–2025',
    title:   'AI Resume Builder Launch',
    context: 'Built and deployed a full-stack AI application used live. Deployed with customisable templates and live print rendering.',
    type:    'Project Launch',
  },
  {
    period:  '2025',
    title:   'Plant Disease Detector',
    context: 'Trained a TensorFlow model for crop disease classification. Deployed on Render with Flask API.',
    type:    'Project Launch',
  },
  {
    period:  'Current',
    title:   'Academic Excellence',
    context: 'Maintaining a CGPA of 8.08 in B.Tech Computer Science while building production-grade projects.',
    type:    'Academic',
  },
];

const Achievements = () => {
  const [activeImage, setActiveImage] = useState(null);

  return (
    <section
      id="achievements"
      aria-label="Achievements"
      style={{ background: '#F0ECE6', borderTop: '1px solid #DDD6CE' }}
    >
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 24px' }} className="md:px-12">
        <div style={{ paddingTop: '96px', paddingBottom: '96px' }}>

          {/* Header */}
          <motion.p {...inView(0)} className="section-label" style={{ marginBottom: '16px' }}>
            06 — Achievements
          </motion.p>
          <motion.p {...inView(0.1)} style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', fontSize: 'clamp(20px, 2.5vw, 32px)', color: '#111111', marginBottom: '64px' }}>
            Milestones along the way.
          </motion.p>

          {/* Achievement grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
            {ACHIEVEMENTS.map(({ period, title, context, type, image, isPlaceholder }, i) => (
              <motion.div
                key={title}
                {...inView(i * 0.08)}
                style={{
                  borderTop: '1px solid #DDD6CE',
                  borderRight: i % 2 === 0 ? '1px solid #DDD6CE' : 'none',
                  padding: '36px 32px',
                  opacity: isPlaceholder ? 0.45 : 1,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
                className={i % 2 !== 0 ? 'md:border-l-0' : ''}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                    <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#B96A3C' }}>{period}</span>
                    <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '10px', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#999', border: '1px solid #DDD6CE', padding: '3px 10px' }}>{type}</span>
                  </div>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 'clamp(18px, 2vw, 26px)', color: '#111111', marginBottom: '12px', lineHeight: 1.2 }}>
                    {title}
                  </h3>
                  <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '14px', lineHeight: 1.75, color: '#666666', marginBottom: '24px' }}>
                    {context}
                  </p>
                </div>

                {image && (
                  <div>
                    <button
                      onClick={() => setActiveImage({ name: title, url: image })}
                      style={{
                        fontFamily: "'DM Mono', monospace",
                        fontSize: '11px',
                        color: '#B96A3C',
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        padding: 0,
                        transition: 'color 0.2s',
                      }}
                      onMouseEnter={e => e.currentTarget.style.color = '#8E4D28'}
                      onMouseLeave={e => e.currentTarget.style.color = '#B96A3C'}
                    >
                      View Certificate 🔍
                    </button>
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Bottom border */}
          <div style={{ borderTop: '1px solid #DDD6CE', marginTop: '0' }} />
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveImage(null)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 100,
              backgroundColor: 'rgba(248, 245, 241, 0.95)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '24px',
              cursor: 'zoom-out',
            }}
          >
            <div style={{ maxWidth: '1000px', width: '100%', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #DDD6CE', paddingBottom: '12px' }}>
                <span style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', fontSize: '18px', color: '#111111' }}>
                  {activeImage.name}
                </span>
                <button
                  onClick={() => setActiveImage(null)}
                  style={{
                    fontFamily: "'DM Mono', monospace",
                    fontSize: '11px',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    background: 'none',
                    color: '#111111',
                    cursor: 'pointer',
                    padding: '4px 8px',
                    border: '1px solid #DDD6CE',
                  }}
                >
                  Close [ESC]
                </button>
              </div>
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                transition={{ type: 'spring', damping: 25, stiffness: 180 }}
                style={{ position: 'relative', width: '100%', overflow: 'hidden', border: '1px solid #DDD6CE', boxShadow: '0 8px 30px rgba(0,0,0,0.05)' }}
                onClick={e => e.stopPropagation()}
              >
                <img
                  src={activeImage.url}
                  alt={activeImage.name}
                  style={{ width: '100%', height: 'auto', display: 'block', maxHeight: '80vh', objectFit: 'contain' }}
                />
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Achievements;
