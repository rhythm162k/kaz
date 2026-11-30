import type { ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import '../homepage/styles.css';
import { initializeHomepage } from './homepage-interactions';

export function mountPage(page: ReactNode) {
  const root = createRoot(document.getElementById('root')!);
  flushSync(() => root.render(page));
  initializeHomepage();
}
