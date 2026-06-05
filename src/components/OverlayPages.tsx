import { motion, AnimatePresence } from 'motion/react';

interface OverlayPageProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
}

export default function OverlayPage({ isOpen, onClose, title }: OverlayPageProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 200,
            backgroundColor: 'var(--bg-base)',
            overflowY: 'auto',
          }}
        >
          {/* STICKY HEADER BAR */}
          <div style={{
            position: 'sticky',
            top: 0,
            zIndex: 10,
            height: '72px',
            backgroundColor: 'rgba(248,246,242,0.92)',
            backdropFilter: 'blur(24px) saturate(180%)',
            borderBottom: '1px solid rgba(12,12,14,0.07)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 clamp(24px,6vw,80px)',
          }}>
            {/* Left: AQUIORA anchor SVG + wordmark + "/" + PAGE NAME */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <svg width="18" height="18" viewBox="0 0 20 20">
                <circle cx="10" cy="5" r="2.4" stroke="#1c3557" strokeWidth="1.5" fill="none" />
                <line x1="10" y1="7.4" x2="10" y2="16" stroke="#1c3557" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M5 11 Q10 14 15 11" stroke="#1c3557" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                <line x1="7" y1="16" x2="13" y2="16" stroke="#1c3557" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              <span style={{ fontSize: '14px', letterSpacing: '0.28em', color: '#0c0c0e' }}>
                AQUIORA
              </span>
              <span style={{ color: 'rgba(12,12,14,0.3)', margin: '0 8px' }}>/</span>
              <span style={{ fontSize: '10px', letterSpacing: '0.2em', color: 'var(--accent)' }}>
                {title.toUpperCase()}
              </span>
            </div>
            
            {/* Right: Close Button */}
            <button
              onClick={onClose}
              style={{
                background: 'transparent',
                border: 'none',
                fontSize: '24px',
                cursor: 'pointer',
                color: '#0c0c0e',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '8px'
              }}
            >
              ×
            </button>
          </div>

          {/* PAGE CONTENT */}
          <div style={{ padding: 'clamp(80px,10vw,140px) clamp(24px,6vw,96px)', minHeight: 'calc(100vh - 72px)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
             <div style={{ maxWidth: '800px', textAlign: 'center' }}>
               <h1 style={{ fontSize: 'clamp(48px, 8vw, 100px)', color: '#0c0c0e', marginBottom: '40px', lineHeight: 0.9 }}>
                 {title.toUpperCase()}
               </h1>
               <p style={{ fontSize: '14px', lineHeight: 1.8, letterSpacing: '0.1em', color: 'rgba(12,12,14,0.6)', marginBottom: '60px' }}>
                 This section is currently being curated for our exclusive members. Check back soon for the full {title.toLowerCase()} experience.
               </p>
               <button
                 onClick={onClose}
                 style={{
                   padding: '16px 40px',
                   background: 'var(--accent)',
                   color: 'white',
                   border: 'none',
                   borderRadius: '2px',
                   fontSize: '10px',
                   letterSpacing: '0.2em',
                   cursor: 'pointer'
                 }}
               >
                 RETURN TO PORT
               </button>
             </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export const Blog = (props: Omit<OverlayPageProps, 'title'>) => <OverlayPage {...props} title="Blog" />;
export const JourneysPage = (props: Omit<OverlayPageProps, 'title'>) => <OverlayPage {...props} title="Journeys" />;
export const MembershipPage = (props: Omit<OverlayPageProps, 'title'>) => <OverlayPage {...props} title="Membership Options" />;
export const AboutPage = (props: Omit<OverlayPageProps, 'title'>) => <OverlayPage {...props} title="About Us" />;
