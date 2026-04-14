import React, { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';

/* ── 3-D book with flipping pages ── */
const BookAnimation = () => (
  <div
    style={{
      position: 'relative',
      width: 88,
      height: 110,
      perspective: 700,
      perspectiveOrigin: 'center center',
    }}
  >
    {/* ─ Left cover / spine ─ */}
    <div
      style={{
        position: 'absolute',
        left: 0, top: 0,
        width: 44, height: 110,
        background: 'linear-gradient(90deg, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0.28) 100%)',
        borderRadius: '10px 0 0 10px',
        border: '2px solid rgba(255,255,255,0.55)',
        borderRight: '3px solid rgba(255,255,255,0.7)',
        boxShadow: 'inset -3px 0 8px rgba(0,0,0,0.12)',
      }}
    >
      {/* spine lines */}
      {[22, 36, 50, 64, 78, 92].map(top => (
        <div key={top} style={{
          position: 'absolute', left: 7, right: 7, top,
          height: 2, backgroundColor: 'rgba(255,255,255,0.3)', borderRadius: 1,
        }} />
      ))}
    </div>

    {/* ─ Flipping pages (4 stacked, each delayed) ─ */}
    {[0, 1, 2, 3].map(i => (
      <div
        key={i}
        style={{
          position: 'absolute',
          left: 44, top: 3 + i * 1.5,
          width: 42, height: 107 - i * 3,
          backgroundColor: `rgba(255,255,255,${0.97 - i * 0.11})`,
          transformOrigin: 'left center',
          borderRadius: '0 6px 6px 0',
          animation: `ucPageFlip 2.0s cubic-bezier(0.4,0,0.2,1) ${i * 0.22}s infinite`,
          boxShadow: '3px 2px 8px rgba(0,0,0,0.18)',
          zIndex: 4 - i,
        }}
      />
    ))}

    {/* ─ Right cover (back) ─ */}
    <div
      style={{
        position: 'absolute',
        right: 0, top: 0,
        width: 44, height: 110,
        background: 'rgba(255,255,255,0.15)',
        borderRadius: '0 10px 10px 0',
        border: '2px solid rgba(255,255,255,0.35)',
        borderLeft: 'none',
      }}
    />
  </div>
);

/* ── page loader component ── */
export default function PageLoader() {
  const [visible, setVisible] = useState(false);
  const location = useLocation();
  const isFirst = useRef(true);

  useEffect(() => {
    if (isFirst.current) { isFirst.current = false; return; }
    setVisible(true);
    const t = setTimeout(() => setVisible(false), 700);
    return () => clearTimeout(t);
  }, [location.pathname]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          style={{
            position: 'fixed', inset: 0, zIndex: 9999,
            background: 'linear-gradient(135deg, #4c1d95 0%, #6B21A8 60%, #7C3AED 100%)',
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center', gap: 26,
          }}
        >
          <BookAnimation />

          {/* Pulsing dots */}
          <div style={{ display: 'flex', gap: 7, alignItems: 'center' }}>
            {[0, 1, 2].map(i => (
              <div
                key={i}
                style={{
                  width: 7, height: 7, borderRadius: '50%',
                  backgroundColor: 'rgba(255,255,255,0.7)',
                  animation: `ucDotPulse 1.2s ease-in-out ${i * 0.18}s infinite`,
                }}
              />
            ))}
          </div>

          <span
            style={{
              color: 'rgba(255,255,255,0.65)',
              fontFamily: 'Montserrat,sans-serif',
              fontSize: '0.72rem', fontWeight: 600,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
            }}
          >
            Universal Consultancy
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
