import { motion, AnimatePresence } from 'motion/react';
import { yachts } from '../data/yachts';

interface SpecDrawerProps {
  yachtId: string | null;
  onClose: () => void;
}

export default function SpecDrawer({ yachtId, onClose }: SpecDrawerProps) {
  const yacht = yachts.find(y => y.id === yachtId);

  return (
    <AnimatePresence>
      {yachtId && yacht && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            style={{ position: 'fixed', inset: 0, zIndex: 199, background: 'rgba(0,0,0,0.4)' }}
          />
          <motion.div
            initial={{ x: 440 }}
            animate={{ x: 0 }}
            exit={{ x: 440 }}
            transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
            className="spec-drawer"
            style={{
              position: 'fixed',
              top: 0,
              right: 0,
              width: 'clamp(320px, 90vw, 440px)',
              height: '100vh',
              zIndex: 200,
              overflowY: 'auto',
              padding: '40px'
            }}
          >
            <button
              onClick={onClose}
              style={{
                position: 'absolute',
                top: '40px',
                right: '40px',
                background: 'none',
                border: '1px solid rgba(12,12,14,0.15)',
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                color: '#0c0c0e',
                fontSize: '16px'
              }}
            >
              ×
            </button>

            <div style={{ marginTop: '40px' }}>
              <div style={{ fontSize: '10px', letterSpacing: '0.3em', color: 'rgba(12,12,14,0.4)', marginBottom: '8px' }}>
                FULL SPECIFICATIONS
              </div>
              <h3 style={{ fontSize: '32px', color: '#0c0c0e', marginBottom: '40px' }}>
                {yacht.name}
              </h3>

              {yacht.fullSpecs.map((category, i) => (
                <div key={i} style={{ marginBottom: '32px' }}>
                  <div style={{ fontSize: '9px', letterSpacing: '0.2em', color: 'var(--accent)', borderBottom: '1px solid rgba(12,12,14,0.08)', paddingBottom: '8px', marginBottom: '16px' }}>
                    {category.category}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {category.items.map((item, j) => (
                      <div key={j} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                        <span style={{ fontSize: '9px', letterSpacing: '0.15em', color: 'rgba(12,12,14,0.5)' }}>{item.label}</span>
                        <span style={{ fontSize: '10px', letterSpacing: '0.1em', color: '#0c0c0e', textAlign: 'right', maxWidth: '60%' }}>{item.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
