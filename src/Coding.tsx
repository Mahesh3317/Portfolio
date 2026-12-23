import { useEffect, useState } from 'react';
import { me } from './data';

type Day = { date: string; count: number; level: number };

// Live public GitHub data. The block is simply left out if the APIs cannot be reached.
export default function Coding() {
  const [days, setDays] = useState<Day[]>([]);
  const [repos, setRepos] = useState<number>();
  useEffect(() => {
    fetch(`https://github-contributions-api.jogruber.de/v4/${me.github}?y=last`).then(r => r.ok ? r.json() : null)
      .then(j => j && setDays(j.contributions)).catch(() => {});
    fetch(`https://api.github.com/users/${me.github}`).then(r => r.ok ? r.json() : null)
      .then(j => j && setRepos(j.public_repos)).catch(() => {});
  }, []);
  const stats = [
    days.length ? [days.reduce((a, d) => a + d.count, 0), 'Contributions (last year)'] : null,
    days.length ? [days.filter(d => d.count).length, 'Active days'] : null,
    repos !== undefined ? [repos, 'Public repositories'] : null,
  ].filter(Boolean) as [number, string][];
  return (
    <div className="card panel reveal">
      <div className="row between">
        <div><h3>GitHub</h3><small>@{me.github}</small></div>
        <a className="btn ghost" href={`https://github.com/${me.github}`} target="_blank" rel="noreferrer">View Profile ↗</a>
      </div>
      <div className="stats">{stats.map(([n, l]) => <div className="card" key={l}><b>{n}</b><small>{l}</small></div>)}</div>
      {days.length > 0 && <div className="heat">{days.map(d => <i key={d.date} data-l={d.level} title={`${d.date}: ${d.count}`} />)}</div>}
    </div>
  );
}
