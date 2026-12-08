'use client';

import { useEffect, useState } from 'react';

const manilaTime = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Manila', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' });

// Null until mounted, so the server markup and the first client render agree.
export function useManilaTime() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => setTime(manilaTime.format(new Date()));
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return time;
}

const units = ['hours', 'minutes', 'seconds'] as const;

export function FlipClock() {
  const time = useManilaTime();
  const parts = (time ?? '00:00:00').split(':');

  return (
    <div className="flip-clock" role="timer" aria-live="off" aria-label={time ? `Current time in the Philippines: ${time.slice(0, 5)}` : 'Current time in the Philippines'} style={{ visibility: time ? 'visible' : 'hidden' }}>
      {units.map((unit, index) => (
        <div className="flip-unit" key={unit} aria-hidden="true">
          <div className="flip-digits">
            <span className="flip-digit"><span className="flip-face" key={parts[index][0]}>{parts[index][0]}</span></span>
            <span className="flip-digit"><span className="flip-face" key={parts[index][1]}>{parts[index][1]}</span></span>
          </div>
          <span>{unit}</span>
        </div>
      ))}
    </div>
  );
}
