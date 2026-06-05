import { motion } from 'motion/react';

export default function Membership() {
  return (
    <section style={{ backgroundColor: 'var(--bg-base)', padding: 'clamp(80px,10vw,140px) clamp(24px,6vw,96px)' }}>
      <div style={{ marginBottom: '60px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
          <div style={{ width: '40px', height: '1px', background: 'var(--accent)' }} />
          <span style={{ fontSize: '10px', letterSpacing: '0.3em', color: 'var(--accent)' }}>
            MEMBERSHIP
          </span>
        </div>
        <h2 style={{ fontSize: 'clamp(40px,6vw,80px)', color: '#0c0c0e' }}>
          SELECT YOUR TIER.
        </h2>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '80px', alignItems: 'start' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* SIGNATURE */}
          <div className="card" style={{ padding: '32px' }}>
            <div style={{ fontSize: '8px', letterSpacing: '0.3em', color: 'rgba(12,12,14,0.4)', marginBottom: '8px' }}>
              ENTRY LEVEL
            </div>
            <div style={{ fontSize: '9px', letterSpacing: '0.25em', color: 'var(--accent)', marginBottom: '24px' }}>
              SIGNATURE
            </div>
            <div style={{ marginBottom: '24px' }}>
              <span style={{ fontSize: '40px', color: '#0c0c0e', fontWeight: 400 }}>$15,000</span>
              <span style={{ fontSize: '9px', color: 'rgba(12,12,14,0.4)', marginLeft: '8px' }}>/ YEAR</span>
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 32px 0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {["DEDICATED BERTH ACCESS", "RACE ENTRY DISCOUNTS", "CONCIERGE HOTLINE", "2 GUEST PASSES / YEAR"].map((feature, i) => (
                <li key={i} style={{ fontSize: '10px', letterSpacing: '0.15em', color: 'rgba(12,12,14,0.6)' }}>
                  ✓ {feature}
                </li>
              ))}
            </ul>
            <button style={{ width: '100%', padding: '12px', background: 'var(--accent)', color: 'white', border: 'none', borderRadius: '2px', fontSize: '10px', letterSpacing: '0.2em', cursor: 'pointer' }}>
              APPLY NOW
            </button>
          </div>

          {/* COMMODORE */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08, duration: 0.6 }}
            className="card-accent"
            style={{ padding: '32px' }}
          >
            <div style={{ background: 'var(--accent)', color: 'white', fontSize: '8px', letterSpacing: '0.3em', padding: '4px 12px', borderRadius: '2px', marginBottom: '16px', display: 'inline-block' }}>
              MOST POPULAR
            </div>
            <div style={{ fontSize: '8px', letterSpacing: '0.3em', color: 'rgba(12,12,14,0.4)', marginBottom: '8px' }}>
              ADVANCED ACCESS
            </div>
            <div style={{ fontSize: '9px', letterSpacing: '0.25em', color: 'var(--accent)', marginBottom: '24px' }}>
              COMMODORE
            </div>
            <div style={{ marginBottom: '24px' }}>
              <span style={{ fontSize: '40px', color: 'var(--accent)', fontWeight: 400 }}>$35,000</span>
              <span style={{ fontSize: '9px', color: 'rgba(12,12,14,0.4)', marginLeft: '8px' }}>/ YEAR</span>
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 32px 0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {["PRIORITY CHARTER BOOKING", "FULL RACE CALENDAR ENTRY", "24/7 DEDICATED CONCIERGE", "UNLIMITED GUEST PASSES"].map((feature, i) => (
                <li key={i} style={{ fontSize: '10px', letterSpacing: '0.15em', color: 'rgba(12,12,14,0.6)' }}>
                  ✓ {feature}
                </li>
              ))}
            </ul>
            <button style={{ width: '100%', padding: '12px', background: 'var(--accent)', color: 'white', border: 'none', borderRadius: '2px', fontSize: '10px', letterSpacing: '0.2em', cursor: 'pointer' }}>
              APPLY NOW
            </button>
          </motion.div>

          {/* FOUNDERS CIRCLE */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.16, duration: 0.6 }}
            className="card"
            style={{ padding: '32px' }}
          >
            <div style={{ fontSize: '8px', letterSpacing: '0.3em', color: 'rgba(12,12,14,0.4)', marginBottom: '8px' }}>
              INVITATION ONLY
            </div>
            <div style={{ fontSize: '9px', letterSpacing: '0.25em', color: 'var(--accent)', marginBottom: '24px' }}>
              FOUNDERS' CIRCLE
            </div>
            <div style={{ marginBottom: '24px', height: '48px', display: 'flex', alignItems: 'center' }}>
              <span style={{ fontSize: '14px', letterSpacing: '0.2em', color: '#0c0c0e', fontWeight: 400 }}>BY INVITATION</span>
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 32px 0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {["EQUITY SHARE OPTIONS", "PRIVATE HELIPAD ACCESS", "GLOBAL FLEET TRANSFER", "BOARD ADVISORY ROLE"].map((feature, i) => (
                <li key={i} style={{ fontSize: '10px', letterSpacing: '0.15em', color: 'rgba(12,12,14,0.6)' }}>
                  ✓ {feature}
                </li>
              ))}
            </ul>
            <button style={{ width: '100%', padding: '12px', background: 'transparent', color: '#0c0c0e', border: '1px solid rgba(12,12,14,0.2)', borderRadius: '2px', fontSize: '10px', letterSpacing: '0.2em', cursor: 'pointer' }}>
              REQUEST INVITATION
            </button>
          </motion.div>
        </div>

        <div style={{ position: 'sticky', top: '120px' }}>
          <div style={{ position: 'relative', overflow: 'hidden', borderRadius: '4px' }}>
            <video
              src="/videos/interior-tour.mp4"
              autoPlay loop muted playsInline
              style={{ width: '100%', height: '560px', objectFit: 'cover', display: 'block' }}
            />
            <div style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: '80%',
              background: 'linear-gradient(to top, rgba(5,10,20,0.9) 0%, rgba(5,10,20,0.6) 40%, transparent 100%)'
            }} />
            <div style={{ position: 'absolute', bottom: 0, left: 0, padding: '32px' }}>
              <div style={{ fontSize: '8px', letterSpacing: '0.3em', color: 'rgba(147,197,253,0.85)', marginBottom: '12px' }}>
                OCEAN ECLIPSE — MAIN SALON
              </div>
              <p style={{ fontSize: '11px', lineHeight: 1.8, color: 'rgba(255,255,255,0.7)', maxWidth: '280px', marginBottom: '20px' }}>
                EXPERIENCE THE PINNACLE OF MARITIME DESIGN WITH OUR AWARD-WINNING INTERIORS.
              </p>
              <button className="glass-mid" style={{
                padding: '12px 28px',
                color: 'white',
                fontSize: '9px',
                letterSpacing: '0.2em',
                border: 'none',
                cursor: 'pointer',
                borderRadius: '2px'
              }}>
                APPLY FOR MEMBERSHIP
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
