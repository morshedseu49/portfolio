import { useEffect, useState } from 'react';

const format = () => new Date().toLocaleString('en-GB', {
  timeZone: 'Asia/Dhaka', weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit',
}).replaceAll(',', '');

export function useDhakaTime() {
  const [time, setTime] = useState(format);
  useEffect(() => {
    const timer = setInterval(() => setTime(format()), 5000);
    return () => clearInterval(timer);
  }, []);
  return time;
}
