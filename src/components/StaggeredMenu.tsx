import { useEffect, useRef, useCallback } from 'react';
import gsap from 'gsap';
import './StaggeredMenu.css';

interface StaggeredMenuProps {
 isOpen: boolean;
 onToggle: () => void;
 onFleetOpen: () => void;
 onBlogOpen?: () => void;
 onMembershipOpen?: () => void;
 onJourneysOpen?: () => void;
 onAcademyOpen?: () => void;
}

const socialItems = [
 { label: 'Instagram', href: '#' },
 { label: 'Facebook',  href: '#' },
 { label: 'Twitter',   href: '#' },
];

export default function StaggeredMenu({ 
  isOpen, 
  onToggle, 
  onFleetOpen,
  onBlogOpen,
  onMembershipOpen,
  onJourneysOpen,
  onAcademyOpen
}: StaggeredMenuProps) {
 const panelRef      = useRef<HTMLDivElement>(null);
 const prelayer1Ref  = useRef<HTMLDivElement>(null);
 const prelayer2Ref  = useRef<HTMLDivElement>(null);
 const navItemsRef   = useRef<(HTMLLIElement | null)[]>([]);
 const socialsRef    = useRef<HTMLDivElement>(null);
 const menuLabelRef  = useRef<HTMLSpanElement>(null);
 const closeLabelRef = useRef<HTMLSpanElement>(null);
 const tlRef         = useRef<gsap.core.Timeline | null>(null);

 // Handle item clicks -> toggle menu and then call handler
 const handleItemClick = (e: React.MouseEvent, handler?: () => void) => {
   e.preventDefault();
   onToggle();
   if (handler) {
     setTimeout(handler, 600); // Wait for menu to close before opening next
   }
 };

 const menuItems = [
   { label: 'Home',             onClick: (e: React.MouseEvent) => handleItemClick(e) },
   { label: 'Our Fleet',        onClick: (e: React.MouseEvent) => handleItemClick(e, onFleetOpen) },
   { label: 'Membership',       onClick: (e: React.MouseEvent) => handleItemClick(e, onMembershipOpen) },
   { label: 'Journeys',         onClick: (e: React.MouseEvent) => handleItemClick(e, onJourneysOpen) },
   { label: 'Academy',          onClick: (e: React.MouseEvent) => handleItemClick(e, onAcademyOpen) },
   { label: 'Blog',             onClick: (e: React.MouseEvent) => handleItemClick(e, onBlogOpen) },
 ];

 const animateOpen = useCallback(() => {
   const tl = gsap.timeline();
   tlRef.current = tl;

   tl.to(menuLabelRef.current,  { y: '-100%', duration: 0.4, ease: 'power3.inOut' });
   tl.to(closeLabelRef.current, { y: '-100%', duration: 0.4, ease: 'power3.inOut' }, '<');

   tl.to(prelayer1Ref.current, { x: 0, duration: 0.6, ease: 'power4.out' }, 0);
   tl.to(prelayer2Ref.current, { x: 0, duration: 0.6, ease: 'power4.out' }, 0.08);

   tl.to(panelRef.current, { x: 0, duration: 0.8, ease: 'power4.out' }, 0.15);

   tl.to([prelayer1Ref.current, prelayer2Ref.current], { x: '-100%', duration: 0.5, ease: 'power3.in' }, 0.5);

   const items = navItemsRef.current.filter(Boolean);
   tl.fromTo(items,
     { yPercent: 140, rotate: 10 },
     { yPercent: 0, rotate: 0, duration: 1, stagger: 0.06, ease: 'power4.out' },
     0.3
   );

   tl.fromTo(socialsRef.current,
     { opacity: 0, y: 20 },
     { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
     0.7
   );
 }, []);

 const animateClose = useCallback(() => {
   const tl = gsap.timeline();
   tlRef.current = tl;

   tl.to(menuLabelRef.current,  { y: '0%', duration: 0.4, ease: 'power3.inOut' });
   tl.to(closeLabelRef.current, { y: '0%', duration: 0.4, ease: 'power3.inOut' }, '<');

   tl.to(socialsRef.current, { opacity: 0, y: 20, duration: 0.3, ease: 'power3.in' }, 0);
   const items = navItemsRef.current.filter(Boolean);
   tl.to(items, { yPercent: 140, rotate: -5, duration: 0.5, stagger: 0.03, ease: 'power3.in' }, 0);

   tl.to(panelRef.current, { x: '100%', duration: 0.7, ease: 'power3.inOut' }, 0.2);

   tl.set([prelayer1Ref.current, prelayer2Ref.current], { x: '100%' });
 }, []);

 useEffect(() => {
   tlRef.current?.kill();
   if (isOpen) animateOpen();
   else        animateClose();
 }, [isOpen, animateOpen, animateClose]);

 return (
   <div className="staggered-menu">
     <button className={`menu-toggle ${isOpen ? 'is-open' : ''}`} onClick={onToggle}>
       <span className="menu-toggle-label">
         <span ref={menuLabelRef}>MENU</span>
         <span ref={closeLabelRef} style={{ top: '100%' }}>CLOSE</span>
       </span>
       <span className="menu-toggle-icon">+</span>
     </button>

     {isOpen && <div className="menu-overlay" onClick={onToggle} />}

     <div ref={prelayer1Ref} className="menu-prelayer menu-prelayer-1" />
     <div ref={prelayer2Ref} className="menu-prelayer menu-prelayer-2" />

     <div ref={panelRef} className="menu-panel">
       <ul className="menu-nav">
         {menuItems.map((item, i) => (
           <li key={item.label} ref={(el) => { navItemsRef.current[i] = el; }}>
             <a href="#" onClick={item.onClick}>{item.label}</a>
           </li>
         ))}
       </ul>

       <div ref={socialsRef} className="menu-socials" style={{ opacity: 0 }}>
         <div className="menu-socials-title">FOLLOW</div>
         <div className="menu-socials-links">
           {socialItems.map((s) => (
             <a key={s.label} href={s.href} target="_blank" rel="noreferrer">{s.label}</a>
           ))}
         </div>
       </div>
     </div>
   </div>
 );
}
