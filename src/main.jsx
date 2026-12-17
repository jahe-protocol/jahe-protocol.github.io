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
