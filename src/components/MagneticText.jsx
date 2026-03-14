import React, { useRef, useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const MagneticText = ({ children, className = "" }) => {
  const ref = useRef(null);

  const tx = useMotionValue(0);
  const ty = useMotionValue(0);
  const scaleValue = useMotionValue(1);
  const rotX = useMotionValue(0);
  const rotY = useMotionValue(0);

  const springConfig = { stiffness: 150, damping: 15, mass: 0.1 };
  
  const springTx = useSpring(tx, springConfig);
  const springTy = useSpring(ty, springConfig);
  const springScale = useSpring(scaleValue, springConfig);
  const springRotX = useSpring(rotX, springConfig);
  const springRotY = useSpring(rotY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!ref.current) return;
      
      const rect = ref.current.getBoundingClientRect();
      const elementCenterX = rect.left + rect.width / 2;
      const elementCenterY = rect.top + rect.height / 2;
      
      const dx = e.clientX - elementCenterX;
      const dy = e.clientY - elementCenterY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      
      const RADIUS = 180;
      
      if (dist < RADIUS) {
        const pull = 1 - (dist / RADIUS);
        
        tx.set(dx * pull * 0.45);
        ty.set(dy * pull * 0.45);
        scaleValue.set(1 + pull * 0.06);
        
        // Map dx/dy to rotate
        const rY = (dx / RADIUS) * 18 * pull;
        const rX = -(dy / RADIUS) * 18 * pull;
        
        rotX.set(rX);
        rotY.set(rY);
      } else {
        tx.set(0);
        ty.set(0);
        scaleValue.set(1);
        rotX.set(0);
        rotY.set(0);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [tx, ty, scaleValue, rotX, rotY]);

  return (
    <motion.div
      ref={ref}
      className={`inline-block ${className}`}
      style={{
        x: springTx,
        y: springTy,
        scale: springScale,
        rotateX: springRotX,
        rotateY: springRotY,
        willChange: 'transform',
        transformStyle: 'preserve-3d',
      }}
    >
      {children}
    </motion.div>
  );
};

export default MagneticText;
