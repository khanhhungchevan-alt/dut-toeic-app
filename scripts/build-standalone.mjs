#!/usr/bin/env node
/**
 * Deterministic bundler producing dist/standalone.html (zero external CDNs, single HTML file).
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');

const MODULE_ORDER = [
  'js/core/scoring.js',
  'js/core/storage.js',
  'js/core/audio.js',
  'js/core/ai.js',
  'js/data/illustrations.js',
  'js/data/listening.js',
  'js/data/reading.js',
  'js/data/speaking.js',
  'js/data/writing.js',
  'js/data/vocabulary.js',
  'js/ui/dashboard.js',
  'js/ui/vocabulary.js',
  'js/ui/tutor.js',
  'js/ui/settings.js',
  'js/ui/practice.js',
  'js/app.js'
];

function stripModuleSyntax(code) {
  // Remove single-line and multi-line ES import statements
  let out = code.replace(/^\s*import\s+[\s\S]*?\s+from\s+['"][^'"]+['"];?\s*$/gm, '');
  // Remove leading `export ` keyword on declarations
  out = out.replace(/^export\s+(?=(?:async\s+)?(?:function|const|let|var|class)\b)/gm, '');
  return out.trim();
}

function build() {
  const css = fs.readFileSync(path.join(ROOT, 'css', 'styles.css'), 'utf8');
  if (/:root\s*\{/.test(css)) {
    throw new Error('CSS contains :root override, which violates standalone artifact rules.');
  }

  const chunks = MODULE_ORDER.map((rel) => {
    const raw = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    return `/* === ${rel} === */\n${stripModuleSyntax(raw)}`;
  });

  const bundledJs = `(function () {\n'use strict';\nwindow.__DUT_STANDALONE__ = true;\n\n${chunks.join('\n\n')}\n\n})();\n`;

  // Validate syntax strictly before writing HTML
  new Function(bundledJs);

  const safeJs = bundledJs.replace(/<\/script>/gi, '<\\/script>');
  const html = `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0, viewport-fit=cover" />
  <title>DUT TOEIC 4 Kỹ Năng — Ôn chuẩn đầu ra ĐH Bách khoa Đà Nẵng</title>
  <meta name="theme-color" content="#0B4F8A" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
  <meta name="apple-mobile-web-app-title" content="DUT TOEIC" />
  <style>
${css}
  </style>
</head>
<body>
  <div id="app" class="app-shell" data-theme="light"></div>
  <script>
${safeJs}
  </script>
</body>
</html>
`;

  const distDir = path.join(ROOT, 'dist');
  fs.mkdirSync(distDir, { recursive: true });
  const outPath = path.join(distDir, 'standalone.html');
  fs.writeFileSync(outPath, html, 'utf8');
  console.log(`Built ${outPath} (${Buffer.byteLength(html, 'utf8')} bytes, JS syntax OK)`);
}

build();
