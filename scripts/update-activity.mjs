import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';

const readme = readFileSync('README.md', 'utf8');
const markers = /<!-- upstream-activity:start -->[\s\S]*?<!-- upstream-activity:end -->/;
const current = readme.match(markers)?.[0];
if (!current) throw new Error('Missing README activity markers');
// Remove the hidden marker to resume publishing the section.
if (current.includes('<!-- upstream-activity:hidden -->')) {
  console.log('Upstream activity is hidden. Skipping refresh.');
  process.exit(0);
}

const account = 'tryambak2019';
const now = new Date();
const months = Array.from({ length: 12 }, (_, i) =>
  new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 11 + i, 1))
);
const isoDate = (date) => date.toISOString().slice(0, 10);
const start = isoDate(months[0]);
const today = isoDate(now);
const query = `author:${account} is:pr is:merged is:public -user:${account} merged:${start}..${today}`;
const pages = JSON.parse(execFileSync('gh', [
  'api', 'search/issues', '--method', 'GET', '--paginate', '--slurp',
  '-f', `q=${query}`, '-F', 'per_page=100',
], { encoding: 'utf8' }));
const items = pages.flatMap((page) => page.items);
if (!pages.length || pages.some((page) => page.incomplete_results ||
    page.total_count !== items.length) || new Set(items.map((item) => item.id)).size !== items.length) {
  throw new Error('GitHub returned incomplete or inconsistent search results');
}

const monthCounts = new Map(months.map((date) => [isoDate(date).slice(0, 7), 0]));
const repositories = new Map();
for (const item of items) {
  const match = /^https:\/\/api\.github\.com\/repos\/([^/]+\/[^/]+)$/.exec(item.repository_url);
  const merged = item.pull_request?.merged_at;
  const month = merged?.slice(0, 7);
  if (!match || !monthCounts.has(month) || merged.slice(0, 10) > today ||
      item.user?.login.toLowerCase() !== account) {
    throw new Error('GitHub returned a PR outside the requested dataset');
  }
  const repository = match[1];
  if (repository.split('/')[0].toLowerCase() === account) continue;
  monthCounts.set(month, monthCounts.get(month) + 1);
  repositories.set(repository, (repositories.get(repository) ?? 0) + 1);
}

const total = [...monthCounts.values()].reduce((sum, count) => sum + count, 0);
const ranked = [...repositories].sort(([a, x], [b, y]) => y - x || a.localeCompare(b, 'en'));
const slices = ranked.length > 6
  ? [...ranked.slice(0, 5), ['Other repositories', ranked.slice(5).reduce((sum, [, n]) => sum + n, 0)]]
  : ranked;
const escapeXml = (value) => String(value).replace(/[&<>]/g, (char) =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[char]
);
const label = (x, y, value, attributes = '') =>
  `<text x="${x}" y="${y}" ${attributes}>${escapeXml(value)}</text>`;
const formatMonth = (date) => date.toLocaleDateString('en', { month: 'short', timeZone: 'UTC' });

function svg(title, description, height, content) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 540 ${height}" role="img" aria-labelledby="title desc">
<title id="title">${escapeXml(title)}</title>
<desc id="desc">${escapeXml(description)}</desc>
<rect width="540" height="${height}" fill="#ffffff" rx="12"/>
<g fill="#24292f" font-family="system-ui, sans-serif" font-size="17">
${label(24, 32, title, 'font-size="22" font-weight="600"')}
${content}
</g>
</svg>
`;
}

function trendChart() {
  const counts = [...monthCounts.values()];
  const top = 4 * Math.ceil(Math.max(1, ...counts) / 4);
  const x = (index) => 50 + index * 41;
  const y = (count) => 200 - count * 148 / top;
  const grid = Array.from({ length: 5 }, (_, index) => {
    const count = top * index / 4;
    return `<path d="M50 ${y(count)}H502" stroke="#d8dee4"/>` +
      label(41, y(count) + 5, count, 'text-anchor="end" font-size="15"');
  });
  const points = counts.map((count, index) => `${x(index)},${y(count)}`).join(' ');
  const dots = counts.map((count, index) =>
    `<circle cx="${x(index)}" cy="${y(count)}" r="4" fill="#0969da"/>`
  );
  const ticks = [0, 2, 4, 6, 8, 10, 11].map((i) =>
    label(x(i), 225, formatMonth(months[i]) + (i === 11 ? '*' : ''), 'text-anchor="middle" font-size="15"')
  );
  const description = [...monthCounts].map(([month, count]) => `${month}: ${count}`).join(', ');
  return svg('Merged PRs by month', description, 260, [
    ...grid, `<polyline points="${points}" fill="none" stroke="#0969da" stroke-width="3"/>`,
    ...dots, ...ticks, label(50, 248, '* Current UTC month to date', 'font-size="15"'),
  ].join('\n'));
}

function repositoryChart() {
  const colors = ['#0969da', '#1a7f37', '#8250df', '#bc4c00', '#0550ae', '#57606a'];
  let offset = 0;
  const arcs = slices.map(([, count], index) => {
    const share = 100 * count / total;
    const arc = `<circle cx="106" cy="133" r="62" pathLength="100" stroke="${colors[index]}"
      stroke-dasharray="${share} ${100 - share}" stroke-dashoffset="${-offset}"
      transform="rotate(-90 106 133)"/>`;
    offset += share;
    return arc;
  });
  const key = slices.map(([name, count], index) => {
    const y = 71 + 27 * index;
    const shortName = name.length > 32 ? name.slice(0, 31) + '…' : name;
    return `<rect x="206" y="${y - 13}" width="14" height="14" rx="3" fill="${colors[index]}"/>` +
      label(230, y, shortName) + label(514, y, count, 'text-anchor="end" font-weight="600"');
  });
  return svg('Merged PRs by repository',
    ranked.map(([name, count]) => `${name}: ${count}`).join(', ') || 'No merged PRs in this period',
    234, [
      '<g fill="none" stroke-width="24"><circle cx="106" cy="133" r="62" stroke="#eaeef2"/>',
      ...arcs, '</g>',
      label(106, 138, total, 'text-anchor="middle" font-size="36" font-weight="600"'),
      label(106, 158, 'merged PRs', 'text-anchor="middle" font-size="14"'),
      ...(key.length ? key : [label(206, 138, 'No merged PRs in this period')]),
    ].join('\n'));
}

const assets = {
  'activity/monthly.svg': trendChart(),
  'activity/repositories.svg': repositoryChart(),
};
const plural = (count, singular, form = singular + 's') => count === 1 ? singular : form;
const totals = `**${total} merged ${plural(total, 'PR')}** across **${repositories.size} upstream ${plural(repositories.size, 'repository', 'repositories')}**`;
const ownRepoCounts = pages[0].total_count !== total;
if (ownRepoCounts) throw new Error('The upstream search returned a repository owned by the profile');
const unchanged = current.includes(totals) && current.includes(start) &&
  Object.entries(assets).every(([path, content]) =>
    existsSync(path) && readFileSync(path, 'utf8') === content
  );
if (unchanged) {
  console.log('Upstream activity is unchanged.');
} else {
  const search = 'https://github.com/search?type=pullrequests&q=' + encodeURIComponent(query);
  const section = `<!-- upstream-activity:start -->
## Upstream activity

${totals} · ${start} to ${today} (UTC) · [Source PRs](${search})

<img src="activity/monthly.svg" width="540" alt="Line chart of public upstream PRs merged by month.">

<img src="activity/repositories.svg" width="540" alt="Donut chart of public upstream PRs merged by repository.">

<sub>Last updated ${today} (UTC). Counts public PRs authored by @${account} and merged into repositories outside the personal account.</sub>
<!-- upstream-activity:end -->`;
  mkdirSync('activity', { recursive: true });
  for (const [path, content] of Object.entries(assets)) writeFileSync(path, content);
  writeFileSync('README.md', readme.replace(markers, () => section));
  console.log(`Updated ${total} merged PRs across ${repositories.size} repositories.`);
}
