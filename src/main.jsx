import '@fontsource/inter/300.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/ibm-plex-mono/400.css';
import '@fontsource/ibm-plex-mono/500.css';
import '@fontsource/ibm-plex-mono/600.css';
import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import './index.css';

const container = document.getElementById('root');
const app = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

const hasPrerenderedContent =
  container &&
  container.innerHTML.trim().length > 0 &&
  !container.innerHTML.includes('<!--app-html-->');

if (hasPrerenderedContent) {
  hydrateRoot(container, app);
} else if (container) {
  createRoot(container).render(app);
}
