// Chargé avant chaque fichier de test (voir vite.config.ts).
// IndexedDB n'existe pas dans jsdom : fake-indexeddb le simule, Dexie fonctionne dans les tests.
import 'fake-indexeddb/auto';
import { afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';

afterEach(() => cleanup());
