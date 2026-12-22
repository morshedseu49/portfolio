import { useEffect, useState } from 'react';
import { email, external, github, linkedin, phone } from '../data/links';

export default function Contact({ target }) {
  const [subject, setSubject] = useState(target?.value.subject || '');
  const [message, setMessage] = useState(target?.value.body || '');
  useEffect(() => {
    if (!target) return;
    setSubject(target.value.subject);
    setMessage(target.value.body);
  }, [target]);

  const send = (e) => {
    e.preventDefault();
    window.location.href = `${email.href}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
  };

  return (
    <form className="mail" onSubmit={send}>
      <p className="mail-row"><span>To</span><a href={email.href}>{email.value}</a></p>
      <label className="mail-row"><span>Subject</span><input value={subject} onChange={(e) => setSubject(e.target.value)} required /></label>
      <textarea aria-label="Message" placeholder="Have a project in mind or a role to fill? I'd love to hear from you." value={message} onChange={(e) => setMessage(e.target.value)} required />
      <div className="mail-foot">
        <button type="submit" className="button">Open in email app</button>
        <p>
          <a href={phone.href}>{phone.value}</a>
          <a href={linkedin.href} {...external}>LinkedIn</a>
          <a href={github.href} {...external}>GitHub</a>
        </p>
      </div>
    </form>
  );
}
