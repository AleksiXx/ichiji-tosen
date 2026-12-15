import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const SRC_ENTRY = path.join(ROOT, 'src', 'ui', 'app.js');
const DIST_DIR = path.join(ROOT, 'dist');
const DIST_OUT = path.join(DIST_DIR, 'app.js');

// Topological sort of ES module graph starting from entry
const visited = new Set();
const orderedFiles = [];

function parseImports(code) {
  const imports = [];
  const re = /^\s*import\s+(?:[\s\S]*?from\s+)?['"]([^'"]+)['"];?\s*$/gm;
  let m;
  while ((m = re.exec(code)) !== null) {
    imports.push(m[1]);
  }
  return imports;
}

function visit(filePath) {
  const norm = path.normalize(filePath);
  if (visited.has(norm)) return;
  visited.add(norm);
  const code = fs.readFileSync(norm, 'utf8');
  const dir = path.dirname(norm);
  for (const rel of parseImports(code)) {
    if (rel.startsWith('.')) {
      const target = path.resolve(dir, rel);
      visit(target);
    }
  }
  orderedFiles.push({ path: norm, code });
}

visit(SRC_ENTRY);

const chunks = ['(function() {', '"use strict";'];
for (const file of orderedFiles) {
  const relName = path.relative(ROOT, file.path).replace(/\\/g, '/');
  let cleaned = file.code
    // Remove multi-line and single-line import statements
    .replace(/^\s*import\s+[\s\S]*?from\s+['"][^'"]+['"];?\s*$/gm, '')
    .replace(/^\s*import\s+['"][^'"]+['"];?\s*$/gm, '')
    // Strip export keywords
    .replace(/^\s*export\s+(?=(const|let|var|function|class|async\s+function)\b)/gm, '')
    .replace(/^\s*export\s*\{[^}]*\};?\s*$/gm, '');
  chunks.push(`\n// === ${relName} ===\n${cleaned}`);
}
chunks.push('\n})();\n');

fs.mkdirSync(DIST_DIR, { recursive: true });
fs.writeFileSync(DIST_OUT, chunks.join('\n'), 'utf8');
console.log(`Bundled ${orderedFiles.length} modules -> ${path.relative(ROOT, DIST_OUT)} (${Math.round(fs.statSync(DIST_OUT).size / 1024)} KB)`);
