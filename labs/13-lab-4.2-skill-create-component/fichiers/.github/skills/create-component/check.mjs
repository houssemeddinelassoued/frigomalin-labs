// Vérification du skill create-component.
// Usage : node .github/skills/create-component/check.mjs <NomDuComposant>
// Sortie : code 0 si tout est bon, 1 sinon (l'agent doit « corriger jusqu'à succès »).
import { existsSync, readFileSync } from 'node:fs';

const name = process.argv[2];
if (!name) {
  console.error('Usage : node .github/skills/create-component/check.mjs <NomDuComposant>');
  process.exit(1);
}

const problems = [];

// TODO lab 4.2 : où le composant doit-il vivre ? Quels fichiers sont attendus ?
const expected = [
  // `src/ui/${name}/${name}.tsx`,
];
for (const file of expected) {
  if (!existsSync(file)) problems.push(`fichier manquant : ${file}`);
}

// TODO lab 4.2 : détecter les couleurs en dur (hexadécimal, rgb()/rgba(), hsl()…)
const COLOR = /TODO/;
for (const file of expected.filter(existsSync)) {
  readFileSync(file, 'utf8')
    .split('\n')
    .forEach((line, i) => {
      if (COLOR.test(line)) problems.push(`${file}:${i + 1} couleur en dur : ${line.trim()}`);
    });
}

if (problems.length) {
  console.error(problems.map((p) => `✗ ${p}`).join('\n'));
  process.exit(1);
}
console.log(`✓ ${name} : fichiers présents, aucune couleur en dur`);
