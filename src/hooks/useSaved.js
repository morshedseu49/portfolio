import { useEffect, useState } from 'react';

// State kept in this browser. If storage is blocked it lasts for the visit only.
export function useSaved(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved === null ? initial : JSON.parse(saved);
    } catch { return initial; }
  });
  useEffect(() => {
    try {
      if (value !== initial) localStorage.setItem(key, JSON.stringify(value));
    } catch { /* storage blocked */ }
  }, [key, value, initial]);
  return [value, setValue];
}
