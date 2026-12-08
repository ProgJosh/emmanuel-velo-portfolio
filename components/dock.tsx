'use client';

import { useEffect, useState } from 'react';
import { useManilaTime } from '@/components/live-clock';
import { identity } from '@/lib/portfolio-data';

// A fixed shortcut to the contact section that steps aside once that section is on screen.
export function Dock() {
  const time = useManilaTime();
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const contact = document.getElementById('contact');
      setHidden(Boolean(contact && contact.getBoundingClientRect().top < window.innerHeight - 120));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <aside className="dock" data-hidden={hidden} aria-label="Availability">
      <span className="dock-title"><span className="brand-mark" aria-hidden="true">EV</span>{identity.availability}</span>
      <span className="dock-clock">Lubao, PH · {time ? time.slice(0, 5) : 'GMT+8'}</span>
      <a className="dock-button" href="#contact">Contact me</a>
    </aside>
  );
}
