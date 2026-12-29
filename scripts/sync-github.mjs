// Refreshes public metadata (last push date, main language) for the repositories
// that the portfolio links publicly. Only repos with `status: 'public'` in
// src/content/projects.ts are queried. Never fails the build: on any error the
// existing src/content/github.generated.json is kept as is.
import { readFile, writeFile } from 'node:fs/promises';

const OWNER = 'NawelDorrije';
const projectsFile = new URL('../src/content/projects.ts', import.meta.url);
const outFile = new URL('../src/content/github.generated.json', import.meta.url);

const source = await readFile(projectsFile, 'utf8');
const slugs = [...source.matchAll(/status:\s*'public'[^}]*?slug:\s*'([\w.-]+)'/g)].map((m) => m[1]);

const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'portfolio-sync' };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

const previous = JSON.parse(await readFile(outFile, 'utf8').catch(() => '{}'));
const next = {};

for (const slug of slugs) {
  try {
    const res = await fetch(`https://api.github.com/repos/${OWNER}/${slug}`, { headers });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const repo = await res.json();
    if (repo.private) throw new Error('repository is private');
    next[slug] = { pushedAt: repo.pushed_at, language: repo.language };
    console.log(`✔ ${slug}: ${repo.pushed_at}`);
  } catch (err) {
    console.warn(`⚠ ${slug}: ${err.message} — keeping previous data`);
    if (previous[slug]) next[slug] = previous[slug];
  }
}

await writeFile(outFile, JSON.stringify(next, null, 2) + '\n');
