import { useEffect, useState } from 'react';

export function useNow() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 2000);
    return () => clearInterval(timer);
  }, []);
  return now;
}

export const clockTime = (date, timeZone) => date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', timeZone });
