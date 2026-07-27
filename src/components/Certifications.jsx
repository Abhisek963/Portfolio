import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import awsMLImg from '../assets/certificates/aws_ml_foundations.png';
import accentureSEImg from '../assets/certificates/accenture_software_engineering.png';
import intelAIImg from '../assets/certificates/intel_ai_entrepreneurship.png';
import deloitteTechImg from '../assets/certificates/deloitte_technology.png';
import deloitteDataImg from '../assets/certificates/deloitte_data_analytics.png';
import deloitteCyberImg from '../assets/certificates/deloitte_cyber.png';

const inView = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] },
});

const CERTIFICATIONS = [
  {
    name:        'AWS Academy Graduate - Machine Learning Foundations',
    institution: 'AWS Academy',
    date:        'Jan 2026',
    link:        'https://www.credly.com/go/Q6aVt6Vz',
    image:       awsMLImg,
  },
  {
    name:        'Software Engineering Job Simulation',
    institution: 'Accenture (via Forage)',
    date:        'June 2025',
    link:        null,
    image:       accentureSEImg,
  },
  {
    name:        'AI for Entrepreneurship',
    institution: 'Intel Technology India Pvt Ltd (offered through Skill India Digital Hub)',
    date:        'Feb 2025',
    link:        null,
    image:       intelAIImg,
  },
  {
    name:        'Technology Job Simulation',
    institution: 'Deloitte (via Forage)',
    date:        'June 2025',
    link:        null,
    image:       deloitteTechImg,
  },
  {
    name:        'Data Analytics Job Simulation',
    institution: 'Deloitte (via Forage)',
    date:        'June 2025',
    link:        null,
    image:       deloitteDataImg,
  },
  {
    name:        'Cyber Job Simulation',
    institution: 'Deloitte (via Forage)',
    date:        'June 2025',
    link:        null,
    image:       deloitteCyberImg,
  },
];

const Certifications = () => {
  const [activeImage, setActiveImage] = useState(null);

  return (
    <section
      id="certifications"
      aria-label="Certifications"
      style={{ background: '#F8F5F1', borderTop: '1px solid #DDD6CE' }}
    >
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 24px' }} className="md:px-12">
        <div style={{ paddingTop: '96px', paddingBottom: '96px' }}>

          {/* Header */}
          <motion.p {...inView(0)} className="section-label" style={{ marginBottom: '16px' }}>
            07 — Certifications
          </motion.p>
          <motion.p {...inView(0.1)} style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', fontSize: 'clamp(20px, 2.5vw, 32px)', color: '#111111', marginBottom: '16px' }}>
            Formal credentials.
          </motion.p>

          <div style={{ marginTop: '48px' }}>
            {CERTIFICATIONS.map(({ name, institution, date, link, image }, i) => (
              <motion.div
                key={name}
                {...inView(i * 0.08)}
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'baseline',
                  justifyContent: 'space-between',
                  gap: '12px',
                  padding: '24px 0',
                  borderBottom: '1px solid #DDD6CE',
                }}
              >
                <div>
                  <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '16px', fontWeight: 500, color: '#111111', marginBottom: '4px' }}>{name}</p>
                  <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '11px', color: '#666', letterSpacing: '0.06em' }}>{institution}</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
                  <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '11px', color: '#B96A3C', letterSpacing: '0.06em' }}>{date}</span>
                  
                  {/* View Certificate image button */}
                  {image && (
                    <button
                      onClick={() => setActiveImage({ name, url: image })}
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
                  )}

                  {link && (
                    <a href={link} target="_blank" rel="noopener noreferrer"
                       style={{ fontFamily: "'DM Mono', monospace", fontSize: '11px', color: '#111111', letterSpacing: '0.08em', textTransform: 'uppercase', textDecoration: 'none', transition: 'color 0.2s' }}
                       onMouseEnter={e => e.currentTarget.style.color = '#B96A3C'}
                       onMouseLeave={e => e.currentTarget.style.color = '#111111'}
                    >
                      Verify Credential ↗
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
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

export default Certifications;
