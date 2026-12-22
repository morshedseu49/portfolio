import { place } from '../data/place';
import { clockTime, useNow } from '../hooks/useNow';
import { useWeather } from '../hooks/useWeather';

export default function Weather({ clock24 }) {
  const weather = useWeather();
  const now = useNow();
  const hour = Number(now.toLocaleTimeString('en-GB', { hour: '2-digit', timeZone: place.timeZone }));
  const day = weather ? weather.day : hour >= 6 && hour < 18;
  return (
    <section className={`weather ${day ? 'weather-day' : 'weather-night'}${weather?.grey ? ' weather-grey' : ''}`} aria-label={`Weather in ${place.name}`}>
      <span className="weather-sun" aria-hidden="true" />
      <span className="weather-shine" aria-hidden="true" />
      <p className="weather-place">{place.name}<svg viewBox="0 0 24 24" width="11" height="11" fill="currentColor" aria-hidden="true"><path d="M22 2 2 10.500l9 2.500 2.500 9Z" /></svg></p>
      {weather ? (
        <>
          <p className="weather-now">{weather.now}°</p>
          <p className="weather-foot"><strong>{weather.sky}</strong>H:{weather.high}° L:{weather.low}°</p>
        </>
      ) : (
        <>
          <p className="weather-now weather-time">{clockTime(now, { timeZone: place.timeZone, clock24 })}</p>
          <p className="weather-foot"><strong>Local time</strong>Bangladesh</p>
        </>
      )}
    </section>
  );
}
