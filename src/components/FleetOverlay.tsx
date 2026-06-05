import { motion, AnimatePresence } from 'motion/react';


interface FleetVideoProps {
  videoSrc: string;
  name: string;
  specs: { label: string; value: string }[];
  delay: number;
}

function FleetVideo({ videoSrc, name, specs, delay }: FleetVideoProps) {
  return (
    <div style={{ width: '33.333%', height: '100%', position: 'relative', overflow: 'hidden', flexShrink: 0 }}>
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        transition={{ duration: 0.9 + delay, ease: [0.19, 1, 0.22, 1] }}
        style={{ width: '100%', height: '100%' }}
      >
        <video
          src={videoSrc}
          autoPlay loop muted playsInline
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 55%)'
        }} />
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '40px' }}>
          <div style={{ fontSize: 'clamp(28px,2.5vw,44px)', color: 'white', letterSpacing: '-0.01em', marginBottom: '20px' }}>
            {name}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
            {specs.map((spec, i) => (
              <div key={i}>
                <div style={{ fontSize: '8px', color: 'rgba(255,255,255,0.4)', letterSpacing: '0.3em', marginBottom: '4px' }}>
                  {spec.label}
                </div>
                <div style={{ fontSize: '13px', color: 'white', letterSpacing: '0.1em' }}>
                  {spec.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

interface FleetOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function FleetOverlay({ isOpen, onClose }: FleetOverlayProps) {
  const fleet = [
    {
      name: 'OCEAN ECLIPSE',
      videoSrc: '/videos/fleet-ocean-eclipse.mp4',
      delay: 0,
      specs: [
        { label: 'LENGTH', value: '162FT' },
        { label: 'CRUISING SPEED', value: '14 KNOTS' },
        { label: 'GUESTS', value: 'UP TO 12' },
        { label: 'CABINS', value: '7 STATEROOMS' }
      ]
    },
    {
      name: 'BLACK SOVEREIGN',
      videoSrc: '/videos/fleet-black-sovereign.mp4',
      delay: 0.12,
      specs: [
        { label: 'LENGTH', value: '138FT' },
        { label: 'TOP SPEED', value: '19 KNOTS' },
        { label: 'HULL', value: 'STEEL & ALUMINIUM' },
        { label: 'ENGINES', value: '2×MTU 12V 4000' }
      ]
    },
    {
      name: 'AZURE HORIZON',
      videoSrc: '/videos/fleet-azure-horizon.mp4',
      delay: 0.24,
      specs: [
        { label: 'LENGTH', value: '120FT' },
        { label: 'RANGE', value: '4100NM' },
        { label: 'GUESTS', value: '8+12 CREW' },
        { label: 'DECK', value: 'SUN DECK WITH JACUZZI' }
      ]
    }
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          style={{ position: 'fixed', inset: 0, zIndex: 110, display: 'flex', flexDirection: 'row' }}
        >
          {fleet.map((f, i) => (
            <FleetVideo key={i} {...f} />
          ))}

          <motion.button
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            onClick={onClose}
            style={{
              position: 'fixed',
              top: '32px',
              right: '32px',
              zIndex: 120,
              border: '1px solid rgba(255,255,255,0.2)',
              borderRadius: '100px',
              padding: '12px 28px',
              color: 'white',
              background: 'transparent',
              fontSize: '10px',
              letterSpacing: '0.22em',
              cursor: 'pointer'
            }}
          >
            CLOSE FLEET
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
