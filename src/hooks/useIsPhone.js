import { useEffect, useState } from 'react';

const query = '(max-width: 760px), (max-height: 480px)';

export function useIsPhone() {
  const [phone, setPhone] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const media = window.matchMedia(query);
    const update = (e) => setPhone(e.matches);
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);
  return phone;
}
