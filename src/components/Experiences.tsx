import { motion } from 'motion/react';

export default function Experiences() {
  const experiences = [
    {
      category: 'PRIVATE CHARTER',
      title: 'VESSEL & CREW',
      desc: 'Custom itineraries across Mediterranean to Pacific. Complete privacy with our world-class crew attending to every detail.'
    },
    {
      category: 'RACING PROGRAM',
      title: 'OFFSHORE & INSHORE',
      desc: 'Join our competitive racing calendar. Test your skills on performance vessels alongside professional tacticians.'
    },
    {
      category: 'CONCIERGE',
      title: '24 / 7 ACCESS',
      desc: 'Every detail handled — provisioning, berthing, customs. A seamless transition from land to sea.'
    }
  ];

  return (
    <section style={{ position: 'relative', overflow: 'hidden', minHeight: '100vh' }}>
      <video
        src="/videos/experiences-bg.mp4"
        autoPlay
        loop
        muted
        playsInline
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
      />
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
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '15%',
        background: 'linear-gradient(to bottom, rgba(0,0,0,0.45) 0%, transparent 100%)',
        zIndex: 2,
        pointerEvents: 'none'
      }} />
      <div style={{
        position: 'relative',
        zIndex: 10,
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        minHeight: '100vh',
        padding: 'clamp(80px,10vw,140px) clamp(24px,6vw,96px)',
        gap: '80px',
        alignContent: 'center'
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
            <div style={{ width: '24px', height: '1px', background: 'rgba(147,197,253,0.6)' }} />
            <span style={{ fontSize: '10px', letterSpacing: '0.3em', color: 'rgba(147,197,253,0.85)' }}>
              CURATED FOR MEMBERS
            </span>
          </div>
          <h2 style={{
            fontSize: 'clamp(36px,4.5vw,72px)',
            fontWeight: 400,
            lineHeight: 0.95,
            color: 'white'
          }}>
            LIFE BEYOND<br/>THE HORIZON
          </h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.12, duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
              className="glass-card"
              style={{ padding: '24px 28px' }}
            >
              <div style={{ fontSize: '8px', letterSpacing: '0.3em', color: 'rgba(147,197,253,0.7)', marginBottom: '8px' }}>
                {exp.category}
              </div>
              <div style={{ fontSize: '18px', color: 'white', letterSpacing: '0.05em', marginBottom: '12px' }}>
                {exp.title}
              </div>
              <div style={{ fontSize: '10px', lineHeight: 1.8, letterSpacing: '0.15em', color: 'rgba(255,255,255,0.55)' }}>
                {exp.desc}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
