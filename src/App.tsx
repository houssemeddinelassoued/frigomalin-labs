import { useState } from 'react';

// Coquille de FrigoMalin : quatre écrans, à remplir au fil des labs.
// Le routage (hash ou repli 404.html) se décide dans l'ADR 0003 (lab 2.2).
type Screen = 'inventaire' | 'ajout' | 'cuisiner' | 'impact';

const SCREENS: { id: Screen; label: string; lab: string; todo: string }[] = [
  {
    id: 'inventaire',
    label: 'Inventaire',
    lab: 'Lab 5.1',
    todo: 'Liste des produits triés par date, carte produit, consommé / jeté.',
  },
  {
    id: 'ajout',
    label: 'Ajouter',
    lab: 'Lab 4.3',
    todo: 'Scan du code-barres (Open Food Facts) et saisie manuelle en repli.',
  },
  {
    id: 'cuisiner',
    label: 'Que cuisiner ?',
    lab: 'Lab 5.2',
    todo: 'Recettes classées selon les produits qui expirent bientôt.',
  },
  {
    id: 'impact',
    label: 'Impact',
    lab: 'Atelier D',
    todo: 'Kilos et euros sauvés, calculés par une fonction pure et testée.',
  },
];

export function App() {
  const [screen, setScreen] = useState<Screen>('inventaire');
  const current = SCREENS.find((s) => s.id === screen) ?? SCREENS[0];

  return (
    <div className="app">
      <header className="app-header">
        <h1>FrigoMalin</h1>
        <p>Moins de gaspillage, sans compte ni serveur.</p>
      </header>

      <main className="app-main" aria-live="polite">
        <h2>{current.label}</h2>
        <p className="todo">
          <strong>{current.lab}</strong> · {current.todo}
        </p>
      </main>

      <nav className="app-nav" aria-label="Écrans">
        {SCREENS.map((s) => (
          <button
            key={s.id}
            type="button"
            aria-current={s.id === screen ? 'page' : undefined}
            onClick={() => setScreen(s.id)}
          >
            {s.label}
          </button>
        ))}
      </nav>
    </div>
  );
}
