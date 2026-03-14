import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const GooeyCursor = () => {
  // Don't render on touch/mobile devices — custom cursor breaks native taps
  if (typeof window !== 'undefined' && window.matchMedia('(hover: none), (pointer: coarse)').matches) {
    return null;
  }

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { stiffness: 20, damping: 20, mass: 0.8 };
  const smoothX = useSpring(cursorX, springConfig);
  const smoothY = useSpring(cursorY, springConfig);

  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const moveCursor = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleMouseOver = (e) => {
      // Find if we hovered an interactive element
      if (e.target.closest('a, button, input, textarea, [data-interactive="true"]')) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [cursorX, cursorY]);

  return (
    <>
      {/* Inline SVG Filter for Gooey Effect */}
      <svg style={{ position: 'absolute', width: 0, height: 0 }}>
        <filter id="goo">
          <feGaussianBlur in="SourceGraphic" stdDeviation="9" result="blur" />
          <feColorMatrix
            in="blur"
            mode="matrix"
            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 24 -10"
            result="goo"
          />
          <feComposite in="SourceGraphic" in2="goo" operator="atop" />
        </filter>
      </svg>

      {/* Cursor Container */}
      <div
        className="fixed inset-0 pointer-events-none z-[9999]"
        style={{ filter: 'url(#goo)', mixBlendMode: 'difference' }}
      >
        {/* Large lagging blob */}
        <motion.div
          className="absolute bg-white rounded-full bg-white opacity-100"
          animate={{
            width: isHovered ? 68 : 40,
            height: isHovered ? 68 : 40,
          }}
          transition={{
            type: "spring",
            stiffness: 150,
            damping: 15,
            mass: 0.5
          }}
          style={{
            x: smoothX,
            y: smoothY,
            translateX: "-50%",
            translateY: "-50%"
          }}
        />

        {/* Small precise dot */}
        <motion.div
          className="absolute bg-white rounded-full bg-white opacity-100"
          style={{
            x: cursorX,
            y: cursorY,
            width: 10,
            height: 10,
            translateX: "-50%",
            translateY: "-50%"
          }}
        />
      </div>
    </>
  );
};

export default GooeyCursor;
