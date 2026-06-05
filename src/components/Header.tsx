import { useEffect, useRef, useState } from 'react';

interface HeaderProps {
  menuOpen: boolean;
  onBlogOpen: () => void;
  onFleetOpen: () => void;
  onJourneysOpen: () => void;
  onMembershipOpen: () => void;
  onAboutOpen: () => void;
}

export default function Header({
  menuOpen,
  onBlogOpen,
  onFleetOpen,
  onJourneysOpen,
  onMembershipOpen,
  onAboutOpen
}: HeaderProps) {
  const pillRef = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'JOURNEYS', handler: onJourneysOpen },
    { label: 'FLEET', handler: onFleetOpen },
    { label: 'MEMBERSHIP', handler: onMembershipOpen },
    { label: 'ABOUT US', handler: onAboutOpen },
    { label: 'BLOG', handler: onBlogOpen }
  ];

  return (
    <div
      ref={pillRef}
      className={`navbar-pill ${scrolled ? 'scrolled' : ''}`}
    >
      <div style={{
        borderRight: '1px solid rgba(12,12,14,0.08)',
        padding: '0 20px 0 14px',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        gap: '10px'
      }}>
        <svg width="18" height="18" viewBox="0 0 20 20">
          <circle cx="10" cy="5" r="2.4" stroke="#1c3557" strokeWidth="1.5" fill="none" />
          <line x1="10" y1="7.4" x2="10" y2="16" stroke="#1c3557" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M5 11 Q10 14 15 11" stroke="#1c3557" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <line x1="7" y1="16" x2="13" y2="16" stroke="#1c3557" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <span style={{ fontSize: '16px', letterSpacing: '0.28em', color: '#0c0c0e' }}>
          AQUIORA
        </span>
      </div>

      {navLinks.map((link, idx) => (
        <a
          key={idx}
          href="#"
          onClick={(e) => {
            e.preventDefault();
            link.handler();
          }}
          style={{
            padding: '0 16px',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            fontSize: '10px',
            letterSpacing: '0.18em',
            color: 'rgba(12,12,14,0.55)',
            textDecoration: 'none',
            transition: 'color 0.3s'
          }}
          onMouseEnter={(e) => e.currentTarget.style.color = '#0c0c0e'}
          onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(12,12,14,0.55)'}
        >
          {link.label}
        </a>
      ))}

      <button
        style={{
          marginLeft: 'auto',
          background: '#1c3557',
          borderRadius: '100px',
          padding: '9px 22px',
          fontSize: '10px',
          color: 'white',
          border: 'none',
          cursor: 'pointer',
          flexShrink: 0,
          transform: menuOpen ? 'translateX(calc(-1 * clamp(280px, 40vw, 440px)))' : 'none',
          transition: 'background 0.3s ease, transform 0.8s cubic-bezier(0.16,1,0.3,1)'
        }}
        onMouseEnter={(e) => e.currentTarget.style.background = '#253f63'}
        onMouseLeave={(e) => e.currentTarget.style.background = '#1c3557'}
      >
        JOIN THE CLUB
      </button>
    </div>
  );
}
