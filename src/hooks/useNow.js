import { useEffect, useState } from 'react';

export function useNow(every = 2000) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), every);
    return () => clearInterval(timer);
  }, [every]);
  return now;
}

export const clockTime = (date, { timeZone, clock24, seconds } = {}) => date.toLocaleTimeString(clock24 ? 'en-GB' : 'en-US', {
  hour: clock24 ? '2-digit' : 'numeric', minute: '2-digit', second: seconds ? '2-digit' : undefined, timeZone,
});
