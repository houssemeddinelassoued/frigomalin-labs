// npm run verifier        → tableau de bord de tous les labs
// npm run verifier 3.4    → détail des critères vérifiables du lab 3.4
//
// Vérifications statiques (fichiers, structure, interdits). Elles ne remplacent ni vos tests,
// ni la relecture : un ✓ ici veut dire « rien d'évident ne manque », pas « c'est parfait ».
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { basename, join } from 'node:path';
import { findLab, listLabs, ROOT } from './labs-index.mjs';

const tty = process.stdout.isTTY;
const c = (code) => (s) => (tty ? `\x1b[${code}m${s}\x1b[0m` : s);
const green = c(32),
  red = c(31),
  yellow = c(33),
  dim = c(2),
  bold = c(1);

// ─── Outils ──────────────────────────────────────────────────────────────────
const P = (f) => join(ROOT, f);
const has = (f) => existsSync(P(f));
const read = (f) => (has(f) ? readFileSync(P(f), 'utf8') : '');
const walk = (dir) =>
  !has(dir)
    ? []
    : readdirSync(P(dir)).flatMap((n) => {
        const rel = `${dir}/${n}`;
        if (n === 'node_modules' || n === '.git') return [];
        return statSync(P(rel)).isDirectory() ? walk(rel) : [rel];
      });
const lines = (s) => s.split(/\r?\n/);
const bullets = (s) =>
  lines(s).filter((l) => (/^\s*[-*]\s+\S/.test(l) || /^\s*\d+\.\s+\S/.test(l)) && !placeholder(l));
// Un « trou » : [texte libre] (pas un lien Markdown, pas une case à cocher, pas un tableau YAML de noms).
const placeholder = (s = '') =>
  /\[[A-Za-zÀ-ÿ…][^\]]*\](?!\()/.test(s.replace(/\[[ xX]\]/g, '')) || /(^|[\s:])…(\s|$)/m.test(s);
const listHoles = (v = '') => !list(v).length || list(v).some((x) => /[\s…:[\]]/.test(x));

function frontmatter(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) return null;
  const fm = {};
  for (const l of lines(m[1])) {
    const kv = l.match(/^([\w-]+):\s*(.*)$/);
    if (kv) fm[kv[1]] = kv[2].trim();
  }
  fm.body = text.slice(m[0].length);
  return fm;
}
const list = (v = '') =>
  v
    .replace(/^\[|\]$/g, '')
    .split(',')
    .map((s) => s.trim().replace(/^['"]|['"]$/g, ''))
    .filter(Boolean);
const EDIT_TOOL =
  /edit|create|write|delete|rename|patch|terminal|runcommand|runinterminal|execute|insert|replace/i;
const unquote = (s = '') => s.trim().replace(/^['"]|['"]$/g, '');
const stripJsonc = (s) =>
  s
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/^\s*\/\/.*$/gm, '')
    .replace(/,(\s*[}\]])/g, '$1');
const globToRegex = (g) =>
  new RegExp(
    '^' +
      g
        .replace(/[.+^${}()|\\]/g, '\\$&')
        .replace(/\*\*\//g, '\u0001')
        .replace(/\*\*/g, '\u0002')
        .replace(/\*/g, '[^/]*')
        .replace(/\?/g, '[^/]')
        .replace(/\u0001/g, '(?:.*/)?')
        .replace(/\u0002/g, '.*') +
      '$',
  );
const repoName = () => {
  try {
    const url = execFileSync('git', ['remote', 'get-url', 'origin'], {
      cwd: ROOT,
      stdio: ['ignore', 'pipe', 'ignore'],
    })
      .toString()
      .trim();
    return basename(url).replace(/\.git$/, '');
  } catch {
    return basename(ROOT);
  }
};
const HARD_COLOR = /#[0-9a-f]{3,8}\b|rgba?\(|hsla?\(/i;
const ANY = /:\s*any\b|<any>|\bas any\b|\bany\[\]/;
const sourceFiles = () => walk('src').filter((f) => /\.(ts|tsx)$/.test(f));

// ─── Critères par lab ────────────────────────────────────────────────────────
// Chaque lab : `starts` (le fichier dont la présence dit « commencé ») et `run(r)`.
// r.ok(msg) · r.warn(msg) · r.ko(msg) · r.check(cond, okMsg, koMsg, niveau='ko')
const LABS = {
  1.1: {
    starts: 'PRODUCT.md',
    run(r) {
      const t = read('PRODUCT.md');
      r.check(t, 'PRODUCT.md à la racine', 'PRODUCT.md absent de la racine');
      r.check(
        /^#+.*hors[ -]p[ée]rim[èe]tre/im.test(t),
        'section « Hors périmètre »',
        'pas de section « Hors périmètre »',
      );
      r.check(/persona/i.test(t), 'personas présents', 'aucun persona');
      r.check(
        /frustration/i.test(t) && /objectif/i.test(t),
        'objectif et frustration par persona',
        'objectif / frustration des personas introuvables',
        'warn',
      );
      const words = t.split(/\s+/).length;
      r.check(
        words <= 1200,
        `${words} mots (≈ 2 pages max)`,
        `${words} mots : plus de 2 pages, il sera joint à chaque requête`,
        'warn',
      );
      const chiffres = (t.match(/\d+\s?(%|kg|€|millions?|milliards?)/gi) ?? []).length;
      if (chiffres)
        r.check(
          /à vérifier|source/i.test(t),
          `${chiffres} chiffre(s), sourcés ou « à vérifier »`,
          `${chiffres} chiffre(s) sans source ni « à vérifier »`,
          'warn',
        );
    },
  },
  1.2: {
    starts: 'docs/mvp.md',
    run(r) {
      const t = read('docs/mvp.md');
      r.check(t, 'docs/mvp.md existe', 'docs/mvp.md absent');
      const musts = lines(t).filter((l) => /^\s*\|/.test(l) && /\bmust\b/i.test(l)).length;
      r.check(
        musts >= 5 && musts <= 7,
        `${musts} lignes « Must »`,
        `${musts} lignes « Must » (attendu : 5 à 7)`,
        'warn',
      );
      r.check(
        lines(t).some((l) => /partage/i.test(l) && /won.?t/i.test(l)),
        'le partage familial est en « Won’t »',
        'le partage familial n’est pas en « Won’t » (il exige un backend)',
      );
      r.check(
        /\d/.test(t),
        'des critères chiffrés',
        'aucun nombre : les critères sont-ils mesurables ?',
        'warn',
      );
    },
  },
  2.1: {
    starts: '.github/agents/architect.agent.md',
    run(r) {
      const t = read('.github/agents/architect.agent.md');
      const fm = frontmatter(t);
      r.check(fm, 'en-tête YAML valide', 'en-tête --- … --- introuvable');
      if (!fm) return;
      r.check(fm.name === 'architect', 'name: architect', `name: ${fm.name || '(vide)'}`);
      r.check(
        fm.description && !placeholder(fm.description) && fm.description.length >= 40,
        'description renseignée',
        'description vide, trop courte ou encore à trous',
      );
      const tools = list(fm.tools);
      r.check(
        !listHoles(fm.tools),
        `outils : ${tools.join(', ')}`,
        'outils non renseignés ou à trous',
      );
      const bad = tools.filter((x) => EDIT_TOOL.test(x));
      r.check(
        !bad.length,
        'aucun outil d’édition',
        `outil(s) d’édition à retirer : ${bad.join(', ')}`,
      );
      r.check(!placeholder(fm.body), 'corps complété', 'le corps contient encore des [trous]');
      r.check(
        bullets(fm.body).length >= 4,
        'au moins 4 contraintes',
        'moins de 4 contraintes d’architecture',
        'warn',
      );
    },
  },
  2.2: {
    starts: 'docs/adr/0001-stockage.md',
    run(r) {
      const adrs = walk('docs/adr').filter((f) => /\/000[1-9]-.+\.md$/.test(f));
      r.check(adrs.length >= 3, `${adrs.length} ADR`, `${adrs.length} ADR sur 3`);
      for (const f of adrs) {
        const t = read(f);
        const options = (t.match(/^#{2,4}\s*option/gim) ?? []).length;
        r.check(
          options >= 2,
          `${basename(f)} : ${options} options`,
          `${basename(f)} : moins de 2 options comparées`,
        );
        r.check(
          /n[ée]gati/i.test(t),
          `${basename(f)} : conséquences négatives`,
          `${basename(f)} : aucune conséquence négative`,
        );
      }
    },
  },
  2.3: {
    starts: 'src/domain/types.ts',
    run(r) {
      const types = read('src/domain/types.ts');
      r.check(
        /DateKind/.test(types) && /StockItem/.test(types),
        'types.ts : DateKind et StockItem',
        'types.ts absent ou incomplet',
      );
      r.check(
        /dexie/i.test(read('src/data/db.ts')),
        'db.ts : base Dexie',
        'src/data/db.ts absent ou sans Dexie',
      );
      const seed = read('src/data/seed.ts');
      r.check(seed, 'seed.ts existe', 'src/data/seed.ts absent');
      r.check(
        !/['"`]20\d\d-\d\d-\d\d/.test(seed),
        'dates relatives à aujourd’hui',
        'dates figées dans seed.ts : la démo cassera dans une semaine',
        'warn',
      );
      const anys = sourceFiles().filter((f) => ANY.test(read(f)));
      r.check(!anys.length, 'aucun type any', `any trouvé dans : ${anys.join(', ')}`);
    },
  },
  3.1: {
    starts: 'vite.config.ts',
    run(r) {
      const name = repoName();
      const base = read('vite.config.ts').match(/base:\s*['"`]([^'"`]*)['"`]/)?.[1];
      r.check(
        base === `/${name}/`,
        `base: '/${name}/'`,
        `base: '${base}' (attendu '/${name}/' pour GitHub Pages)`,
      );
      const scripts = JSON.parse(read('package.json')).scripts ?? {};
      for (const s of ['dev', 'build', 'preview', 'lint', 'test', 'test:e2e'])
        r.check(scripts[s], `script ${s}`, `script ${s} manquant`);
      r.check(
        scripts.format,
        'script format',
        'script format manquant (utile au hook du lab 8.1)',
        'warn',
      );
      r.check(
        /^\/?dist\/?$/m.test(read('.gitignore')),
        '.gitignore : dist',
        '.gitignore n’exclut pas dist/',
      );
      let settings = {};
      try {
        settings = JSON.parse(stripJsonc(read('.vscode/settings.json')));
      } catch {
        r.ko('.vscode/settings.json illisible');
      }
      const ex = { ...(settings['files.exclude'] ?? {}), ...(settings['search.exclude'] ?? {}) };
      const keys = Object.keys(ex).filter((k) => ex[k]);
      r.check(
        keys.some((k) => /dist/.test(k)),
        'dist exclu des recherches',
        'dist/ n’est exclu ni de l’explorateur ni des recherches',
      );
      r.check(
        Object.keys(settings['search.exclude'] ?? {}).some((k) => /node_modules/.test(k)),
        'node_modules dans search.exclude',
        'node_modules absent de search.exclude',
        'warn',
      );
    },
  },
  3.3: {
    starts: '.github/copilot-instructions.md',
    run(r) {
      r.check(
        !has('copilot-instructions.md'),
        'pas de copie à la racine',
        'copilot-instructions.md est à la racine : il doit être dans .github/',
      );
      const t = read('.github/copilot-instructions.md');
      r.check(t, '.github/copilot-instructions.md existe', 'fichier absent de .github/');
      const n = lines(t.trimEnd()).length;
      r.check(n < 60, `${n} lignes`, `${n} lignes (moins de 60 attendu)`);
      r.check(/npm (run |test)/.test(t), 'commandes du projet présentes', 'aucune commande npm');
      r.check(/src\//.test(t), 'structure des dossiers', 'structure des dossiers absente', 'warn');
      r.check(
        /PRODUCT\.md|docs\/adr/.test(t),
        'renvois vers PRODUCT.md / ADR',
        'aucun renvoi vers PRODUCT.md ou docs/adr/',
        'warn',
      );
      const interdits = lines(t).filter(
        (l) => /^\s*[-*]/.test(l) && /\b(jamais|interdit|ne pas|n['’]utilise|aucun)/i.test(l),
      ).length;
      r.check(interdits >= 3, `${interdits} interdits`, `${interdits} interdit(s) (au moins 3)`);
      for (const v of [
        'code propre',
        'bonnes pratiques',
        'fais attention',
        'bien commenter',
        'très compétent',
      ])
        if (t.toLowerCase().includes(v)) r.warn(`ligne vague à supprimer : « ${v} »`);
      if (has('AGENTS.md'))
        r.warn('AGENTS.md existe aussi : risque de contradiction, choisissez l’un ou l’autre');
    },
  },
  3.4: {
    starts: '.github/instructions/tests.instructions.md',
    run(r) {
      const files = walk('.github/instructions').filter((f) => f.endsWith('.instructions.md'));
      r.check(
        files.length >= 3,
        `${files.length} fichiers d’instructions`,
        `${files.length} fichier(s) sur 3`,
      );
      const global = read('.github/copilot-instructions.md');
      const repo = [...walk('src'), ...walk('tests')];
      for (const f of files) {
        const fm = frontmatter(read(f)) ?? {};
        const g = unquote(fm.applyTo);
        const n = basename(f);
        r.check(
          g && !placeholder(fm.applyTo ?? ''),
          `${n} : applyTo "${g}"`,
          `${n} : applyTo vide ou à trous`,
        );
        r.check(
          !/^\*\*(\/\*)?$/.test(g),
          `${n} : motif étroit`,
          `${n} : applyTo "${g}" recharge tout, tout le temps`,
        );
        if (g && repo.length) {
          const hit = g.split(',').some((p) => repo.some((x) => globToRegex(p.trim()).test(x)));
          r.check(
            hit,
            `${n} : le motif correspond à des fichiers`,
            `${n} : "${g}" ne correspond à aucun fichier (faute de frappe ?)`,
            'warn',
          );
        }
        const rules = bullets(fm.body ?? '').filter((l) => !placeholder(l));
        r.check(
          rules.length >= 3 && rules.length <= 5,
          `${n} : ${rules.length} règles`,
          `${n} : ${rules.length} règle(s) (3 à 5 attendues)`,
          'warn',
        );
        const dup = rules.filter(
          (l) => global && global.includes(l.replace(/^\s*[-*]\s+/, '').trim()),
        );
        if (dup.length) r.warn(`${n} : règle(s) déjà dans le fichier global : ${dup.length}`);
      }
    },
  },
  3.2: {
    starts: '.copilotignore',
    run(r) {
      const t = read('.copilotignore');
      const rules = lines(t)
        .map((l) => l.trim())
        .filter((l) => l && !l.startsWith('#'));
      r.check(rules.length, `${rules.length} motifs`, 'aucun motif (que des commentaires)');
      r.check(
        rules.some((l) => /\.env/.test(l)),
        'secrets (.env) couverts',
        'les fichiers .env ne sont pas couverts',
      );
      r.check(
        rules.some((l) => /export/i.test(l)),
        'exports de données couverts',
        'les exports de données ne sont pas couverts',
      );
      r.check(
        rules.some((l) => /lock|\.html|design/i.test(l)),
        'fichiers lourds couverts',
        'aucun fichier lourd exclu (verrous, HTML exporté…)',
        'warn',
      );
      r.check(
        !rules.some((l) => l.startsWith('!')),
        'aucune négation « ! »',
        'négation « ! » : on n’y ré-inclut rien',
      );
      const concl = read('labs/10-lab-3.2-copilotignore/conclusion.md');
      r.check(
        /Ma réponse :\s*\S/.test(concl),
        'conclusion rédigée',
        'conclusion.md : « ce fichier suffit-il ? » sans réponse',
        'warn',
      );
    },
  },
  4.1: {
    starts: () =>
      walk('design/stitch').some((f) => /\.(png|jpe?g|webp|html)$/i.test(f)) ||
      !/PROVISOIRE/.test(read('src/ui/tokens.css')),
    run(r) {
      for (const d of ['mobile', 'web']) {
        const imgs = walk(`design/stitch/${d}`).filter((f) => /\.(png|jpe?g|webp)$/i.test(f));
        r.check(
          imgs.length >= 4,
          `${d} : ${imgs.length} captures`,
          `${d} : ${imgs.length} capture(s) sur 4`,
          imgs.length ? 'warn' : 'ko',
        );
      }
      r.check(
        !/PROVISOIRE/.test(read('src/ui/tokens.css')),
        'tokens.css remplacé par vos jetons',
        'tokens.css contient encore les jetons provisoires',
        'warn',
      );
      const leaks = walk('src/ui')
        .filter((f) => /\.(css|tsx?)$/.test(f) && !f.endsWith('tokens.css'))
        .flatMap((f) => lines(read(f)).map((l, i) => [f, i + 1, l]))
        .filter(([, , l]) => HARD_COLOR.test(l) && !/^\s*(\/\/|\*|\/\*)/.test(l));
      r.check(
        !leaks.length,
        'aucune couleur en dur hors tokens.css',
        `couleur en dur : ${leaks
          .slice(0, 3)
          .map(([f, i]) => `${f}:${i}`)
          .join(', ')}`,
      );
      r.check(
        !walk('src').some((f) => f.endsWith('.html')),
        'aucun HTML de Stitch dans src/',
        'du HTML a été copié dans src/',
      );
    },
  },
  4.2: {
    starts: '.github/skills/create-component/SKILL.md',
    run(r) {
      const dir = '.github/skills/create-component';
      const fm = frontmatter(read(`${dir}/SKILL.md`)) ?? {};
      r.check(
        fm.name === 'create-component',
        'name: create-component',
        `name: ${fm.name || '(vide)'}`,
      );
      const d = fm.description ?? '';
      r.check(
        d && !placeholder(d) && d.length >= 60,
        'description renseignée',
        'description vide, trop courte ou à trous',
      );
      r.check(
        /quand|lorsque|when|pour (ajouter|créer)/i.test(d),
        'la description dit QUAND',
        'la description ne dit pas QUAND l’utiliser',
        'warn',
      );
      r.check(d.length <= 1024, `${d.length} caractères`, `${d.length} caractères (1024 max)`);
      r.check(
        !placeholder(fm.body ?? ''),
        'étapes complétées',
        'SKILL.md contient encore des [trous]',
      );
      const tpl = walk(`${dir}/template`);
      r.check(
        tpl.length && !tpl.some((f) => /TODO lab 4\.2/.test(read(f))),
        `${tpl.length} gabarit(s) complétés`,
        'gabarits absents ou encore « TODO lab 4.2 »',
      );
      const chk = read(`${dir}/check.mjs`);
      r.check(
        chk && !/TODO lab 4\.2|const COLOR = \/TODO\//.test(chk),
        'check.mjs complété',
        'check.mjs encore à compléter',
      );
    },
  },
  5.1: {
    starts: 'src/ui/Inventory',
    run(r) {
      const ui = walk('src/ui').filter((f) => /invent/i.test(f));
      r.check(
        ui.length,
        `écran Inventaire : ${ui.length} fichier(s)`,
        'aucun fichier d’Inventaire dans src/ui/',
      );
      const tests = walk('src').filter(
        (f) => /\.test\.tsx?$/.test(f) && !f.endsWith('App.test.tsx'),
      );
      r.check(
        tests.length >= 2,
        `${tests.length} fichiers de tests`,
        'moins de 2 fichiers de tests : tests d’abord ?',
      );
      try {
        const n = Number(
          execFileSync('git', ['rev-list', '--count', 'HEAD'], {
            cwd: ROOT,
            stdio: ['ignore', 'pipe', 'ignore'],
          }).toString(),
        );
        r.check(n >= 4, `${n} commits`, `${n} commit(s) : un commit par lot ?`, 'warn');
      } catch {
        r.warn('historique Git illisible');
      }
    },
  },
  4.3: {
    starts: '.github/skills/openfoodfacts-api/SKILL.md',
    run(r) {
      const dir = '.github/skills/openfoodfacts-api';
      const fm = frontmatter(read(`${dir}/SKILL.md`)) ?? {};
      r.check(
        fm.description && !placeholder(fm.description),
        'description renseignée',
        'description à trous',
      );
      r.check(
        !placeholder(fm.body ?? ''),
        'règles complétées',
        'SKILL.md contient encore des [trous]',
      );
      const ex = walk(`${dir}/examples`).filter((f) => f.endsWith('.json'));
      r.check(
        ex.length >= 2,
        `${ex.length} exemples réels`,
        `${ex.length} exemple(s) JSON (trouvé + inconnu attendus)`,
      );
      const off = read('src/data/off.ts');
      r.check(off, 'src/data/off.ts existe', 'src/data/off.ts absent');
      if (!off) return;
      r.check(!/http:\/\//.test(off), 'https uniquement', 'appel en http://');
      r.check(/\.ok\b/.test(off), 'res.ok vérifié', 'res.ok jamais vérifié');
      r.check(
        /AbortController|AbortSignal\.timeout|timeout/i.test(off),
        'délai maximal',
        'aucun délai maximal',
      );
      r.check(
        /status/.test(off),
        'statut (produit inconnu) traité',
        'le statut 0 (produit inconnu) n’est pas traité',
        'warn',
      );
      r.check(
        !/innerHTML/.test(off) && !/key=|API_KEY/.test(off),
        'ni innerHTML ni clé',
        'innerHTML ou clé d’API dans off.ts',
      );
      const tests = walk('src').filter((f) => /off.*\.test\.ts$/.test(f));
      r.check(tests.length, 'off.ts est testé', 'aucun test pour off.ts', 'warn');
      for (const f of tests)
        r.check(
          /vi\.(fn|spyOn|stubGlobal)|mock/i.test(read(f)),
          `${basename(f)} : fetch simulé`,
          `${basename(f)} : appelle-t-il le vrai réseau ?`,
        );
    },
  },
  5.2: {
    starts: 'src/domain/recipes.test.ts',
    run(r) {
      const t = read('src/domain/recipes.test.ts');
      const n = (t.match(/\b(it|test)\(/g) ?? []).length;
      r.check(n >= 7, `${n} tests`, `${n} test(s) : au moins 3 règles + 4 cas limites`, 'warn');
      r.check(has('src/domain/recipes.ts'), 'recipes.ts existe', 'src/domain/recipes.ts absent');
      r.check(
        /suggestRecipes/.test(read('src/domain/recipes.ts')),
        'suggestRecipes exporté',
        'suggestRecipes introuvable',
      );
      r.check(
        /égalit|ex.?aequo|stable|tie/i.test(t),
        'ordre stable testé',
        'aucun test d’égalité de score (ordre stable)',
        'warn',
      );
    },
  },
  6.1: {
    starts: '.github/agents/developer.agent.md',
    run(r) {
      for (const a of ['developer', 'tester', 'refactorer', 'security-reviewer']) {
        const t = read(`.github/agents/${a}.agent.md`);
        if (!t) {
          r.ko(`${a}.agent.md absent`);
          continue;
        }
        const fm = frontmatter(t) ?? {};
        r.check(
          fm.description &&
            !placeholder(fm.description) &&
            !listHoles(fm.tools) &&
            !placeholder(fm.model ?? ''),
          `${a} : en-tête complété`,
          `${a} : en-tête à trous`,
        );
        r.check(
          /tu ne fais jamais/i.test(t) && !placeholder(fm.body ?? ''),
          `${a} : « Tu ne fais jamais »`,
          `${a} : section « Tu ne fais jamais » absente ou à trous`,
        );
        r.check(
          /BLOQU/i.test(t) && /\bKO\b/.test(t),
          `${a} : compte rendu OK / KO / BLOQUÉ`,
          `${a} : format de compte rendu commun absent`,
        );
        if (a === 'security-reviewer') {
          const bad = list(fm.tools).filter((x) => EDIT_TOOL.test(x));
          r.check(
            !bad.length,
            'security-reviewer : aucun outil d’édition',
            `security-reviewer peut modifier : ${bad.join(', ')}`,
          );
        }
      }
    },
  },
  6.2: {
    starts: '.github/agents/feature-lead.agent.md',
    run(r) {
      const t = read('.github/agents/feature-lead.agent.md');
      const fm = frontmatter(t) ?? {};
      const agents = list(fm.agents).sort();
      const want = ['developer', 'refactorer', 'security-reviewer', 'tester'];
      r.check(
        JSON.stringify(agents) === JSON.stringify(want),
        'agents: les 4 spécialistes, rien d’autre',
        `agents: ${agents.join(', ') || '(vide)'}`,
      );
      r.check(
        !listHoles(fm.tools) && !list(fm.tools).some((x) => /terminal|runcommand|execute/i.test(x)),
        'outils : pas de terminal',
        'outils à trous ou terminal autorisé',
      );
      for (const s of ['OK', 'KO', 'BLOQU'])
        r.check(
          new RegExp(`statut ${s}`, 'i').test(t) && !/Statut \w+[^:\n]*:\s*…/.test(t),
          `décision écrite pour ${s === 'BLOQU' ? 'BLOQUÉ' : s}`,
          `décision manquante pour ${s === 'BLOQU' ? 'BLOQUÉ' : s}`,
        );
      r.check(
        /(\d+|deux|trois)\s*(échecs?|tentatives?|fois|essais)/i.test(t),
        'règle d’arrêt chiffrée',
        'aucune règle d’arrêt chiffrée : il bouclera',
      );
      r.check(/docs\/reports/.test(t), 'écrit dans docs/reports/', 'docs/reports/ non mentionné');
      r.check(
        !placeholder(fm.body ?? ''),
        'corps complété',
        'le corps contient encore des [trous]',
      );
    },
  },
  6.3: {
    starts: 'docs/reports/pwa-hors-ligne.md',
    run(r) {
      r.check(
        read('docs/reports/pwa-hors-ligne.md').length > 200,
        'rapport du feature-lead',
        'docs/reports/pwa-hors-ligne.md absent ou vide',
      );
      const files = [...walk('public'), ...walk('src')];
      const manifest = files.find((f) => /manifest\.(webmanifest|json)$/.test(f));
      const viaPlugin = /VitePWA/.test(read('vite.config.ts'));
      r.check(
        manifest || viaPlugin,
        `manifeste : ${manifest ?? 'VitePWA'}`,
        'aucun manifeste d’application',
      );
      r.check(
        viaPlugin || files.some((f) => /(sw|service-?worker)\.(js|ts)$/i.test(f)),
        'service worker',
        'aucun service worker',
      );
      const m = manifest ? read(manifest) : read('vite.config.ts');
      r.check(
        !/"(start_url|scope)":\s*"\/"/.test(m),
        'scope / start_url compatibles avec /frigomalin/',
        'scope ou start_url à "/" : le piège du chemin GitHub Pages',
        'warn',
      );
    },
  },
  8.1: {
    starts: '.github/hooks/quality.json',
    run(r) {
      let j;
      try {
        j = JSON.parse(read('.github/hooks/quality.json'));
      } catch {
        return r.ko('quality.json n’est pas un JSON valide');
      }
      r.check(
        typeof j.version === 'number',
        `version ${j.version}`,
        'version à renseigner (un nombre)',
      );
      const events = Object.keys(j.hooks ?? {});
      r.check(
        events.some((e) => /^post/i.test(e)),
        `événement : ${events.join(', ')}`,
        `événement « ${events.join(', ')} » : il faut un événement APRÈS un outil`,
      );
      for (const h of Object.values(j.hooks ?? {}).flat()) {
        r.check(
          h.matcher && !placeholder(String(h.matcher)),
          `matcher : ${h.matcher}`,
          'matcher vide ou à trous',
        );
        r.check(h.bash && !placeholder(h.bash), 'commande bash', 'commande bash manquante');
        r.check(
          h.powershell && !placeholder(h.powershell),
          'commande powershell',
          'commande powershell manquante : rien sous Windows',
        );
        if (h.bash && !placeholder(h.bash))
          r.check(
            /eslint|lint/.test(`${h.bash} ${h.powershell}`) &&
              /prettier|format/.test(`${h.bash} ${h.powershell}`),
            'lint puis formatage',
            'lint ou formatage absent',
            'warn',
          );
        r.check(
          typeof h.timeoutSec === 'number' && h.timeoutSec >= 5 && h.timeoutSec <= 120,
          `timeoutSec ${h.timeoutSec}`,
          'timeoutSec à fixer (nombre, 5 à 120 s)',
        );
      }
    },
  },
  8.2: {
    starts: () => walk('tests/e2e').some((f) => /\.(spec|test)\.ts$/.test(f)),
    run(r) {
      const specs = walk('tests/e2e').filter((f) => /\.(spec|test)\.ts$/.test(f));
      const all = specs.map(read).join('\n');
      const n = (all.match(/\btest\(/g) ?? []).length;
      r.check(n >= 3, `${n} tests E2E`, `${n} test(s) E2E sur 3`);
      r.check(
        !/waitForTimeout/.test(all),
        'aucune attente fixe',
        'waitForTimeout : source n° 1 de tests instables',
      );
      r.check(
        !/locator\(\s*['"`][.#]/.test(all),
        'aucun sélecteur CSS fragile',
        'sélecteurs CSS (.classe / #id) : préférez getByRole',
        'warn',
      );
      r.check(
        /getBy(Role|Label|Text)/.test(all),
        'sélecteurs par rôle',
        'aucun getByRole / getByLabel',
        'warn',
      );
      r.check(
        /clock|setSystemTime/.test(all),
        'date figée côté E2E',
        'date non figée (page.clock)',
        'warn',
      );
      const units = walk('src/domain')
        .filter((f) => f.endsWith('.test.ts'))
        .map(read)
        .join('\n');
      r.check(
        /setSystemTime|useFakeTimers/.test(units),
        'date figée côté unitaire',
        'tests unitaires sans date figée (vi.setSystemTime)',
        'warn',
      );
    },
  },
  D: {
    starts: 'src/domain/impact.ts',
    run(r) {
      const t = read('src/domain/impact.ts');
      r.check(
        has('src/domain/impact.test.ts'),
        'tests de caractérisation',
        'src/domain/impact.test.ts absent',
      );
      r.check(!ANY.test(t), 'aucun any', 'any encore présent');
      r.check(
        !/\.splice\(|\.push\(|\+\+|\+=/.test(t) || /reduce|map|filter/.test(t),
        'pas de mutation',
        'mutation détectée (splice, +=…)',
        'warn',
      );
      r.check(
        !/new Date\(\s*\)/.test(t),
        'la date du jour vient d’un paramètre',
        'new Date() dans le domaine : passez today en paramètre',
      );
      r.check(!/0\.0035/.test(t), 'aucun nombre magique', '0.0035 en dur : constante nommée');
      r.check(!/toFixed/.test(t), 'euros renvoyés en nombre', 'toFixed renvoie une chaîne', 'warn');
    },
  },
  9.1: {
    starts: '.github/workflows/deploy-pages.yml',
    run(r) {
      const t = read('.github/workflows/deploy-pages.yml');
      r.check(
        /workflow_dispatch/.test(t) && /push:[\s\S]*main/.test(t),
        'push sur main + lancement manuel',
        'déclencheurs incomplets',
      );
      r.check(
        /pages:\s*write/.test(t) && /id-token:\s*write/.test(t),
        'permissions pages + id-token',
        'permissions de déploiement manquantes',
      );
      r.check(
        /contents:\s*write|write-all/.test(t) === false,
        'permissions minimales',
        'permissions trop larges',
        'warn',
      );
      r.check(
        /concurrency/.test(t) && /cancel-in-progress:\s*false/.test(t),
        'une seule publication, sans annulation',
        'règle de concurrence absente ou annulante',
      );
      r.check(
        /needs:\s*\[?\s*build/.test(t),
        'deploy dépend de build',
        'le job deploy ne dépend pas du build',
      );
      for (const s of ['lint', 'test', 'build', 'test:e2e'])
        r.check(
          new RegExp(`npm (run )?${s.replace(':', '\\:')}\\b`).test(t),
          `étape ${s}`,
          `étape ${s} absente`,
        );
      r.check(
        /upload-pages-artifact/.test(t) && /deploy-pages/.test(t),
        'actions officielles de Pages',
        'upload-pages-artifact / deploy-pages absents',
      );
      const vite = read('vite.config.ts');
      r.check(
        /base:\s*['"`]\/[\w-]+\/['"`]/.test(vite),
        'base Vite réglée',
        'base Vite non réglée : page blanche (lab 3.1)',
      );
      r.check(
        has('public/404.html') ||
          /404\.html/.test(t) ||
          /createHashRouter|HashRouter|location\.hash/.test(sourceFiles().map(read).join('')),
        'pages profondes : repli 404 ou hash',
        'aucun repli 404.html ni routage par hash (ADR 0003)',
        'warn',
      );
    },
  },
};

// ─── Exécution ───────────────────────────────────────────────────────────────
function run(id) {
  const spec = LABS[id];
  const out = [];
  const r = {
    ok: (m) => out.push(['ok', m]),
    warn: (m) => out.push(['warn', m]),
    ko: (m) => out.push(['ko', m]),
    check(cond, okMsg, koMsg, level = 'ko') {
      out.push(cond ? ['ok', okMsg] : [level, koMsg]);
    },
  };
  spec.run(r);
  return out;
}

const arg = process.argv[2];
const icon = { ok: green('✓'), warn: yellow('⚠'), ko: red('✗') };

if (arg) {
  const lab = findLab(arg);
  if (!lab) {
    console.error(`Lab « ${arg} » introuvable. Tapez npm run lab pour la liste.`);
    process.exit(1);
  }
  console.log(bold(`\n${lab.label} · ${lab.title}\n`));
  if (!LABS[lab.id]) {
    console.log(
      `  ${dim('Pas de vérification automatique : relisez votre fiche dans')} labs/${lab.dir}/\n`,
    );
    process.exit(0);
  }
  const res = run(lab.id);
  for (const [k, m] of res) console.log(`  ${icon[k]} ${m}`);
  const ko = res.filter(([k]) => k === 'ko').length;
  const warn = res.filter(([k]) => k === 'warn').length;
  console.log(
    '\n  ' +
      (ko ? red(`${ko} critère(s) à reprendre`) : green('Critères vérifiables : OK')) +
      (warn ? yellow(` · ${warn} point(s) à relire`) : '') +
      dim('  (les tests, le lint et la relecture restent les vôtres)') +
      '\n',
  );
  process.exit(ko ? 1 : 0);
}

console.log(bold('\nFrigoMalin · où en êtes-vous ?\n'));
for (const lab of listLabs()) {
  const spec = LABS[lab.id];
  let status;
  if (!spec) status = dim('—  fiche à relire');
  else if (!(typeof spec.starts === 'function' ? spec.starts() : has(spec.starts)))
    status = dim('·  à faire');
  else {
    const res = run(lab.id);
    const ko = res.filter(([k]) => k === 'ko').length;
    const warn = res.filter(([k]) => k === 'warn').length;
    status = ko
      ? red(`✗  ${ko} à reprendre`)
      : warn
        ? yellow(`⚠  ${warn} à relire`)
        : green('✓  OK');
  }
  console.log(`  ${lab.label.padEnd(11)} ${status.padEnd(tty ? 30 : 21)} ${dim(lab.title)}`);
}
console.log(`\n  Détail d’un lab : ${green('npm run verifier 3.4')}\n`);
