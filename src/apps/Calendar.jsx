import { useState } from 'react';
import { clockTime, useNow } from '../hooks/useNow';
import { useSaved } from '../hooks/useSaved';

// Bangladesh holidays that fall on the same date every year.
const holidays = {
  '01-01': 'New Year\'s Day',
  '02-21': 'Mother Language Day',
  '03-26': 'Independence Day',
  '04-14': 'Pohela Boishakh',
  '05-01': 'May Day',
  '12-16': 'Victory Day',
  '12-25': 'Christmas Day',
};
const none = {};
const keyOf = (date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
const longDay = (date, timeZone) => date.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone });

export default function Calendar({ open, system }) {
  const now = useNow(1000);
  const { clock24 } = system.prefs;
  const [month, setMonth] = useState(() => new Date(now.getFullYear(), now.getMonth(), 1));
  const [day, setDay] = useState(now);
  const [events, setEvents] = useSaved('events', none);
  const [title, setTitle] = useState('');
  const [time, setTime] = useState('');

  const first = (month.getDay() + 6) % 7;
  const weeks = Math.ceil((first + new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate()) / 7);
  const days = Array.from({ length: weeks * 7 }, (_, i) => new Date(month.getFullYear(), month.getMonth(), i - first + 1));
  const turn = (by) => setMonth(new Date(month.getFullYear(), month.getMonth() + by, 1));
  const key = keyOf(day);
  const list = events[key] || [];
  const holiday = holidays[key.slice(5)];

  const add = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    const next = [...list, { id: Date.now(), title: title.trim(), time }].sort((a, b) => a.time.localeCompare(b.time));
    setEvents({ ...events, [key]: next });
    setTitle('');
    setTime('');
  };
  const book = () => open('contact', {
    subject: 'Call with Golam Morshed',
    body: `Hi Golam,\n\nI would like to book a call on ${longDay(day)} at ... (my time zone: ${Intl.DateTimeFormat().resolvedOptions().timeZone}).\n\nTopic: `,
  });

  return (
    <div className="calendar-app">
      <div className="clocks">
        <p><span>Your time</span><strong>{clockTime(now, { clock24, seconds: true })}</strong>{longDay(now)}</p>
        <p><span>My time in Dhaka</span><strong>{clockTime(now, { clock24, seconds: true, timeZone: 'Asia/Dhaka' })}</strong>{longDay(now, 'Asia/Dhaka')}</p>
      </div>
      <div className="calendar-main">
        <section>
          <div className="calendar-head">
            <h2>{month.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}</h2>
            <button type="button" aria-label="Previous month" onClick={() => turn(-1)}>‹</button>
            <button type="button" onClick={() => { setMonth(new Date(now.getFullYear(), now.getMonth(), 1)); setDay(now); }}>Today</button>
            <button type="button" aria-label="Next month" onClick={() => turn(1)}>›</button>
          </div>
          <div className="calendar-grid">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((name) => <span key={name}>{name}</span>)}
            {days.map((date) => {
              const id = keyOf(date);
              const special = holidays[id.slice(5)];
              return (
                <button
                  type="button"
                  key={id}
                  className={date.getMonth() === month.getMonth() ? undefined : 'other'}
                  aria-label={`${longDay(date)}${special ? `, ${special}` : ''}${events[id]?.length ? `, ${events[id].length} events` : ''}`}
                  aria-current={id === keyOf(now) ? 'date' : undefined}
                  aria-pressed={id === key}
                  onClick={() => setDay(date)}
                >
                  <b>{date.getDate()}</b>
                  {special && <small className="holiday">{special}</small>}
                  {events[id]?.slice(0, 1).map((event) => <small key={event.id}>{event.title}</small>)}
                </button>
              );
            })}
          </div>
        </section>
        <aside>
          <h3>{longDay(day)}</h3>
          {holiday && <p>🇧🇩 {holiday}, a holiday in Bangladesh</p>}
          <ul>
            {list.map((event) => (
              <li key={event.id}>
                <span>{event.time && <b>{event.time}</b>} {event.title}</span>
                <button type="button" aria-label={`Delete ${event.title}`} onClick={() => setEvents({ ...events, [key]: list.filter((other) => other.id !== event.id) })}>×</button>
              </li>
            ))}
          </ul>
          {!holiday && list.length === 0 && <p className="muted">No events</p>}
          <form onSubmit={add}>
            <input aria-label="New event" placeholder="New event" value={title} onChange={(e) => setTitle(e.target.value)} />
            <input aria-label="Time" type="time" value={time} onChange={(e) => setTime(e.target.value)} />
            <button type="submit" className="button button-soft">Add</button>
          </form>
          <p className="muted">Your events are saved in this browser only.</p>
          <button type="button" className="button" onClick={book}>Book a call with me</button>
        </aside>
      </div>
    </div>
  );
}
