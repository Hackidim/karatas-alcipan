import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const nativePath = path.join(__dirname, 'node_modules/rollup/dist/native.js');
let content = fs.readFileSync(nativePath, 'utf-8');

// Patch to use wasm-node as fallback
const patch = `
// PATCH: Use wasm-node as fallback for unsupported platforms
const originalGetPackageBase = getPackageBase;
getPackageBase = function() {
  try {
    return originalGetPackageBase();
  } catch (e) {
    console.warn('Native rollup not available, using wasm fallback');
    return 'wasm-node';
  }
};
`;

content = content.replace(
  'function getPackageBase() {',
  patch + '\nfunction getPackageBase() {'
);

fs.writeFileSync(nativePath, content);
console.log('Rollup patched to use wasm fallback');
