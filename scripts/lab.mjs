// npm run lab            → liste des labs, dans l'ordre de la formation
// npm run lab 2.1        → installe les fichiers de départ du lab 2.1 (sans rien écraser)
// npm run lab B          → idem pour l'atelier B (A, B, C, D, quiz)
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { findLab, listLabs, ROOT } from './labs-index.mjs';

const c = (code) => (s) => (process.stdout.isTTY ? `\x1b[${code}m${s}\x1b[0m` : s);
const green = c(32),
  dim = c(2),
  bold = c(1),
  yellow = c(33);

const arg = process.argv[2];

if (!arg) {
  console.log(bold('\nFrigoMalin · les labs, dans l’ordre\n'));
  for (const lab of listLabs()) {
    console.log(`  ${bold(lab.id.padEnd(5))} ${lab.title}  ${dim(`labs/${lab.dir}/`)}`);
  }
  console.log(
    `\n  Démarrer un lab : ${green('npm run lab 1.1')}   ·   Vérifier : ${green('npm run verifier 1.1')}\n`,
  );
  process.exit(0);
}

const lab = findLab(arg);
if (!lab) {
  console.error(`Lab « ${arg} » introuvable. Tapez ${green('npm run lab')} pour la liste.`);
  process.exit(1);
}

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

// Les fichiers « .env… » sont rangés sous le nom « _env… » (sinon .gitignore les écarterait du modèle).
const target = (rel) => rel.replace(/(^|[\\/])_env/g, '$1.env');

console.log(bold(`\n${lab.label} · ${lab.title}\n`));
const src = join(ROOT, 'labs', lab.dir, 'fichiers');
if (existsSync(src)) {
  for (const file of walk(src)) {
    const rel = target(relative(src, file)).replace(/\\/g, '/');
    const dest = join(ROOT, rel);
    if (existsSync(dest)) {
      console.log(`  ${yellow('déjà présent, conservé')}  ${rel}`);
    } else {
      mkdirSync(dirname(dest), { recursive: true });
      copyFileSync(file, dest);
      console.log(`  ${green('créé')}                   ${rel}`);
    }
  }
} else {
  console.log(dim('  Aucun fichier à installer pour ce lab.'));
}

const notes = readdirSync(join(ROOT, 'labs', lab.dir)).filter(
  (f) => f.endsWith('.md') && f !== 'README.md',
);
const extra = readdirSync(join(ROOT, 'labs', lab.dir)).filter((f) => /\.(ts|json)$/.test(f));
console.log(`\n  Énoncé    : ${green(`labs/${lab.dir}/README.md`)}`);
for (const f of notes) console.log(`  À remplir : labs/${lab.dir}/${f}`);
for (const f of extra) console.log(`  Matériel  : labs/${lab.dir}/${f}`);
const readme = readFileSync(join(ROOT, 'labs', lab.dir, 'README.md'), 'utf8');
const objective = readme
  .split(/^## Objectif\s*$/m)[1]
  ?.split(/^## /m)[0]
  ?.trim();
if (objective) console.log(`\n  ${bold('Objectif')} : ${objective.replace(/\*\*/g, '')}`);
console.log(`\n  Quand vous pensez avoir fini : ${green(`npm run verifier ${lab.id}`)}\n`);
