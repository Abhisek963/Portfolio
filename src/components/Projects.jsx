import React, { useState } from 'react';
import { motion } from 'framer-motion';
import resumeBuilderImg from '../assets/ResumeBuilder.png';
import plantDiseaseImg from '../assets/verdant.png';
import serpScoutImg from '../assets/serpscout.png';
import CodeAnnotation, { S_AI_WORKFLOW, S_ENGINEERING_MINDSET, S_SYSTEMS_THINKING } from './CodeAnnotation';

const inView = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] },
});

const PROJECTS = [
  {
    number:   '01',
    title:    'SERPScout',
    summary:  'AI-powered SEO auditing and competitor intelligence platform with automated code fix generation.',
    category: 'Web Application · AI · SEO',
    year:     '2025–2026',
    imageLeft: true,
    image:    serpScoutImg,
    imageAlt: 'SERPScout search intelligence application screenshot',
    problem:  'Manual SEO auditing is tedious and rarely yields precise technical code fixes. Scaling automated crawls while extracting deep insights from complex JS-heavy applications is difficult.',
    solution: 'An automated intelligence platform powered by Groq API (Llama 3) and BrowserBase that crawls URLs, runs 50+ audits, maps rankings, and suggests code-ready fixes.',
    architecture: 'React Frontend → Node.js API → BrowserBase for automated headless crawl → Groq API (Llama 3) for issue analysis → MongoDB tracking.',
    features: [
      'Instant AI-powered site SEO audits',
      'Automated fix generation and patch code suggestions',
      'Detailed competitor tracking and SEO indexing diagnostics',
      'Optimised headless crawler running on BrowserBase',
    ],
    tech:       ['React', 'Node.js', 'Groq API', 'BrowserBase', 'MongoDB'],
    annotation: S_SYSTEMS_THINKING,
    challenges: 'Structuring prompt schemas for Groq API to ensure accurate, parseable JSON payloads, and managing headless chrome sessions on BrowserBase efficiently without memory leaks.',
    lessons:    'Decoupling crawler execution into background tasks and caching responses significantly cuts execution cost and improves user-perceived audit speed.',
    github:    'https://github.com/Abhisek963/Seo_Rank',
    demo:      'https://serpscout.vercel.app/',
  },
  {
    number:   '02',
    title:    'AI Powered Resume Builder',
    summary:  'AI-driven resume generation with smart content suggestions and customisable templates.',
    category: 'Web Application · AI',
    year:     '2024–2025',
    imageLeft: false,
    image:    resumeBuilderImg,
    imageAlt: 'AI Resume Builder application screenshot',
    problem:  'Job seekers struggle to write effective, tailored resumes. Generic templates lack personalisation and smart formatting guidance often requires hiring a professional.',
    solution: 'An AI-powered web application that generates professional resume content using Groq API based on structured user input, provides contextual suggestions, and exports print-ready documents.',
    architecture: 'React SPA frontend → Node.js REST API → Groq API integration for content generation → PDF rendering pipeline → Vercel deployment.',
    features: [
      'AI-powered content suggestions per section',
      'Multiple customisable resume templates',
      'Live preview with real-time editing',
      'PDF export with cross-browser fidelity',
    ],
    tech:       ['React', 'Node.js', 'Groq API', 'TailwindCSS', 'Vercel'],
    annotation: S_AI_WORKFLOW,
    challenges: 'Achieving consistent, context-aware AI output from Groq API models required careful prompt engineering. PDF rendering fidelity across browsers demanded a custom rendering approach rather than relying on window.print().',
    lessons:    'The UX of multi-step forms matters as much as the AI output. Users abandon flows that feel long — progressive disclosure and smart defaults reduced drop-off significantly.',
    github:    'https://github.com/Abhisek963',
    demo:      'https://resumebuilder-pearl.vercel.app/',
  },
  {
    number:   '03',
    title:    'Plant Disease Detector',
    summary:  'ML-powered crop disease identification from leaf images with instant treatment recommendations.',
    category: 'Machine Learning · Computer Vision',
    year:     '2025',
    imageLeft: true,
    image:    plantDiseaseImg,
    imageAlt: 'Plant Disease Detector application screenshot',
    problem:  'Farmers in rural areas lack access to fast, affordable plant disease diagnosis. By the time a disease is identified manually, significant crop damage has already occurred.',
    solution: 'A web application where users upload a leaf photo and receive instant disease classification plus actionable treatment recommendations, powered by a trained TensorFlow model.',
    architecture: 'Python Flask backend → TensorFlow classification model → OpenCV image preprocessing pipeline → REST API → Frontend interface → Render deployment.',
    features: [
      'Image upload with drag-and-drop support',
      'Real-time disease classification',
      'Confidence score per prediction',
      'Specific treatment and prevention recommendations',
    ],
    tech:       ['Python', 'TensorFlow', 'OpenCV', 'Flask', 'Render'],
    annotation: S_ENGINEERING_MINDSET,
    challenges: 'Dataset quality was the primary constraint — real-world leaf images (different lighting, angles, phone cameras) perform worse than controlled dataset images. Model optimisation for free-tier deployment memory limits was non-trivial.',
    lessons:    'Data preprocessing is as important as model architecture. A well-preprocessed simpler model often outperforms a complex model on raw data. Deployment constraints should inform model design from day one.',
    github:    'https://github.com/Abhisek963',
    demo:      'https://verdant-nu6o.onrender.com/',
  },
];

/* ── Individual case study ──────────────────────────────────────────────── */
const ProjectCaseStudy = ({ project }) => {
  const [expanded, setExpanded] = useState(false);
  const { imageLeft } = project;

  return (
    <article
      aria-label={`Project: ${project.title}`}
      style={{ borderBottom: '1px solid #DDD6CE', paddingBottom: '96px', marginBottom: '96px' }}
    >
      {/* ── Project meta header ── */}
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: '16px', marginBottom: '48px' }}>
        <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '13px', color: '#DDD6CE', fontWeight: 500 }}>
          {project.number}
        </span>
        <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#B96A3C' }}>
          {project.category}
        </span>
        <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '11px', color: '#999', marginLeft: 'auto' }}>
          {project.year}
        </span>
      </div>

      {/* ── Title ── */}
      <motion.h2
        {...inView(0)}
        style={{
          fontFamily: "'Playfair Display', serif",
          fontWeight: 800,
          fontSize: 'clamp(36px, 5vw, 80px)',
          lineHeight: 1.0,
          letterSpacing: '-0.01em',
          color: '#111111',
          marginBottom: '16px',
        }}
      >
        {project.title}
      </motion.h2>

      <motion.p {...inView(0.08)} style={{ fontFamily: "'Inter', sans-serif", fontSize: '17px', color: '#666666', marginBottom: '48px', maxWidth: '640px', lineHeight: 1.6 }}>
        {project.summary}
      </motion.p>

      {/* ── Thin rule ── */}
      <div className="rule" style={{ marginBottom: '48px' }} />

      {/* ── Alternating image + content ── */}
      <div
        className={`flex flex-col ${imageLeft ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 lg:gap-16 items-start`}
      >
        {/* Image */}
        <motion.div
          initial={{ clipPath: 'inset(0 0 100% 0)' }}
          whileInView={{ clipPath: 'inset(0 0 0% 0)' }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="w-full lg:w-1/2"
          style={{ position: 'relative', flexShrink: 0 }}
        >
          <div style={{
            position: 'relative',
            overflow: 'hidden',
            border: '1px solid #DDD6CE',
            borderRadius: '16px',
            boxShadow: '0 20px 48px rgba(17, 17, 17, 0.08), 0 4px 12px rgba(17, 17, 17, 0.04)',
          }}>
            <img
              src={project.image}
              alt={project.imageAlt}
              loading="lazy"
              style={{ width: '100%', display: 'block', aspectRatio: '16/10', objectFit: 'cover', objectPosition: 'top' }}
            />
            {/* Hover overlay */}
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.title} live demo`}
              style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(17,17,17,0)', transition: 'background 0.35s' }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(17,17,17,0.6)'; e.currentTarget.querySelector('span').style.opacity = '1'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(17,17,17,0)'; e.currentTarget.querySelector('span').style.opacity = '0'; }}
            >
              <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '12px', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#F8F5F1', border: '1px solid rgba(248,245,241,0.4)', padding: '10px 20px', opacity: 0, transition: 'opacity 0.3s' }}>
                Live Demo ↗
              </span>
            </a>
          </div>
        </motion.div>

        {/* Case study content */}
        <div className="flex-1">

          {/* Problem */}
          <motion.div {...inView(0.1)} style={{ marginBottom: '32px' }}>
            <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '10px', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#B96A3C', marginBottom: '10px' }}>Problem Statement</p>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '15px', lineHeight: 1.8, color: '#444444' }}>{project.problem}</p>
          </motion.div>

          <div style={{ height: '1px', background: '#EAE5DF', marginBottom: '32px' }} />

          {/* Solution */}
          <motion.div {...inView(0.15)} style={{ marginBottom: '32px' }}>
            <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '10px', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#B96A3C', marginBottom: '10px' }}>Solution</p>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '15px', lineHeight: 1.8, color: '#444444' }}>{project.solution}</p>
          </motion.div>

          <div style={{ height: '1px', background: '#EAE5DF', marginBottom: '32px' }} />

          {/* Architecture */}
          <motion.div {...inView(0.2)} style={{ marginBottom: '32px' }}>
            <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '10px', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#B96A3C', marginBottom: '10px' }}>Architecture Overview</p>
            <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '13px', lineHeight: 1.9, color: '#555555' }}>{project.architecture}</p>
          </motion.div>

          <div style={{ height: '1px', background: '#EAE5DF', marginBottom: '32px' }} />

          {/* Key features */}
          <motion.div {...inView(0.25)} style={{ marginBottom: '32px' }}>
            <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '10px', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#B96A3C', marginBottom: '14px' }}>Key Features</p>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {project.features.map((f, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', marginBottom: '8px' }}>
                  <span style={{ color: '#B96A3C', fontSize: '12px', marginTop: '3px', flexShrink: 0 }}>—</span>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '14px', color: '#444', lineHeight: 1.65 }}>{f}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <div style={{ height: '1px', background: '#EAE5DF', marginBottom: '32px' }} />

          {/* Tech stack */}
          <motion.div {...inView(0.3)} style={{ marginBottom: '32px' }}>
            <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '10px', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#B96A3C', marginBottom: '14px' }}>Technology Stack</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {project.tech.map(t => (
                <span key={t} style={{ fontFamily: "'DM Mono', monospace", fontSize: '11px', letterSpacing: '0.06em', color: '#111111', border: '1px solid #DDD6CE', padding: '5px 12px' }}>
                  {t}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Code annotation — unique per project */}
          {project.annotation && (
            <motion.div {...inView(0.32)} style={{ marginBottom: '32px' }}>
              <div style={{ height: '1px', background: '#EAE5DF', marginBottom: '32px' }} />
              <CodeAnnotation
                snippet={project.annotation}
                label="engineering approach"
                bg="warm"
                delay={0}
                style={{ maxWidth: '280px' }}
              />
            </motion.div>
          )}

          {/* Expandable — challenges & lessons */}
          <motion.div {...inView(0.35)}>
            <button
              onClick={() => setExpanded(!expanded)}
              aria-expanded={expanded}
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: '11px',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: expanded ? '#B96A3C' : '#666666',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: 0,
                marginBottom: expanded ? '24px' : '0',
                transition: 'color 0.2s',
              }}
            >
              <span style={{ fontSize: '16px', transition: 'transform 0.25s', transform: expanded ? 'rotate(45deg)' : 'rotate(0deg)', display: 'inline-block' }}>+</span>
              {expanded ? 'Hide Details' : 'Challenges & Lessons'}
            </button>

            {expanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                style={{ overflow: 'hidden' }}
              >
                <div style={{ height: '1px', background: '#EAE5DF', marginBottom: '24px' }} />
                <div style={{ marginBottom: '24px' }}>
                  <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '10px', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#B96A3C', marginBottom: '10px' }}>Challenges Faced</p>
                  <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '14px', lineHeight: 1.8, color: '#555555' }}>{project.challenges}</p>
                </div>
                <div>
                  <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '10px', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#B96A3C', marginBottom: '10px' }}>Lessons Learned</p>
                  <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '14px', lineHeight: 1.8, color: '#555555' }}>{project.lessons}</p>
                </div>
              </motion.div>
            )}
          </motion.div>

          {/* Links */}
          <motion.div {...inView(0.4)} style={{ display: 'flex', gap: '16px', marginTop: '36px', flexWrap: 'wrap' }}>
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.title} live demo`}
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: '11px',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: '#F8F5F1',
                background: '#111111',
                padding: '12px 22px',
                textDecoration: 'none',
                transition: 'background 0.25s',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
              }}
              onMouseEnter={e => e.currentTarget.style.background = '#B96A3C'}
              onMouseLeave={e => e.currentTarget.style.background = '#111111'}
            >
              Live Demo ↗
            </a>
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} on GitHub`}
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: '11px',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: '#111111',
                border: '1px solid #DDD6CE',
                padding: '12px 22px',
                textDecoration: 'none',
                transition: 'border-color 0.25s, color 0.25s',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = '#B96A3C'; e.currentTarget.style.color = '#B96A3C'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = '#DDD6CE'; e.currentTarget.style.color = '#111111'; }}
            >
              GitHub ↗
            </a>
          </motion.div>
        </div>
      </div>
    </article>
  );
};

/* ── Projects section ───────────────────────────────────────────────────── */
const Projects = () => (
  <section
    id="projects"
    aria-label="Selected Work"
    style={{ background: '#F8F5F1', borderTop: '1px solid #DDD6CE' }}
  >
    <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 24px' }} className="md:px-12">
      <div style={{ paddingTop: '96px' }}>

        {/* Header */}
        <motion.p {...inView(0)} className="section-label" style={{ marginBottom: '16px' }}>
          05 — Selected Work
        </motion.p>
        <motion.p {...inView(0.1)} style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', fontSize: 'clamp(20px, 2.5vw, 32px)', color: '#666666', marginBottom: '72px' }}>
          Engineering problems, thoughtfully solved.
        </motion.p>

        {/* Case studies */}
        {PROJECTS.map(project => (
          <ProjectCaseStudy key={project.number} project={project} />
        ))}

        {/* Footer CTA */}
        <motion.div {...inView(0)} style={{ paddingBottom: '64px', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ width: '32px', height: '1px', background: '#B96A3C' }} />
          <a
            href="https://github.com/Abhisek963"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View all projects on GitHub"
            style={{ fontFamily: "'DM Mono', monospace", fontSize: '12px', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#111111', textDecoration: 'none', transition: 'color 0.25s' }}
            onMouseEnter={e => e.currentTarget.style.color = '#B96A3C'}
            onMouseLeave={e => e.currentTarget.style.color = '#111111'}
          >
            View All Projects on GitHub →
          </a>
        </motion.div>
      </div>
    </div>
  </section>
);

export default Projects;
