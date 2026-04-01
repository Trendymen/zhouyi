const fs = require("fs");
const path = require("path");

const OUT_DIR = path.join(__dirname, "..", "out");
const OUTPUT_FILE = path.join(__dirname, "..", "yijing.html");

function readFile(filePath) {
  return fs.readFileSync(filePath, "utf-8");
}

function getPagePath(name) {
  const flat = path.join(OUT_DIR, `${name}.html`);
  const nested = path.join(OUT_DIR, name, "index.html");
  if (fs.existsSync(flat)) return flat;
  if (fs.existsSync(nested)) return nested;
  return null;
}

function inlineAssets(html, baseDir) {
  // Inline CSS: <link rel="stylesheet" href="...">
  html = html.replace(
    /<link\s[^>]*rel=["']stylesheet["'][^>]*href=["']([^"']+)["'][^>]*\/?>/gi,
    (match, href) => {
      const cssPath = path.join(baseDir, href);
      if (fs.existsSync(cssPath)) {
        const css = readFile(cssPath);
        return `<style>${css}</style>`;
      }
      return match;
    }
  );

  // Also match href before rel
  html = html.replace(
    /<link\s[^>]*href=["']([^"']+)["'][^>]*rel=["']stylesheet["'][^>]*\/?>/gi,
    (match, href) => {
      const cssPath = path.join(baseDir, href);
      if (fs.existsSync(cssPath)) {
        const css = readFile(cssPath);
        return `<style>${css}</style>`;
      }
      return match;
    }
  );

  // Inline JS: <script src="...">
  html = html.replace(
    /<script\s+src=["']([^"']+)["']([^>]*)><\/script>/gi,
    (match, src, attrs) => {
      const jsPath = path.join(baseDir, src);
      if (fs.existsSync(jsPath)) {
        const js = readFile(jsPath);
        return `<script${attrs}>${js}</script>`;
      }
      return match;
    }
  );

  return html;
}

function extractBody(html) {
  const match = html.match(/<body[^>]*>([\s\S]*)<\/body>/i);
  return match ? match[1] : html;
}

// Main
console.log("Building single HTML file...");

if (!fs.existsSync(OUT_DIR)) {
  console.error("Error: out/ directory not found. Run 'npm run build' first.");
  process.exit(1);
}

let indexHtml = readFile(path.join(OUT_DIR, "index.html"));

// Inline all linked CSS and JS
indexHtml = inlineAssets(indexHtml, OUT_DIR);

// Read other page HTML files and embed as templates
const divinePath = getPagePath("divine");
const resultPath = getPagePath("result");

if (divinePath && resultPath) {
  let divineHtml = inlineAssets(readFile(divinePath), OUT_DIR);
  let resultHtml = inlineAssets(readFile(resultPath), OUT_DIR);

  const divineBody = extractBody(divineHtml);
  const resultBody = extractBody(resultHtml);

  // Inject templates and hash router before </body>
  const hashRouter = `
<template id="page-divine">${divineBody}</template>
<template id="page-result">${resultBody}</template>
<script>
(function() {
  var mainContent = document.getElementById('__next');
  var originalContent = mainContent ? mainContent.innerHTML : '';

  function navigate() {
    var hash = location.hash.slice(1) || '/';
    if (hash.indexOf('/divine') === 0) {
      var tpl = document.getElementById('page-divine');
      if (tpl && mainContent) mainContent.innerHTML = tpl.innerHTML;
    } else if (hash.indexOf('/result') === 0) {
      var tpl = document.getElementById('page-result');
      if (tpl && mainContent) mainContent.innerHTML = tpl.innerHTML;
    } else {
      if (mainContent) mainContent.innerHTML = originalContent;
    }
  }

  document.addEventListener('click', function(e) {
    var link = e.target.closest('a');
    if (link && link.href) {
      try {
        var url = new URL(link.href, location.href);
        if (url.origin === location.origin) {
          e.preventDefault();
          location.hash = url.pathname + url.search;
        }
      } catch(err) {}
    }
  });

  window.addEventListener('hashchange', navigate);
  if (location.hash) navigate();
})();
</script>`;

  indexHtml = indexHtml.replace("</body>", hashRouter + "\n</body>");
  console.log("Embedded divine and result pages as templates with hash router.");
} else {
  console.warn("Warning: Could not find divine or result page HTML files.");
}

// Write output
fs.writeFileSync(OUTPUT_FILE, indexHtml, "utf-8");
const sizeKB = (fs.statSync(OUTPUT_FILE).size / 1024).toFixed(1);
console.log(`Done! Output: yijing.html (${sizeKB} KB)`);
