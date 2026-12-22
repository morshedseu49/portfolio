import { useCallback, useEffect, useState } from 'react';
import { external, github } from '../data/links';

const get = async (path, signal) => {
  const response = await fetch(`https://api.github.com/users/${github.value}${path}`, { signal });
  if (!response.ok) throw new Error(`GitHub answered ${response.status}`);
  return response.json();
};
const ago = (value) => {
  const days = Math.floor((Date.now() - new Date(value)) / 864e5);
  if (days < 1) return 'today';
  const [unit, size] = days < 30 ? ['day', 1] : days < 365 ? ['month', 30] : ['year', 365];
  return new Intl.RelativeTimeFormat('en').format(-Math.floor(days / size), unit);
};

export default function Activity() {
  const [data, setData] = useState(null);
  const [failed, setFailed] = useState(false);

  const load = useCallback(async (signal) => {
    setFailed(false);
    try {
      const [user, repos] = await Promise.all([get('', signal), get('/repos?sort=pushed&per_page=6', signal)]);
      setData({ user, repos });
    } catch {
      if (!signal?.aborted) setFailed(true);
    }
  }, []);
  useEffect(() => {
    const control = new AbortController();
    load(control.signal);
    return () => control.abort();
  }, [load]);

  if (failed) {
    return (
      <div className="page centre">
        <h2 className="page-title">GitHub isn't answering</h2>
        <p className="muted">It may be busy. Try again in a minute, or open my profile there.</p>
        <div className="button-row">
          <button type="button" className="button" onClick={() => load()}>Try again</button>
          <a className="button button-soft" href={github.href} {...external}>Open GitHub</a>
        </div>
      </div>
    );
  }
  if (!data) return <p className="empty" role="status">Loading from GitHub…</p>;

  return (
    <div className="page quick">
      <div>
        <h2 className="page-title">Public work on GitHub</h2>
        <p className="muted">Live from github.com/{github.value}.</p>
      </div>
      <dl className="facts">
        <div><dd>{data.user.public_repos}</dd><dt>public repositories</dt></div>
        <div><dd>{data.user.followers}</dd><dt>followers</dt></div>
        <div><dd>{new Date(data.user.created_at).getFullYear()}</dd><dt>joined GitHub</dt></div>
      </dl>
      <h3>Latest updates</h3>
      <ul className="rows">
        {data.repos.map((repo) => (
          <li key={repo.id}><a href={repo.html_url} {...external}><strong>{repo.name}</strong><span>{[repo.language, `updated ${ago(repo.pushed_at)}`].filter(Boolean).join(', ')}</span></a></li>
        ))}
      </ul>
      <a className="button button-soft" href={github.href} {...external}>Open GitHub</a>
    </div>
  );
}
