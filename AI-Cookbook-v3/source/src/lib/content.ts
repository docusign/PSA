import data from '../data/content.json';
import resources from '../data/resources.json';
import { BASE_URL } from './base';

export const D = data as any;
export const RESOURCES = resources as any[];

export const slugify = (s: string) =>
  s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

/* Routes */
export const roleSlug = (name: string) => slugify(name);
export const roleHref = (name: string) => `${BASE_URL}prompts/${roleSlug(name)}/`;
export const skillHref = (n: string) => `${BASE_URL}skills/${n}/`;
export const hashHref = (h: string) => {
  if (h.startsWith('#/skill/')) return skillHref(h.slice(8));
  if (h === '#skills') return `${BASE_URL}skills/`;
  if (h === '#build') return `${BASE_URL}build/`;
  return `${BASE_URL}${h}`;
};

export const skillByName = (n: string) => D.SKILLS.find((x: any) => x.n === n);
export const skillKind = (n: string) => (skillByName(n)?.type === 'Automation' ? 'ch-auto' : 'ch-skill');
export const typeTag = (type: string) => (type === 'Automation' ? 'tag v' : 'tag tsk');

/* Prompts for one role: starter (by team) and additional (by category) */
export function rolePrompts(name: string) {
  const teams = Object.keys(D.PMAP).filter((t) => D.PMAP[t] === name);
  const starter = teams.flatMap((t) =>
    D.P[t].map((p: any) => ({ id: `${roleSlug(name)}-${slugify(p[0])}`, label: p[0], tip: p[1], text: p[2], tools: p[3], src: 'Starter' })),
  );
  const cats = (D.ROLES.find((r: any) => r[0] === name) || [])[1] || {};
  const additional = Object.keys(D.CATS)
    .filter((k) => cats[k])
    .flatMap((k) =>
      cats[k].map((r: any) => ({ id: `${roleSlug(name)}-${r[0].replace('.', '-')}`, label: r[2], cat: D.CATS[k], text: r[1], tools: r[3], src: 'Additional' })),
    );
  return { starter, additional, all: [...starter, ...additional] };
}

/* A prompt writes if it can call a write tool. Every write waits for approval (see GATE). */
const WRITE_TOOLS = /createEnvelope|triggerWorkflow|startClmWorkflow|sendReminder|updateEnvelopeRecipients/;
export const isWrite = (tools: string) => WRITE_TOOLS.test(tools);
export const GATE: string = D.GATE.trim();

/* Every prompt for every persona, flat. Used by the prompt filter and the skill builder. */
export function allPrompts() {
  return D.PERS.flatMap((p: any) =>
    rolePrompts(p.name).all.map((x: any) => ({
      id: x.id, persona: p.name, team: p.play, label: x.label, src: x.src, tag: x.tip || x.cat || '', text: x.text, tools: x.tools, write: isWrite(x.tools),
    })),
  );
}

/* "Start with" entries: prompts link to their exact card (any role), skills to their page */
export function startHref(role: string, s: { t: string; h: string }) {
  if (s.h !== '#prompts') return hashHref(s.h);
  const strip = (t: string) => t.replace(/\?$/, '');
  const own = rolePrompts(role).all.find((x) => x.label.startsWith(strip(s.t)));
  if (own) return `${roleHref(role)}#${own.id}`;
  for (const p of D.PERS) {
    const hit = rolePrompts(p.name).all.find((x) => x.label.startsWith(strip(s.t)));
    if (hit) return `${roleHref(p.name)}#${hit.id}`;
  }
  return roleHref(role);
}

/* Skill helpers */
export const SAY: Record<string, string> = D.SAY;
export function readsOf(s: any) {
  const m: Record<string, string> = {
    getEnvelopes: 'Envelope status', getAllAgreements: 'Agreement terms', getAgreementDetails: 'Agreement details',
    getTemplates: 'Templates', listRecipients: 'Recipients', getAccount: 'Account settings', getBrands: 'Brands',
    getUsers: 'Users', getWorkflowsList: 'Workflow Builder workflows', getWorkflowTriggerRequirements: 'Workflow inputs',
    getWorkflowInstancesList: 'Workflow runs', getClmWorkflowDefinitions: 'CLM workflows',
  };
  return [...new Set(s.tools.map((t: string) => m[t]).filter(Boolean))] as string[];
}
export function writesOf(s: any) {
  const m: Record<string, string> = {
    createEnvelope: 'Drafts (saved as created)', sendReminder: 'Reminders (after approval)',
    triggerWorkflow: 'Workflow Builder start (after approval)', startClmWorkflow: 'CLM start (after approval)',
    updateEnvelopeRecipients: 'Recipients (after approval)',
  };
  return [...new Set(s.tools.map((t: string) => m[t]).filter(Boolean))] as string[];
}
export function needsOf(s: any) {
  const n: string[] = [];
  if (s.type === 'Automation') n.push('A scheduler. Claude scheduled tasks are confirmed; other platforms need their own.');
  if (s.tools.includes('triggerWorkflow') || s.tools.includes('getWorkflowsList')) n.push('Workflow Builder workflows (IAM subscription).');
  if (s.tools.includes('startClmWorkflow')) n.push('CLM workflows (CLM and IAM setup).');
  if (s.write) n.push('Your approval for every write.');
  return n;
}
export function skillMd(s: any) {
  return `---\nname: ${s.n}\ndescription: ${s.what} Use with the Docusign connector.\n---\n# ${s.n}\n\nWhy: ${s.why}\n\nFollows the docusign-agreements rules: read first, save drafts as created, approve before any write.\n\n## Tools\n${s.tools.map((t: string) => '- ' + t).join('\n')}\n\n## Steps\n${s.steps.map((x: string, i: number) => i + 1 + '. ' + x).join('\n')}`;
}
export function toolInfo(name: string) {
  const r = D.TOOLS.find((t: any) => t[0] === name);
  return r ? r[1] : '';
}
