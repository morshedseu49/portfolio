import { useEffect, useRef, useState } from 'react';
import { answerTo, threads } from '../data/questions';

const emoji = ['👋', '👍', '🙂', '🎉', '🚀', '🙏'];
const initials = (name) => name.replace('& ', '').split(' ').map((word) => word[0]).slice(0, 2).join('');

export default function Messages({ target, desk, open }) {
  const [current, setCurrent] = useState('me');
  const [reading, setReading] = useState(Boolean(target));
  const [chats, setChats] = useState({});
  const [typing, setTyping] = useState(null);
  const [text, setText] = useState('');
  const [picking, setPicking] = useState(false);
  const log = useRef(null);
  const timers = useRef(new Set());
  const thread = threads.find((item) => item.id === current);
  const chat = chats[current] || [];
  const { markRead } = desk;

  useEffect(() => { markRead(current); }, [current]); // eslint-disable-line
  useEffect(() => { log.current.scrollTop = log.current.scrollHeight; }, [chats, typing, current]);
  useEffect(() => { const pending = timers.current; return () => pending.forEach(clearTimeout); }, []);

  const add = (id, message) => setChats((old) => ({ ...old, [id]: [...(old[id] || []), message] }));
  const send = (ask, reply = answerTo(ask)) => {
    const id = current;
    add(id, { mine: true, text: ask });
    setTyping(id);
    const timer = setTimeout(() => {
      timers.current.delete(timer);
      setTyping((old) => (old === id ? null : old));
      add(id, { text: reply.answer, go: reply.go });
    }, 700);
    timers.current.add(timer);
  };

  return (
    <div className={`split${reading ? ' reading' : ''}`}>
      <div className="split-list">
        {threads.map((item) => (
          <button type="button" className="thread" key={item.id} aria-current={item.id === current || undefined} onClick={() => { setCurrent(item.id); setReading(true); }}>
            <span className="thread-face" style={{ background: item.color }}>{initials(item.name)}</span>
            <span><strong>{item.name}</strong><span>{(chats[item.id]?.at(-1) || { text: item.hello }).text}</span></span>
            {!desk.read.includes(item.id) && <span className="thread-new"><span className="sr-only">New</span></span>}
          </button>
        ))}
      </div>
      <div className="split-page chat">
        <button type="button" className="split-back" onClick={() => setReading(false)}>‹ All chats</button>
        <p className="chat-to"><strong>{thread.name}</strong><span>Automatic replies</span></p>
        <div className="chat-log" ref={log} role="log">
          <p className="bubble">{thread.hello}</p>
          {chat.map((message, i) => (
            <div className={`bubble${message.mine ? ' mine' : ''}`} key={i}>
              {message.text}
              {message.go && <button type="button" onClick={() => open(message.go[1], message.go[2])}>{message.go[0]}</button>}
            </div>
          ))}
          {typing === current && <p className="bubble typing"><span className="sr-only">Typing</span><i /><i /><i /></p>}
        </div>
        <div className="chat-asks" role="group" aria-label="Questions">
          {thread.questions.map((question) => <button type="button" key={question.ask} onClick={() => send(question.ask, question)}>{question.ask}</button>)}
        </div>
        <form className="chat-form" onSubmit={(e) => { e.preventDefault(); if (text.trim()) send(text.trim()); setText(''); setPicking(false); }}>
          {picking && <span className="chat-emoji">{emoji.map((face) => <button type="button" key={face} onClick={() => setText(text + face)}>{face}</button>)}</span>}
          <input aria-label="Message" placeholder="Type a question" value={text} onChange={(e) => setText(e.target.value)} autoComplete="off" />
          <button type="button" aria-label="Emoji" aria-expanded={picking} onClick={() => setPicking(!picking)}>🙂</button>
          <button type="submit" className="chat-send" aria-label="Send">↑</button>
        </form>
      </div>
    </div>
  );
}
