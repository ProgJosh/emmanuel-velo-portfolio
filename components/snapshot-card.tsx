'use client';

import type { PointerEvent, ReactNode } from 'react';

// Leans the card toward a mouse pointer. Touch and reduced-motion visitors get a still card.
export function SnapshotCard({ children }: { children: ReactNode }) {
  const lean = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const card = event.currentTarget;
    const box = card.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width;
    const y = (event.clientY - box.top) / box.height;
    card.style.setProperty('--ry', `${(x - 0.5) * 10}deg`);
    card.style.setProperty('--rx', `${(0.5 - y) * 10}deg`);
    card.style.setProperty('--mx', `${x * 100}%`);
    card.style.setProperty('--my', `${y * 100}%`);
  };

  const reset = (event: PointerEvent<HTMLDivElement>) => {
    for (const name of ['--rx', '--ry', '--mx', '--my']) event.currentTarget.style.removeProperty(name);
  };

  return <div className="tilt" onPointerMove={lean} onPointerLeave={reset}>{children}</div>;
}
