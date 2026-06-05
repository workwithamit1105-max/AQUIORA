import { motion } from 'motion/react';
import { testimonials } from '../data/testimonials';

export default function Testimonials() {
  return (
    <section style={{ backgroundColor: 'var(--bg-base)', padding: 'clamp(80px,10vw,140px) 0' }}>
      <div style={{ paddingLeft: 'clamp(24px,6vw,96px)', marginBottom: '40px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
          <div style={{ width: '40px', height: '1px', background: 'var(--accent)' }} />
          <span style={{ fontSize: '10px', letterSpacing: '0.3em', color: 'var(--accent)' }}>
            MEMBER VOICES
          </span>
        </div>
        <h2 style={{ fontSize: 'clamp(40px,6vw,80px)', color: '#0c0c0e' }}>
          THOSE WHO KNOW.
        </h2>
      </div>

      <div className="testimonial-rail scrollbar-hide" style={{
        display: 'flex',
        overflowX: 'auto',
        scrollSnapType: 'x mandatory',
        gap: '20px',
        paddingLeft: 'clamp(24px,6vw,96px)',
        paddingRight: 'clamp(24px,6vw,96px)'
      }}>
        {testimonials.map((t, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.07, duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
            className="card"
            style={{
              flexShrink: 0,
              width: 'clamp(280px,30vw,380px)',
              padding: '36px'
            }}
          >
            <p style={{ fontStyle: 'italic', fontSize: '12px', lineHeight: 1.9, color: 'rgba(12,12,14,0.7)', marginBottom: '28px' }}>
              {t.quote}
            </p>
            <div style={{ width: '24px', height: '1px', background: 'var(--accent)', marginBottom: '20px' }} />
            <div style={{ fontSize: '11px', letterSpacing: '0.2em', color: '#0c0c0e', marginBottom: '4px' }}>
              {t.name}
            </div>
            <div style={{ fontSize: '9px', letterSpacing: '0.2em', color: 'rgba(12,12,14,0.4)' }}>
              {t.role} · {t.tag}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
