export default function Footer() {
  return (
    <section style={{ position: 'relative', overflow: 'hidden', minHeight: '480px' }}>
      <video
        src="/videos/hull-cutting.mp4"
        autoPlay loop muted playsInline
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
      />
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(to bottom, rgba(5,10,20,0.75) 0%, rgba(5,10,20,0.82) 100%)'
      }} />
      {/* Corner vignette to mask watermark */}
      <div style={{
        position: 'absolute',
        top: 0,
        right: 0,
        width: '35%',
        height: '25%',
        background: 'radial-gradient(ellipse at top right, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.3) 40%, transparent 70%)',
        zIndex: 2,
        pointerEvents: 'none'
      }} />

      <div style={{ position: 'relative', zIndex: 10, padding: 'clamp(64px,8vw,100px) clamp(24px,6vw,96px)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr 1fr', gap: '80px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <svg width="24" height="24" viewBox="0 0 20 20">
                <circle cx="10" cy="5" r="2.4" stroke="white" strokeWidth="1.5" fill="none" />
                <line x1="10" y1="7.4" x2="10" y2="16" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M5 11 Q10 14 15 11" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                <line x1="7" y1="16" x2="13" y2="16" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              <span style={{ fontSize: '20px', color: 'white', letterSpacing: '0.28em' }}>AQUIORA</span>
            </div>
            <div style={{ fontSize: '9px', letterSpacing: '0.28em', color: 'rgba(255,255,255,0.4)', marginTop: '16px' }}>
              SINCE 1975. THE SEA IS YOURS.
            </div>
          </div>

          <div>
            <div style={{ fontSize: '8px', letterSpacing: '0.35em', color: 'rgba(147,197,253,0.7)', marginBottom: '20px' }}>
              NAVIGATION
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {['Journeys', 'Fleet', 'Membership', 'Academy', 'Blog'].map((link, i) => (
                <a key={i} href="#" style={{ fontSize: '9px', letterSpacing: '0.2em', color: 'rgba(255,255,255,0.4)', textDecoration: 'none', transition: 'color 0.3s' }}
                   onMouseEnter={e => e.currentTarget.style.color = 'rgba(255,255,255,0.85)'}
                   onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.4)'}
                >
                  {link}
                </a>
              ))}
            </div>
          </div>

          <div>
            <div style={{ fontSize: '8px', letterSpacing: '0.35em', color: 'rgba(147,197,253,0.7)', marginBottom: '20px' }}>
              SERVICES
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {['Private Charter', 'Corporate Events', 'Race Programme', 'Concierge', 'Press & Media'].map((link, i) => (
                <a key={i} href="#" style={{ fontSize: '9px', letterSpacing: '0.2em', color: 'rgba(255,255,255,0.4)', textDecoration: 'none', transition: 'color 0.3s' }}
                   onMouseEnter={e => e.currentTarget.style.color = 'rgba(255,255,255,0.85)'}
                   onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.4)'}
                >
                  {link}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div style={{ marginTop: '64px', paddingTop: '24px', borderTop: '1px solid rgba(255,255,255,0.08)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: '8px', color: 'rgba(255,255,255,0.25)', letterSpacing: '0.2em' }}>
            © 2025 AQUIORA PRIVATE YACHT CLUB. ALL RIGHTS RESERVED.
          </div>
          <div style={{ display: 'flex', gap: '16px' }}>
            <a href="#" style={{ fontSize: '8px', color: 'rgba(255,255,255,0.25)', textDecoration: 'none', letterSpacing: '0.2em' }}>PRIVACY POLICY</a>
            <a href="#" style={{ fontSize: '8px', color: 'rgba(255,255,255,0.25)', textDecoration: 'none', letterSpacing: '0.2em' }}>TERMS</a>
          </div>
        </div>
      </div>
    </section>
  );
}
