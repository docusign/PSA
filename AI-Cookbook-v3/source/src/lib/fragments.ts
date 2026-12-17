import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/* Static HTML blocks copied from the original page. No expressions inside, so they load as plain strings. */
export const frag = (name: string) => readFileSync(join(process.cwd(), 'src', 'fragments', `${name}.html`), 'utf8');
