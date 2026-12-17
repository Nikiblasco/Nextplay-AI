import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/inter';
import '@fontsource-variable/inter-tight';
import '@fontsource-variable/jetbrains-mono';
import './styles/tokens.css';
import './styles/base.css';
import './styles/animations.css';
import './styles/components.css';
import './pages/pages.css';
import { App } from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

// Service worker intentionally not registered for the GitHub Pages demo.
// public/sw.js pre-caches root paths ('/', '/index.html'), which don't exist under the
// /Nextplay-AI/ base path, and offline caching would mostly serve stale builds to reviewers.
// To re-enable: make sw.js base-aware, then register `${import.meta.env.BASE_URL}sw.js`.
