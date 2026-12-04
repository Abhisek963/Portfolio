import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import resumeBuilderImg from '../assets/ResumeBuilder.png';
import plantDiseaseImg from '../assets/verdant.png';
import serpScoutImg from '../assets/serpscout.png';
import CodeAnnotation, {
  S_AI_WORKFLOW,
  S_DATA_ANALYTICS,
  S_ENGINEERING_MINDSET,
  S_SYSTEMS_THINKING,
} from './CodeAnnotation';
import RoleSwitcher from './RoleSwitcher';
import { EditorialRoleSwap, LensHairlineSweep, EDITORIAL_EASE } from './EditorialRoleSwap';
import { useRole } from '../context/RoleContext';

const PROJECTS_SUBTITLE_BY_ROLE = {
  all:  'Engineering & analytics problems, thoughtfully solved.',
  swe:  'Engineering problems, thoughtfully solved.',
  data: 'Business questions, analytically answered.',
};

const inView = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] },
});

const PROJECTS = [
  {
    id: 'serpscout',
    roleGroup: 'swe',
    title: 'SERPScout',
    summary: 'AI-powered SEO auditing and competitor intelligence platform with automated code fix generation.',
    category: 'Web Application · AI · SEO',
    year: '2025–2026',
    image: serpScoutImg,
    imageAlt: 'SERPScout search intelligence application screenshot',
    primaryLabel: 'Problem Statement',
    primaryText: 'Manual SEO auditing is tedious and rarely yields precise technical code fixes. Scaling automated crawls while extracting deep insights from complex JS-heavy applications is difficult.',
    secondaryLabel: 'Solution',
    secondaryText: 'An automated intelligence platform powered by Groq API (Llama 3) and BrowserBase that crawls URLs, runs 50+ audits, maps rankings, and suggests code-ready fixes.',
    architectureLabel: 'Architecture Overview',
    architecture: 'React Frontend → Node.js API → BrowserBase for automated headless crawl → Groq API (Llama 3) for issue analysis → MongoDB tracking.',
    features: [
      'Instant AI-powered site SEO audits',
      'Automated fix generation and patch code suggestions',
      'Detailed competitor tracking and SEO indexing diagnostics',
      'Optimised headless crawler running on BrowserBase',
    ],
    tech: ['React', 'Node.js', 'Groq API', 'BrowserBase', 'MongoDB'],
    annotation: S_SYSTEMS_THINKING,
    annotationLabel: 'engineering approach',
    challenges: 'Structuring prompt schemas for Groq API to ensure accurate, parseable JSON payloads, and managing headless chrome sessions on BrowserBase efficiently without memory leaks.',
    lessons: 'Decoupling crawler execution into background tasks and caching responses significantly cuts execution cost and improves user-perceived audit speed.',
    primaryLink: 'https://serpscout.vercel.app/',
    primaryLinkLabel: 'Live Demo ↗',
    secondaryLink: 'https://github.com/Abhisek963/Seo_Rank',
    secondaryLinkLabel: 'GitHub ↗',
    isDataProject: false,
  },
  {
    id: 'resume-builder',
    roleGroup: 'swe',
    title: 'AI Powered Resume Builder',
    summary: 'AI-driven resume generation with smart content suggestions and customisable templates.',
    category: 'Web Application · AI',
    year: '2024–2025',
    image: resumeBuilderImg,
    imageAlt: 'AI Resume Builder application screenshot',
    primaryLabel: 'Problem Statement',
    primaryText: 'Job seekers struggle to write effective, tailored resumes. Generic templates lack personalisation and smart formatting guidance often requires hiring a professional.',
    secondaryLabel: 'Solution',
    secondaryText: 'An AI-powered web application that generates professional resume content using Groq API based on structured user input, provides contextual suggestions, and exports print-ready documents.',
    architectureLabel: 'Architecture Overview',
    architecture: 'React SPA frontend → Node.js REST API → Groq API integration for content generation → PDF rendering pipeline → Vercel deployment.',
    features: [
      'AI-powered content suggestions per section',
      'Multiple customisable resume templates',
      'Live preview with real-time editing',
      'PDF export with cross-browser fidelity',
    ],
    tech: ['React', 'Node.js', 'Groq API', 'TailwindCSS', 'Vercel'],
    annotation: S_AI_WORKFLOW,
    annotationLabel: 'engineering approach',
    challenges: 'Achieving consistent, context-aware AI output from Groq API models required careful prompt engineering. PDF rendering fidelity across browsers demanded a custom rendering approach rather than relying on window.print().',
    lessons: 'The UX of multi-step forms matters as much as the AI output. Users abandon flows that feel long — progressive disclosure and smart defaults reduced drop-off significantly.',
    primaryLink: 'https://resumebuilder-pearl.vercel.app/',
    primaryLinkLabel: 'Live Demo ↗',
    secondaryLink: 'https://github.com/Abhisek963',
    secondaryLinkLabel: 'GitHub ↗',
    isDataProject: false,
  },
  {
    id: 'plant-disease-detector',
    roleGroup: 'swe',
    title: 'Plant Disease Detector',
    summary: 'ML-powered crop disease identification from leaf images with instant treatment recommendations.',
    category: 'Machine Learning · Computer Vision',
    year: '2025',
    image: plantDiseaseImg,
    imageAlt: 'Plant Disease Detector application screenshot',
    primaryLabel: 'Problem Statement',
    primaryText: 'Farmers in rural areas lack access to fast, affordable plant disease diagnosis. By the time a disease is identified manually, significant crop damage has already occurred.',
    secondaryLabel: 'Solution',
    secondaryText: 'A web application where users upload a leaf photo and receive instant disease classification plus actionable treatment recommendations, powered by a trained TensorFlow model.',
    architectureLabel: 'Architecture Overview',
    architecture: 'Python Flask backend → TensorFlow classification model → OpenCV image preprocessing pipeline → REST API → Frontend interface → Render deployment.',
    features: [
      'Image upload with drag-and-drop support',
      'Real-time disease classification',
      'Confidence score per prediction',
      'Specific treatment and prevention recommendations',
    ],
    tech: ['Python', 'TensorFlow', 'OpenCV', 'Flask', 'Render'],
    annotation: S_ENGINEERING_MINDSET,
    annotationLabel: 'engineering approach',
    challenges: 'Dataset quality was the primary constraint — real-world leaf images (different lighting, angles, phone cameras) perform worse than controlled dataset images. Model optimisation for free-tier deployment memory limits was non-trivial.',
    lessons: 'Data preprocessing is as important as model architecture. A well-preprocessed simpler model often outperforms a complex model on raw data. Deployment constraints should inform model design from day one.',
    primaryLink: 'https://verdant-nu6o.onrender.com/',
    primaryLinkLabel: 'Live Demo ↗',
    secondaryLink: 'https://github.com/Abhisek963',
    secondaryLinkLabel: 'GitHub ↗',
    isDataProject: false,
  },
  {
    id: 'customer-shopping-behavior',
    roleGroup: 'data',
    title: 'Customer Shopping Behavior Analysis',
    summary: 'End-to-end retail transaction analysis across 3,900 customers uncovering revenue drivers, subscription gaps, and category performance.',
    category: 'Data Analytics · Python · MySQL · Power BI',
    year: '2026',
    image: '/images/Csa.png',
    imageAlt: 'Customer Shopping Behavior Analysis Power BI dashboard mockup',
    primaryLabel: 'Business Question',
    primaryText: 'How do customer demographics, subscription status, and product categories impact total retail revenue and repeat purchasing across 3,900 transactions?',
    secondaryLabel: 'Key Findings & Impact',
    secondaryText: 'Analyzed $233K in total revenue ($59.76 avg basket, 3.75 avg rating). Identified a major growth opportunity with 73% non-subscribers, while Clothing and Young Adult segments led overall revenue.',
    architectureLabel: 'Analytics Pipeline',
    architecture: 'Retail Dataset (3,900 records) → Python (Pandas / EDA) → MySQL Segmentation Queries → Star Schema Data Model → Power BI Executive Dashboard.',
    features: [
      'Segmented $233K total revenue across product categories and customer age cohorts',
      'Uncovered a 73% non-subscriber base highlighting targeted retention upside',
      'Tracked $59.76 average basket size and 3.75 customer rating with custom DAX KPIs',
      'Validated discount sensitivity and repeat purchase drivers via SQL & Python EDA',
    ],
    tech: ['Python', 'Pandas', 'MySQL', 'Power BI', 'DAX', 'Data Modeling'],
    annotation: S_DATA_ANALYTICS,
    annotationLabel: 'analytical workflow',
    challenges: 'Standardizing missing review ratings and normalizing categorical attributes across 3,900 retail transactions before loading into MySQL for cohort analysis.',
    lessons: 'Pairing Python exploratory data analysis with structured MySQL aggregations ensures clean, auditable KPIs before building interactive Power BI visuals.',
    primaryLink: 'https://github.com/Abhisek963/Customer_Shopping_Behavior_Analysis',
    primaryLinkLabel: 'Project Report ↗',
    secondaryLink: 'https://github.com/Abhisek963/Customer_Shopping_Behavior_Analysis',
    secondaryLinkLabel: 'GitHub Repo ↗',
    isDataProject: true,
  },
  {
    id: 'indian-airlines-dashboard',
    roleGroup: 'data',
    title: 'Indian Airlines Analysis Dashboard',
    summary: 'Multi-carrier aviation performance and financial analytics dashboard tracking 40K flights and 6M passengers from 2023 to 2026.',
    category: 'Data Analytics · Python · MySQL · Power BI',
    year: '2026',
    image: '/images/IA.png',
    imageAlt: 'Indian Airlines Analysis Dashboard Power BI mockup',
    primaryLabel: 'Business Question',
    primaryText: 'How do major Indian carriers compare across flight market share, operating profitability, customer ratings, and seasonal passenger demand?',
    secondaryLabel: 'Key Findings & Impact',
    secondaryText: 'Evaluated 40K flights and 6M passengers across 5 airlines. IndiGo led flight share (40.19%), Air India led revenue (15bn) and customer rating (4.15), and monthly traffic peaked in May (0.67M) before dipping in November (0.32M).',
    architectureLabel: 'Analytics Pipeline',
    architecture: 'Multi-Year Aviation Dataset (2023–2026) → Python (Pandas / NumPy) → MySQL Carrier Queries → DAX KPI Engine → Power BI Interactive Dashboard.',
    features: [
      'Evaluated 40K flights and 6M passengers across 5 Indian airlines (2023–2026)',
      'Benchmarked volume share (IndiGo 40.19%) vs. revenue & rating leader (Air India 15bn, 4.15)',
      'Mapped seasonal passenger demand peaking in May (0.67M) and dipping in November (0.32M)',
      'Built cross-filtered carrier profitability, load factor, and route performance views',
    ],
    tech: ['Python', 'Pandas', 'NumPy', 'MySQL', 'Power BI', 'DAX'],
    annotation: S_DATA_ANALYTICS,
    annotationLabel: 'analytical workflow',
    challenges: 'Reconciling flight frequency, passenger volume, and carrier revenue metrics across multi-year schedules while keeping Power BI cross-filtering responsive.',
    lessons: 'Comparing operational share alongside revenue and customer satisfaction prevents one-dimensional conclusions when evaluating airline competitiveness.',
    primaryLink: 'https://github.com/Abhisek963/Indian_Airlines_Dashboard',
    primaryLinkLabel: 'Project Report ↗',
    secondaryLink: 'https://github.com/Abhisek963/Indian_Airlines_Dashboard',
    secondaryLinkLabel: 'GitHub Repo ↗',
    isDataProject: true,
  },
];

/* ── Individual case study ──────────────────────────────────────────────── */
const ProjectCaseStudy = ({ project, displayNumber, imageLeft, index = 0 }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.article
      layout="position"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.42, delay: index * 0.06, ease: EDITORIAL_EASE }}
      aria-label={`Project: ${project.title}`}
      style={{ borderBottom: '1px solid #DDD6CE', paddingBottom: '96px', marginBottom: '96px' }}
    >
      {/* ── Project meta header ── */}
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: '16px', marginBottom: '48px' }}>
        <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '13px', color: '#DDD6CE', fontWeight: 500 }}>
          {displayNumber}
        </span>
        <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#B96A3C' }}>
          {project.category}
        </span>
        <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '11px', color: '#999', marginLeft: 'auto' }}>
          {project.year}
        </span>
      </div>

      {/* ── Title ── */}
      <h2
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
      </h2>

      <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '17px', color: '#666666', marginBottom: '48px', maxWidth: '640px', lineHeight: 1.6 }}>
        {project.summary}
      </p>

      {/* ── Thin rule ── */}
      <div className="rule" style={{ marginBottom: '48px' }} />

      {/* ── Alternating image + content ── */}
      <div
        className={`flex flex-col ${imageLeft ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 lg:gap-16 items-start`}
      >
        {/* Visual mockup card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="w-full lg:w-1/2 min-w-0"
          style={{ position: 'relative', flexShrink: 0, maxWidth: '100%' }}
        >
          <div style={{
            position: 'relative',
            overflow: 'hidden',
            border: '1px solid #DDD6CE',
            borderRadius: '16px',
            background: '#FFFFFF',
            maxWidth: '100%',
            boxShadow: '0 20px 48px rgba(17, 17, 17, 0.08), 0 4px 12px rgba(17, 17, 17, 0.04)',
          }}>
            <div style={{ position: 'relative', width: '100%', overflow: 'hidden' }}>
              <img
                src={project.image}
                alt={project.imageAlt}
                loading="lazy"
                style={{
                  width: '100%',
                  maxWidth: '100%',
                  height: 'auto',
                  display: 'block',
                  objectFit: 'contain',
                }}
              />
              {/* Hover overlay */}
              <a
                href={project.primaryLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.title} ${project.primaryLinkLabel.replace(' ↗', '')}`}
                style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(17,17,17,0)', transition: 'background 0.35s', textDecoration: 'none' }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(17,17,17,0.6)'; e.currentTarget.querySelector('span').style.opacity = '1'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(17,17,17,0)'; e.currentTarget.querySelector('span').style.opacity = '0'; }}
              >
                <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '12px', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#F8F5F1', border: '1px solid rgba(248,245,241,0.4)', padding: '10px 20px', opacity: 0, transition: 'opacity 0.3s' }}>
                  {project.primaryLinkLabel}
                </span>
              </a>
            </div>

            {/* Clean dashboard card action bar for Data Analytics projects */}
            {project.isDataProject && (
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
                padding: '12px 18px',
                borderTop: '1px solid #DDD6CE',
                background: '#F0ECE6',
                flexWrap: 'wrap',
              }}>
                <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '10px', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#666666' }}>
                  Power BI Dashboard
                </span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <a
                    href={project.secondaryLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ fontFamily: "'DM Mono', monospace", fontSize: '10px', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#111111', textDecoration: 'none', transition: 'color 0.2s' }}
                    onMouseEnter={e => e.currentTarget.style.color = '#B96A3C'}
                    onMouseLeave={e => e.currentTarget.style.color = '#111111'}
                  >
                    {project.secondaryLinkLabel}
                  </a>
                  <span style={{ color: '#DDD6CE', fontSize: '10px' }}>·</span>
                  <a
                    href={project.primaryLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ fontFamily: "'DM Mono', monospace", fontSize: '10px', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#B96A3C', textDecoration: 'none', transition: 'color 0.2s' }}
                    onMouseEnter={e => e.currentTarget.style.color = '#8E4D28'}
                    onMouseLeave={e => e.currentTarget.style.color = '#B96A3C'}
                  >
                    {project.primaryLinkLabel}
                  </a>
                </div>
              </div>
            )}
          </div>
        </motion.div>

        {/* Case study content */}
        <div className="flex-1 min-w-0">

          {/* Primary block: Problem Statement / Business Question */}
          <div style={{ marginBottom: '32px' }}>
            <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '10px', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#B96A3C', marginBottom: '10px' }}>
              {project.primaryLabel}
            </p>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '15px', lineHeight: 1.8, color: '#444444' }}>
              {project.primaryText}
            </p>
          </div>

          <div style={{ height: '1px', background: '#EAE5DF', marginBottom: '32px' }} />

          {/* Secondary block: Solution / Key Findings & Impact */}
          <div style={{ marginBottom: '32px' }}>
            <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '10px', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#B96A3C', marginBottom: '10px' }}>
              {project.secondaryLabel}
            </p>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '15px', lineHeight: 1.8, color: '#444444' }}>
              {project.secondaryText}
            </p>
          </div>

          <div style={{ height: '1px', background: '#EAE5DF', marginBottom: '32px' }} />

          {/* Architecture / Pipeline */}
          <div style={{ marginBottom: '32px' }}>
            <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '10px', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#B96A3C', marginBottom: '10px' }}>
              {project.architectureLabel}
            </p>
            <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '13px', lineHeight: 1.9, color: '#555555' }}>
              {project.architecture}
            </p>
          </div>

          <div style={{ height: '1px', background: '#EAE5DF', marginBottom: '32px' }} />

          {/* Key features */}
          <div style={{ marginBottom: '32px' }}>
            <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '10px', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#B96A3C', marginBottom: '14px' }}>
              {project.isDataProject ? 'Analytical Highlights' : 'Key Features'}
            </p>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {project.features.map((f, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', marginBottom: '8px' }}>
                  <span style={{ color: '#B96A3C', fontSize: '12px', marginTop: '3px', flexShrink: 0 }}>—</span>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '14px', color: '#444', lineHeight: 1.65 }}>{f}</span>
                </li>
              ))}
            </ul>
          </div>

          <div style={{ height: '1px', background: '#EAE5DF', marginBottom: '32px' }} />

          {/* Tech stack */}
          <div style={{ marginBottom: '32px' }}>
            <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '10px', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#B96A3C', marginBottom: '14px' }}>
              Technology Stack
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {project.tech.map(t => (
                <span key={t} style={{ fontFamily: "'DM Mono', monospace", fontSize: '11px', letterSpacing: '0.06em', color: '#111111', border: '1px solid #DDD6CE', padding: '5px 12px' }}>
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Code annotation — unique per project */}
          {project.annotation && (
            <div style={{ marginBottom: '32px' }}>
              <div style={{ height: '1px', background: '#EAE5DF', marginBottom: '32px' }} />
              <CodeAnnotation
                snippet={project.annotation}
                label={project.annotationLabel || 'engineering approach'}
                bg="warm"
                delay={0}
                style={{ maxWidth: '280px' }}
              />
            </div>
          )}

          {/* Expandable — challenges & lessons */}
          <div>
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
          </div>

          {/* Links */}
          <div style={{ display: 'flex', gap: '16px', marginTop: '36px', flexWrap: 'wrap' }}>
            <a
              href={project.primaryLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.title} ${project.primaryLinkLabel.replace(' ↗', '')}`}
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
              {project.primaryLinkLabel}
            </a>
            <a
              href={project.secondaryLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} ${project.secondaryLinkLabel.replace(' ↗', '')}`}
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
              {project.secondaryLinkLabel}
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
};

/* ── Projects section ───────────────────────────────────────────────────── */
const Projects = () => {
  const { role } = useRole();

  const visibleProjects = role === 'all'
    ? PROJECTS
    : PROJECTS.filter(project => project.roleGroup === role);

  const subtitle = PROJECTS_SUBTITLE_BY_ROLE[role] || PROJECTS_SUBTITLE_BY_ROLE.all;

  return (
    <section
      id="projects"
      aria-label="Selected Work"
      style={{ background: '#F8F5F1', borderTop: '1px solid #DDD6CE', position: 'relative' }}
    >
      <LensHairlineSweep roleKey={role} />

      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 24px' }} className="md:px-12">
        <div style={{ paddingTop: '96px' }}>

          {/* Header */}
          <motion.p {...inView(0)} className="section-label" style={{ marginBottom: '16px' }}>
            05 — Selected Work
          </motion.p>
          <EditorialRoleSwap swapKey={`proj-sub-${role}`}>
            <p style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', fontSize: 'clamp(20px, 2.5vw, 32px)', color: '#666666', marginBottom: '36px' }}>
              {subtitle}
            </p>
          </EditorialRoleSwap>

          {/* Editorial Role-Lens Segmented Filter Bar */}
          <motion.div {...inView(0.15)} style={{ marginBottom: '64px' }}>
            <RoleSwitcher layoutId="activeRolePill" />
          </motion.div>

          {/* Case studies with smooth layout transitions and dynamic numbering */}
          <motion.div layout>
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((project, index) => (
                <ProjectCaseStudy
                  key={project.id}
                  project={project}
                  index={index}
                  displayNumber={String(index + 1).padStart(2, '0')}
                  imageLeft={index % 2 === 0}
                />
              ))}
            </AnimatePresence>
          </motion.div>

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
};

export default Projects;
