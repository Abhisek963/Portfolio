import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_LINKS = [
  { label: 'About',      href: '#about' },
  { label: 'Work',       href: '#projects' },
  { label: 'Stack',      href: '#stack' },
  { label: 'Contact',    href: '#contact' },
];

const Navbar = () => {
  const [menuOpen,   setMenuOpen]   = useState(false);
  const [scrolled,   setScrolled]   = useState(false);
  const [activeSection, setActive]  = useState('');

  /* Detect scroll for nav shadow */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Intersection-based active section highlight */
  useEffect(() => {
    const ids = ['about', 'projects', 'stack', 'contact'];
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );
    ids.forEach(id => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 right-0 z-50"
        style={{
          background: 'rgba(248,245,241,0.92)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderBottom: scrolled ? '1px solid #DDD6CE' : '1px solid transparent',
          transition: 'border-color 0.3s ease',
        }}
        role="navigation"
        aria-label="Main navigation"
      >
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}
             className="flex items-center justify-between px-6 md:px-12 py-5">

          {/* Logo */}
          <a href="#"
             aria-label="Abhisek Singh — Home"
             style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', fontWeight: 700, fontSize: '22px', color: '#111111', textDecoration: 'none', letterSpacing: '-0.01em' }}>
            A.S
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-10">
            {NAV_LINKS.map(({ label, href }) => {
              const id = href.replace('#', '');
              const isActive = activeSection === id;
              return (
                <a
                  key={label}
                  href={href}
                  className="underline-slide"
                  style={{
                    fontFamily: "'DM Mono', monospace",
                    fontSize: '11px',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: isActive ? '#B96A3C' : '#666666',
                    textDecoration: 'none',
                    transition: 'color 0.25s ease',
                  }}
                  onMouseEnter={e => e.currentTarget.style.color = '#B96A3C'}
                  onMouseLeave={e => { if (!isActive) e.currentTarget.style.color = '#666666'; }}
                >
                  {label}
                </a>
              );
            })}
          </div>

          {/* Desktop CTA */}
          <a
            href="mailto:noname20040224@gmail.com"
            className="hidden md:inline-flex"
            aria-label="Email Abhisek"
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: '11px',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: '#111111',
              border: '1px solid #DDD6CE',
              padding: '8px 18px',
              textDecoration: 'none',
              transition: 'border-color 0.25s, color 0.25s',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = '#B96A3C'; e.currentTarget.style.color = '#B96A3C'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = '#DDD6CE'; e.currentTarget.style.color = '#111111'; }}
          >
            Get in Touch
          </a>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            className="md:hidden flex flex-col justify-center items-center w-8 h-8 gap-[5px]"
          >
            <motion.span animate={menuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
              style={{ display:'block', width:'22px', height:'1px', background:'#111111', transformOrigin:'center' }} />
            <motion.span animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
              style={{ display:'block', width:'22px', height:'1px', background:'#111111' }} />
            <motion.span animate={menuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
              style={{ display:'block', width:'22px', height:'1px', background:'#111111', transformOrigin:'center' }} />
          </button>
        </div>
      </motion.nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-[69px] left-0 right-0 z-40 md:hidden"
            style={{ background: '#F8F5F1', borderBottom: '1px solid #DDD6CE' }}
          >
            {NAV_LINKS.map(({ label, href }, i) => (
              <motion.a
                key={label}
                href={href}
                onClick={closeMenu}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06, duration: 0.35 }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  padding: '18px 24px',
                  fontFamily: "'DM Mono', monospace",
                  fontSize: '12px',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: '#111111',
                  textDecoration: 'none',
                  borderBottom: '1px solid #EAE5DF',
                }}
              >
                <span style={{ color: '#B96A3C', marginRight: '16px', fontSize: '10px' }}>0{i+1}</span>
                {label}
              </motion.a>
            ))}
            <div style={{ padding: '20px 24px' }}>
              <a href="mailto:noname20040224@gmail.com"
                 onClick={closeMenu}
                 style={{ fontFamily: "'DM Mono', monospace", fontSize: '11px', color: '#B96A3C', textDecoration: 'none', letterSpacing: '0.08em' }}>
                noname20040224@gmail.com
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
