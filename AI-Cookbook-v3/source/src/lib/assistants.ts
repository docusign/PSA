import data from '../data/assistants.json';

/* Assistant selector data. Every platform claim carries a status and, where we checked, a source URL. */
export type Status = 'documented' | 'reported' | 'verify';
export interface Line { t: string; status?: Status; src?: string }
export interface Assistant {
  id: string;
  label: string;
  plat: string | null;
  skillSupport: 'native' | 'instructions' | 'none';
  skillVerdict: string;
  plan: Line[];
  connect: Line[];
  where: Line;
  install: Line[];
  file: Line;
  scheduled: Line;
  admin: Line;
  needs: string[];
  alt: string | null;
}

export const ASSISTANTS = data.list as Assistant[];
export const EXTRA = data.extra as { id: string; label: string; plan: Line[]; steps: Line[]; skill: string }[];

/* Status labels. Keep the wording "reported" and "verify" for anything not confirmed. */
export const STATUS: Record<Status, { cls: string; label: string }> = {
  documented: { cls: 'tag v', label: 'Documented' },
  reported: { cls: 'tag r', label: 'reported' },
  verify: { cls: 'tag tsk', label: 'verify' },
};

export const ASSISTANT_IDS = ASSISTANTS.map((a) => a.id);
export const byId = (id: string) => ASSISTANTS.find((a) => a.id === id);

/* Is this skill listed for this assistant? Skill records carry a plats list. */
export const skillListedFor = (skill: { plats: string[] }, id: string) => {
  const a = byId(id);
  return !!a && !!a.plat && skill.plats.includes(a.plat);
};

/* Client helper text, shared by the selector and the builder. */
export const SELECTOR_KEY = 'aca-assistant';
