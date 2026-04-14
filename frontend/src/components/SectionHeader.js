import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const SectionHeader = ({ eyebrow, title, description, centered = true, light = false, className = '' }) => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <div
      ref={ref}
      className={`${
        centered ? 'text-center mx-auto max-w-2xl' : ''
      } mb-10 ${className}`}
    >
      {eyebrow && (
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4 }}
          style={{
            display: 'block',
            fontSize: '0.7rem',
            textTransform: 'uppercase',
            letterSpacing: '0.18em',
            fontWeight: 600,
            color: light ? 'rgba(196,181,253,1)' : '#6B21A8',
            marginBottom: '0.5rem',
          }}
        >
          {eyebrow}
        </motion.span>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.1 }}
        style={{
          fontFamily: 'Montserrat, sans-serif',
          fontWeight: 800,
          fontSize: 'clamp(1.5rem, 3vw, 2.1rem)',
          letterSpacing: '-0.02em',
          color: light ? '#fff' : '#0f0e17',
          lineHeight: 1.2,
        }}
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          style={{
            marginTop: '0.75rem',
            fontSize: '0.95rem',
            lineHeight: 1.7,
            color: light ? 'rgba(196,181,253,0.85)' : '#4B5563',
          }}
        >
          {description}
        </motion.p>
      )}
    </div>
  );
};

export default SectionHeader;
