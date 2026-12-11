// Index des labs : le dossier labs/NN-<type>-<id>-<slug>/ et le titre (1re ligne du README).
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

export function listLabs() {
  const base = join(ROOT, 'labs');
  return readdirSync(base, { withFileTypes: true })
    .filter((d) => d.isDirectory() && /^\d\d-/.test(d.name))
    .map((d) => {
      const m = d.name.match(/^\d\d-(lab|atelier|quiz)-?([\d.]+|[A-Z])?/);
      const kind = m?.[1] ?? 'lab';
      const id = kind === 'quiz' ? 'quiz' : (m?.[2] ?? d.name);
      const readme = join(base, d.name, 'README.md');
      const first = existsSync(readme) ? readFileSync(readme, 'utf8').split('\n')[0] : d.name;
      const title = first
        .replace(/^#\s*/, '')
        .replace(/^(Lab [\d.]+|Atelier [A-Z]|Quiz[^·]*)\s*·\s*/, '');
      const label = kind === 'lab' ? `Lab ${id}` : kind === 'atelier' ? `Atelier ${id}` : 'Quiz';
      return { dir: d.name, kind, id, title, label };
    });
}

export function findLab(arg) {
  const a = String(arg)
    .trim()
    .replace(/^(lab|atelier)[\s-]*/i, '');
  return listLabs().find((l) => l.id.toLowerCase() === a.toLowerCase());
}
