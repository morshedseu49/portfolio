import { useState } from 'react';
import { news } from '../data/stories';

const topics = ['All', ...new Set(news.map((item) => item.topic))];

export default function News({ open }) {
  const [topic, setTopic] = useState('All');
  const shown = news.filter((item) => topic === 'All' || item.topic === topic);
  return (
    <div className="page">
      <h2 className="page-title">News</h2>
      <p className="muted">Milestones from my career, newest first.</p>
      <div className="button-row filter-row" role="group" aria-label="Topic">
        {topics.map((name) => <button type="button" className="pill" key={name} aria-pressed={name === topic} onClick={() => setTopic(name)}>{name}</button>)}
      </div>
      <ul className="stories">
        {shown.map((item, i) => (
          <li key={item.title} className={i === 0 ? 'story-first' : undefined}>
            <button type="button" onClick={() => open(...item.go)}>
              <span className="story-emoji" aria-hidden="true">{item.emoji}</span>
              <span><small>{item.topic}, {item.date}</small><strong>{item.title}</strong><span>{item.text}</span></span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
