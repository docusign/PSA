// Post-build step for AI agents: a Markdown twin of every page, llms.txt, and a token budget check.
// Usage: node scripts/agent-build.mjs   (reads dist/, writes dist/**/index.md, dist/llms.txt, dist/llms-full.txt)
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, dirname } from 'node:path';
import { parseHTML } from 'linkedom';
import TurndownService from 'turndown';
import { gfm } from 'turndown-plugin-gfm';

const DIST = new URL('../dist/', import.meta.url).pathname;
const PAGE_BUDGET = 1500;     // approx tokens per page (chars / 4)
const FULL_BUDGET = 60000;    // approx tokens for llms-full.txt
const BASE = process.env.BASE_PATH || '/';   // same value Astro uses for links
const SITE_NAME = 'Agreement AI Playbook';
const SITE_SUMMARY = 'Connect Docusign to Claude, ChatGPT, Microsoft Copilot Studio, Gemini or GitHub Copilot, then copy a prompt for your role or install a skill. Read-only by default; writes wait for human approval.';

const td = new TurndownService({ headingStyle: 'atx', codeBlockStyle: 'fenced', bulletListMarker: '-' });
td.use(gfm);
td.remove(['button', 'style', 'script', 'select', 'input']);

const walk = (d) => readdirSync(d).flatMap((f) => {
  const p = join(d, f);
  return statSync(p).isDirectory() ? walk(p) : [p];
});

const tokens = (s) => Math.ceil(s.length / 4);
const pages = [];
const overBudget = [];

for (const file of walk(DIST).filter((f) => f.endsWith('index.html'))) {
  const html = readFileSync(file, 'utf8');
  const { document } = parseHTML(html);
  const title = document.title.replace(/\s*·\s*Agreement AI Playbook$/, '').replace(/\s+/g, ' ').trim();
  const description = document.querySelector('meta[name="description"]')?.getAttribute('content') || '';
  const rel = relative(DIST, dirname(file)).replace(/\\/g, '/');
  const url = rel ? `/${rel}/` : '/';
  const main = document.querySelector('main');
  // Drop interactive-only widgets (builder, filters) and the breadcrumb noise before converting
  main.querySelectorAll('[data-agent-skip]').forEach((n) => n.remove());
  main.querySelectorAll('.filter-bar').forEach((n) => n.remove());
  main.querySelectorAll('nav[aria-label="Breadcrumb"]').forEach((n) => n.remove());
  // Separate chip links so they read as a list, not one run-on string
  main.querySelectorAll('.links, .btns').forEach((box) => {
    const kids = [...box.children];
    kids.slice(1).forEach((k) => k.before(document.createTextNode(' · ')));
  });
  // Each card keeps its link: heading becomes the link text, description follows
  main.querySelectorAll('a.card').forEach((a) => {
    const h = a.querySelector('h3');
    const label = h ? h.textContent.trim() : a.textContent.trim();
    const desc = a.querySelector('p')?.textContent.trim() || '';
    const wrap = document.createElement('div');
    wrap.innerHTML = `<p><a href="${a.getAttribute('href')}">${label}</a>${desc ? ' — ' + desc : ''}</p>`;
    a.replaceWith(wrap);
  });
  const body = td.turndown(main.innerHTML).replace(/\n{3,}/g, '\n\n').trim();
  const md = `${body}\n\nSource: ${BASE.slice(0, -1)}${url}\n`;
  const out = join(dirname(file), 'index.md');
  writeFileSync(out, md);
  const t = tokens(md);
  pages.push({ url, title, description, md, t, out });
  if (t > PAGE_BUDGET) overBudget.push(`${url} (~${t} tokens)`);
}

// Section grouping for llms.txt
const section = (url) => {
  if (url === '/') return 'Start';
  if (url.startsWith('/connect')) return 'Connect';
  if (url.startsWith('/prompts')) return 'Prompts by role';
  if (url.startsWith('/skills')) return 'Skills';
  if (url.startsWith('/build')) return 'Build agents';
  if (url.startsWith('/use-cases')) return 'Use cases';
  if (url.startsWith('/reference') || url.startsWith('/faq')) return 'Reference';
  return 'Other';
};
const order = ['Start', 'Connect', 'Prompts by role', 'Skills', 'Build agents', 'Use cases', 'Reference', 'Other'];
const bySection = {};
const isIndex = (p) => /^\/(connect|prompts|skills|build|use-cases|faq)?\/?$/.test(p.url);
for (const p of [...pages].sort((a, b) => (isIndex(b) - isIndex(a)) || a.title.localeCompare(b.title))) (bySection[section(p.url)] ||= []).push(p);

const llms = [
  `# ${SITE_NAME}`,
  '',
  `> ${SITE_SUMMARY}`,
  '',
  'Each page has a Markdown version at the same path ending in index.md. Prompts are in code blocks. Replace the [brackets] before use.',
  '',
  ...order.filter((s) => bySection[s]).flatMap((s) => [
    `## ${s}`,
    ...bySection[s].map((p) => `- [${p.title}](${BASE.slice(0, -1)}${p.url}index.md): ${p.description}`),
    '',
  ]),
].join('\n');
writeFileSync(join(DIST, 'llms.txt'), llms + '\n');

const full = pages.sort((a, b) => a.url.localeCompare(b.url)).map((p) => p.md).join('\n---\n\n');
writeFileSync(join(DIST, 'llms-full.txt'), full);

const totalTokens = tokens(full);
const sizes = pages.map((p) => ({ url: p.url, t: p.t })).sort((a, b) => b.t - a.t).slice(0, 5);
console.log(`agent-build: ${pages.length} Markdown pages, llms.txt, llms-full.txt (~${totalTokens} tokens)`);
console.log('largest pages (approx tokens):', sizes.map((s) => `${s.url} ${s.t}`).join(' | '));
if (totalTokens > FULL_BUDGET) console.warn(`WARN llms-full.txt ~${totalTokens} tokens exceeds ${FULL_BUDGET}`);
if (overBudget.length) {
  console.error(`FAIL pages over ${PAGE_BUDGET} tokens:\n  ` + overBudget.join('\n  '));
  process.exitCode = 1;
}
