import { StrictMode, lazy, Suspense, type ComponentType } from 'react';
import { createRoot } from 'react-dom/client';

// One site is shown at a time. Earlier ones are kept and open with ?site=...
// Change DEFAULT to put another one on the front page.
const DEFAULT = 'cinema';
const SITES: Record<string, { title: string; load: () => Promise<{ default: ComponentType }> }> = {
  cinema: { title: 'Filmi Kundli · फ़िल्मी कुंडली', load: () => import('./cinema/Cinema') },
  doom: { title: 'DOOM ON-LINE - Welcome, insect', load: () => import('./doom/Doom') },
  ramayana: { title: 'Ramayana · ラーマーヤナ', load: () => import('./saga/Saga') },
  compass: { title: 'Twelve-Point Compass', load: async () => { await import('./compass/compass.css'); return import('./compass/Compass'); } },
  arcade: { title: 'The Back Bench', load: async () => { await import('./styles/global.css'); return import('./App'); } },
};
const asked = new URLSearchParams(location.search).get('site') ?? DEFAULT;
const site = Object.hasOwn(SITES, asked) ? SITES[asked] : SITES[DEFAULT];
document.title = site.title;
const Site = lazy(site.load);

const root = document.getElementById('root');
if (!root) throw new Error('missing #root');
createRoot(root).render(
  <StrictMode>
    <Suspense fallback={null}><Site /></Suspense>
  </StrictMode>,
);
