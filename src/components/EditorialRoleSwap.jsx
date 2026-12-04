import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

export const EditorialRoleSwap = ({ swapKey, children, style, className }) => (
  <AnimatePresence mode="wait">
    <motion.div
      key={swapKey}
      initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      exit={{ opacity: 0, y: -8, filter: 'blur(4px)' }}
      transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
      style={style}
      className={className}
    >
      {children}
    </motion.div>
  </AnimatePresence>
);

export const LensHairlineSweep = ({ roleKey }) => (
  <motion.div
    key={`sweep-${roleKey}`}
    aria-hidden="true"
    initial={{ scaleX: 0, opacity: 0.95 }}
    animate={{ scaleX: [0, 1, 1], opacity: [0.95, 0.95, 0] }}
    transition={{ duration: 0.65, times: [0, 0.55, 1], ease: EDITORIAL_EASE }}
    style={{
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: '2px',
      background: '#B96A3C',
      transformOrigin: 'left center',
      pointerEvents: 'none',
      zIndex: 5,
    }}
  />
);

