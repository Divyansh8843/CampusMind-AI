import React, { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

const CustomCursor = () => {
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [isPointerDevice, setIsPointerDevice] = useState(false);

  const springConfig = { damping: 28, stiffness: 360, mass: 0.4 };
  const ringX = useSpring(-100, springConfig);
  const ringY = useSpring(-100, springConfig);
  const dotX = useSpring(-100, { damping: 45, stiffness: 900 });
  const dotY = useSpring(-100, { damping: 45, stiffness: 900 });

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)');
    if (!mq.matches) return;
    setIsPointerDevice(true);

    const handleMove = (e) => {
      setVisible(true);
      ringX.set(e.clientX);
      ringY.set(e.clientY);
      dotX.set(e.clientX);
      dotY.set(e.clientY);

      const target = e.target;
      const interactive = target?.closest?.('a, button, summary, [role="button"], [role="switch"], input, textarea, select');
      setHovering(!!interactive);
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [ringX, ringY, dotX, dotY]);

  if (!isPointerDevice) return null;

  return (
    <>
      {/* Outer Smooth Glow Ring */}
      <motion.div
        aria-hidden="true"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: hovering ? 1.85 : 1,
        }}
        transition={{ duration: 0.2 }}
        className={`pointer-events-none fixed top-0 left-0 z-[999] h-9 w-9 rounded-full border transition-colors duration-200 ${
          hovering
            ? 'border-emerald-400 bg-indigo-500/15 shadow-[0_0_24px_rgba(99,102,241,0.45)]'
            : 'border-indigo-400/70 bg-transparent'
        }`}
      />
      {/* Crisp Inner Dot */}
      <motion.div
        aria-hidden="true"
        style={{
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: hovering ? 0.5 : 1,
        }}
        transition={{ duration: 0.15 }}
        className="pointer-events-none fixed top-0 left-0 z-[999] h-2 w-2 rounded-full bg-gradient-to-r from-sky-400 via-indigo-500 to-emerald-400 shadow-[0_0_10px_rgba(56,189,248,0.8)]"
      />
    </>
  );
};

export default CustomCursor;
