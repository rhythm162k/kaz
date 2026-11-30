import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import '../homepage/styles.css';
import { HomePage } from './HomePage';
import { initializeHomepage } from './homepage-interactions';

const root = createRoot(document.getElementById('root')!);
flushSync(() => root.render(<HomePage />));
initializeHomepage();
