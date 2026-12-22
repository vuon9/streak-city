// Public commits per day and per project for one GitHub user, straight from GitHub's commit search. Needs no login or token.
// Without a login GitHub allows 10 searches a minute and gives at most 1,000 commits per search, so a busy stretch is read in halves.
import { today } from './data.js';
const API = 'https://api.github.com/search/commits', DAY = 86400000;
export const isLogin = (s) => /^[a-z\d](?:[a-z\d-]{0,38})$/i.test(s);
const wait = (ms) => new Promise((r) => setTimeout(r, ms)), iso = (t) => new Date(t).toISOString().slice(0, 10);

// tell({ read, total }) reports progress, tell({ wait }) the seconds until GitHub lets us go on. stop() returns true when nobody needs the answer any more.
export async function commitsPerDay(login, year, tell = () => {}, stop = () => false) {
  const counts = {}, seen = new Set(), repos = {}; let total = 0;
  const search = async (from, to, page) => {
    for (let tries = 0; ; tries++) {
      if (stop()) throw new Error('stopped');
      const q = `author:${login} author-date:${iso(from)}..${iso(to)} is:public`, r = await fetch(`${API}?q=${encodeURIComponent(q)}&sort=author-date&order=asc&per_page=100&page=${page}`).catch(() => { throw new Error('Could not reach GitHub. Check your internet connection.'); });
      if (r.ok) return r.json();
      if (r.status === 422) throw new Error(`GitHub has no public user called ${login}.`);
      if ((r.status !== 403 && r.status !== 429) || tries > 4) throw new Error(`GitHub answered with an error (${r.status}). Try again in a few minutes.`);
      const back = Number(r.headers.get('x-ratelimit-reset')) * 1000 || Date.now() + 60000;
      for (let s = Math.min(90, Math.max(1, Math.ceil((back - Date.now()) / 1000) + 1)); s > 0; s--) { if (stop()) throw new Error('stopped'); tell({ wait: s, read: seen.size, total }); await wait(1000); }
    }
  };
  const read = async (from, to) => {
    for (let page = 1; page <= 10; page++) {
      const d = await search(from, to, page); total ||= d.total_count;
      if (page === 1 && d.total_count > 1000) { if (from === to) { counts[iso(from)] = d.total_count; return; } const mid = from + Math.floor((to - from) / DAY / 2) * DAY; await read(from, mid); await read(mid + DAY, to); return; }
      for (const c of d.items) if (!seen.has(c.sha)) { seen.add(c.sha); const day = c.commit.author.date.slice(0, 10); if (!day.startsWith(year)) continue; counts[day] = (counts[day] || 0) + 1; const r = c.repository; if (r && !r.private) ((repos[r.full_name] ??= { name: r.full_name, url: r.html_url, own: r.owner.login.toLowerCase() === login.toLowerCase(), days: {} }).days[day] ??= []).push(c.html_url); }
      tell({ read: seen.size, total }); if (d.items.length < 100) return;
    }
  };
  await read(Date.UTC(year, 0, 1), Date.UTC(year, 11, 31));
  // the biggest projects: how many commits, the day with most of them, and one commit of that day
  const list = Object.values(repos).map(({ days, ...r }) => { const all = Object.entries(days).sort((a, b) => b[1].length - a[1].length); return { ...r, n: all.reduce((a, [, c]) => a + c.length, 0), day: all[0][0], commit: all[0][1][0] }; }).sort((a, b) => b.n - a.n);
  return { counts, repos: [...list.filter((r) => r.own).slice(0, 12), ...list.filter((r) => !r.own).slice(0, 12)] };
}

// The same, but asks GitHub only once a day for each user and year. The answer stays in this browser.
export async function cachedCommits(login, year, tell, stop) {
  const key = `streak:${login.toLowerCase()}:${year}`; let old = null; try { old = JSON.parse(localStorage.getItem(key)); } catch {}
  if (old?.day === today() && old.repos) return old;
  const fresh = { day: today(), ...await commitsPerDay(login, year, tell, stop) };
  try { localStorage.setItem(key, JSON.stringify(fresh)); } catch {} return fresh;
}
