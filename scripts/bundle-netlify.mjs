#!/usr/bin/env node
// Build the Netlify publish folder (dist/): only the files the site needs to run.
// Usage: npm run build:netlify   (tailwind build first, then this script)
import { cp, mkdir, readdir, rm, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');

const rootFiles = ['manifest.webmanifest', 'sw.js'];
const rootDirs = ['assets'];

await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });

const pages = (await readdir(root)).filter((f) => f.endsWith('.html')).sort();
for (const file of [...pages, ...rootFiles]) {
  await cp(path.join(root, file), path.join(dist, file));
}
for (const dir of rootDirs) {
  await cp(path.join(root, dir), path.join(dist, dir), { recursive: true });
}

async function summarize(dir) {
  let files = 0;
  let bytes = 0;
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      const sub = await summarize(full);
      files += sub.files;
      bytes += sub.bytes;
    } else {
      files += 1;
      bytes += (await stat(full)).size;
    }
  }
  return { files, bytes };
}

const { files, bytes } = await summarize(dist);
console.log(`dist/ ready: ${pages.length} pages, ${files} files, ${(bytes / 1048576).toFixed(2)} MB`);
