import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    { q: 'HOW DOES MEMBERSHIP WORK?', a: 'Membership is offered through three distinct annual tiers, each providing tailored access to our fleet, racing programs, and concierge services. All memberships are subject to approval by the club committee.' },
    { q: 'WHAT VESSELS ARE IN THE FLEET?', a: 'Our private fleet consists of three exceptional vessels: Ocean Eclipse (28m), Black Sovereign (32m performance), and Azure Horizon (25m explorer), each crewed by our permanent professional staff.' },
    { q: 'CAN I CHARTER FOR CORPORATE EVENTS?', a: 'Yes, full service corporate chartering is available for members. Our team can arrange specialized itineraries, discrete connectivity, and curated onboard experiences for your guests.' },
    { q: 'IS AQUIORA AVAILABLE INTERNATIONALLY?', a: 'The AQUIORA fleet operates primarily across the Mediterranean and Caribbean, with Azure Horizon available for extended Pacific passages. We reposition vessels according to the season and member requirements.' },
    { q: 'HOW DO I JOIN THE RACING PROGRAMME?', a: 'The Racing Programme is available from the Commodore tier upwards. Members can participate in our scheduled regatta calendar or request private racing tuition.' },
    { q: 'WHAT DOES THE CONCIERGE SERVICE COVER?', a: 'Our 24/7 concierge handles every logistical element of your maritime experience, from private aviation and ground transfers to onboard provisioning and exclusive onshore access.' }
  ];

  return (
    <section style={{ backgroundColor: 'white', padding: 'clamp(80px,10vw,140px) clamp(24px,6vw,96px)' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <div style={{ marginBottom: '60px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
            <div style={{ width: '40px', height: '1px', background: 'var(--accent)' }} />
            <span style={{ fontSize: '10px', letterSpacing: '0.3em', color: 'var(--accent)' }}>FAQ</span>
          </div>
          <h2 style={{ fontSize: 'clamp(40px,6vw,80px)', color: '#0c0c0e' }}>
            WHAT YOU NEED TO KNOW.
          </h2>
        </div>

        <div>
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={i} style={{ borderBottom: '1px solid rgba(12,12,14,0.08)' }}>
                <div
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    cursor: 'pointer',
                    padding: '24px 0'
                  }}
                >
                  <div style={{
                    fontSize: '12px',
                    letterSpacing: '0.12em',
                    color: isOpen ? '#0c0c0e' : 'rgba(12,12,14,0.6)',
                    transition: 'color 0.3s'
                  }}>
                    {faq.q}
                  </div>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.4 }}
                    style={{ color: 'var(--accent)', fontSize: '14px' }}
                  >
                    ↓
                  </motion.div>
                </div>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4 }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div style={{
                        fontSize: '10px',
                        lineHeight: 1.9,
                        letterSpacing: '0.15em',
                        color: 'rgba(12,12,14,0.52)',
                        padding: '0 0 24px 0'
                      }}>
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
