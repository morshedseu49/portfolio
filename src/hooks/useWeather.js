import { useEffect, useState } from 'react';
import { place } from '../data/place';

const url = `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,weather_code,is_day&daily=temperature_2m_max,temperature_2m_min&forecast_days=1&timezone=${encodeURIComponent(place.timeZone)}`;

// WMO weather codes: each entry covers every code up to and including its number.
const skies = [[0, 'Clear'], [1, 'Mostly clear'], [2, 'Partly cloudy'], [3, 'Cloudy'], [48, 'Foggy'], [57, 'Drizzle'], [67, 'Rain'], [77, 'Snow'], [82, 'Showers'], [86, 'Snow showers'], [99, 'Thunderstorm']];

// Returns null until the forecast arrives, and stays null if it can't be loaded.
export function useWeather() {
  const [weather, setWeather] = useState(null);
  useEffect(() => {
    const stop = new AbortController();
    const load = async () => {
      try {
        const reply = await fetch(url, { signal: stop.signal });
        if (!reply.ok) return;
        const { current, daily } = await reply.json();
        setWeather({
          now: Math.round(current.temperature_2m),
          high: Math.round(daily.temperature_2m_max[0]),
          low: Math.round(daily.temperature_2m_min[0]),
          sky: skies.find(([last]) => current.weather_code <= last)?.[1] ?? 'Clear',
          grey: current.weather_code > 2,
          day: current.is_day === 1,
        });
      } catch { /* The card shows the local time instead. */ }
    };
    load();
    const timer = setInterval(load, 30 * 60 * 1000);
    return () => { stop.abort(); clearInterval(timer); };
  }, []);
  return weather;
}
