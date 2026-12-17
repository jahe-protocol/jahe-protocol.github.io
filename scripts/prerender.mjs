import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');
const templatePath = path.join(distDir, 'index.html');

async function prerender() {
  const serverEntry = pathToFileURL(path.join(ssrDir, 'entry-server.js')).href;
  const { render } = await import(serverEntry);

  const template = fs.readFileSync(templatePath, 'utf-8');
  const appHtml = render();

  if (!template.includes('<!--app-html-->')) {
    throw new Error('Missing <!--app-html--> placeholder in dist/index.html');
  }

  const finalHtml = template.replace('<!--app-html-->', appHtml);
  fs.writeFileSync(templatePath, finalHtml, 'utf-8');

  // Remove temporary SSR build artifacts so dist/ stays clean for static hosting
  fs.rmSync(ssrDir, { recursive: true, force: true });

  const kb = (Buffer.byteLength(finalHtml, 'utf-8') / 1024).toFixed(2);
  console.log(`✓ SSG prerendered dist/index.html (${kb} kB full semantic HTML)`);
}

prerender().catch((err) => {
  console.error('SSG prerender failed:', err);
  process.exit(1);
});
