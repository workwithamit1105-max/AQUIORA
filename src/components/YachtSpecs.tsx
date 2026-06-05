import { motion } from 'motion/react';
import { useState } from 'react';
import { yachts } from '../data/yachts';
import SpecDrawer from './SpecDrawer';

export default function YachtSpecs() {
  const [selectedYacht, setSelectedYacht] = useState<string | null>(null);

  return (
    <section style={{ backgroundColor: 'var(--bg-base)', padding: 'clamp(80px,10vw,140px) clamp(24px,6vw,96px)' }}>
      <div style={{ marginBottom: '60px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
          <div style={{ width: '40px', height: '1px', background: 'var(--accent)' }} />
          <span style={{ fontSize: '10px', letterSpacing: '0.3em', color: 'var(--accent)' }}>
            THE FLEET
          </span>
        </div>
        <h2 style={{ fontSize: 'clamp(40px,6vw,80px)', color: '#0c0c0e', lineHeight: 0.9 }}>
          THREE VESSELS.<br/>ONE STANDARD.
        </h2>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '16px'
      }}>
        {yachts.map((yacht, i) => (
          <motion.div
            key={yacht.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ delay: i * 0.12, duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
            className="yacht-card"
            style={{
              position: 'relative',
              overflow: 'hidden',
              borderRadius: '4px',
              border: '1px solid rgba(12,12,14,0.06)',
              background: 'white',
              cursor: 'pointer'
            }}
          >
            <div style={{ position: 'relative', overflow: 'hidden', aspectRatio: '9/16' }}>
              <video
                className="yacht-card-video"
                src={`/videos/fleet-${yacht.id}.mp4`}
                autoPlay loop muted playsInline
                style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.8s var(--ease-luxury)' }}
              />
              <div style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to top, rgba(10,15,26,0.85) 0%, rgba(0,0,0,0.1) 60%, transparent 100%)'
              }} />
              <div style={{
                position: 'absolute',
                top: '16px',
                right: '16px',
                background: 'rgba(0,0,0,0.2)',
                backdropFilter: 'blur(8px)',
                borderRadius: '100px',
                padding: '6px 14px',
                fontSize: '8px',
                letterSpacing: '0.3em',
                color: 'white',
                border: '1px solid rgba(255,255,255,0.15)'
              }}>
                {yacht.quickSpecs[0].value}
              </div>
              <div style={{ position: 'absolute', bottom: '20px', left: '20px' }}>
                <div style={{ fontSize: '8px', letterSpacing: '0.25em', color: 'rgba(255,255,255,0.5)', marginBottom: '4px' }}>
                  {yacht.tagline}
                </div>
                <div style={{ fontSize: '17px', letterSpacing: '0.08em', color: 'white' }}>
                  {yacht.name}
                </div>
              </div>
            </div>

            <div style={{ background: 'white', padding: '24px 24px 28px' }}>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '8px 4px',
                marginBottom: '20px'
              }}>
                {yacht.quickSpecs.slice(0, 4).map((spec, idx) => (
                  <div key={idx}>
                    <div style={{ fontSize: '8px', letterSpacing: '0.25em', color: 'rgba(12,12,14,0.38)', marginBottom: '2px' }}>
                      {spec.label}
                    </div>
                    <div style={{ fontSize: '12px', letterSpacing: '0.1em', color: 'var(--accent)', fontWeight: 400 }}>
                      {spec.value}
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  onClick={() => setSelectedYacht(yacht.id)}
                  style={{
                    background: 'var(--accent)',
                    color: 'white',
                    padding: '10px 0',
                    flex: 1,
                    fontSize: '9px',
                    letterSpacing: '0.2em',
                    borderRadius: '2px',
                    border: 'none',
                    cursor: 'pointer'
                  }}
                >
                  QUICK SPECS
                </button>
                <button
                  onClick={() => setSelectedYacht(yacht.id)}
                  style={{
                    background: 'transparent',
                    border: '1px solid rgba(12,12,14,0.5)',
                    color: 'rgba(12,12,14,0.5)',
                    padding: '10px 0',
                    flex: 1,
                    fontSize: '9px',
                    letterSpacing: '0.2em',
                    borderRadius: '2px',
                    cursor: 'pointer'
                  }}
                >
                  FULL SHEET
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', marginTop: '48px' }}>
        <button style={{
          background: 'var(--accent)',
          color: 'white',
          padding: '14px 40px',
          fontSize: '10px',
          letterSpacing: '0.22em',
          borderRadius: '2px',
          border: 'none',
          cursor: 'pointer'
        }}>
          COMPARE ALL THREE
        </button>
      </div>

      <SpecDrawer yachtId={selectedYacht} onClose={() => setSelectedYacht(null)} />
    </section>
  );
}
