import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const nativePath = path.join(__dirname, 'node_modules/rollup/dist/native.js');
let content = fs.readFileSync(nativePath, 'utf-8');

// First, revert the previous patch
content = content.replace(
  `// PATCH: Use wasm-node as fallback for unsupported platforms
const originalGetPackageBase = getPackageBase;
getPackageBase = function() {
  try {
    return originalGetPackageBase();
  } catch (e) {
    console.warn('Native rollup not available, using wasm fallback');
    return 'wasm-node';
  }
};\n\n`,
  ''
);

// Now patch the nativeModule loading to catch errors and fallback
const oldCode = `const nativeModule = requireWithFriendlyError(
	existsSync(path.join(__dirname, localName)) ? localName : \`@rollup/rollup-\${packageBase}\`
);`;

const newCode = `// PATCH: Try native first, fallback to wasm-node
let nativeModule;
try {
  nativeModule = requireWithFriendlyError(
    existsSync(path.join(__dirname, localName)) ? localName : \`@rollup/rollup-\${packageBase}\`
  );
} catch (e) {
  console.warn('Native rollup failed, using wasm-node fallback:', e.message);
  nativeModule = requireWithFriendlyError('@rollup/wasm-node');
}`;

content = content.replace(oldCode, newCode);

fs.writeFileSync(nativePath, content);
console.log('Rollup patched for wasm fallback');
