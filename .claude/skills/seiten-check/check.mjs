#!/usr/bin/env node
// Seiten-Check für böhnpartner.de und die Kaltakquise-Demos.
//
// Prüft genau die Fehler, die in der Git-Historie schon live gegangen sind:
//  1. Referenzierte Dateien (CSS/JS/Bilder/Videos) fehlen oder sind nicht in Git
//     -> "ungestylte Seite live" (Commits 503c14f, f119944)
//  2. MP4 ohne faststart (moov-Atom hinter mdat) -> Video spielt mobil nicht (29689f7)
//  3. Zu große Bilder/Videos
//  4. Optional (--browser): Screenshots Mobil + Desktop, 404-Requests,
//     Konsolenfehler, horizontales Überlaufen auf dem Handy
//
// Aufruf (aus dem Repo-Root):
//   node .claude/skills/seiten-check/check.mjs demo/fliesen-yildiz-emmerich
//   node .claude/skills/seiten-check/check.mjs demo/walsroder-doener --browser
//   node .claude/skills/seiten-check/check.mjs .            (ganze Hauptseite)
// Exit-Code 1, wenn ein FEHLER gefunden wurde (Warnungen allein: 0).

import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { execSync } from 'node:child_process';
import { createRequire } from 'node:module';

const ROOT = execSync('git rev-parse --show-toplevel').toString().trim();
const args = process.argv.slice(2);
const withBrowser = args.includes('--browser');
const target = path.resolve(args.find((a) => !a.startsWith('--')) ?? '.');
const outDir = path.join(ROOT, '.claude', 'seiten-check-output');

const IMG_WARN_KB = 400;
const VIDEO_WARN_MB = 8;

let errors = 0;
let warnings = 0;
const err = (m) => { errors++; console.log(`  FEHLER  ${m}`); };
const warn = (m) => { warnings++; console.log(`  WARNUNG ${m}`); };

// ---------- HTML-Dateien einsammeln ----------
function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (['node_modules', '.git', '.claude', 'demo-vorlage'].includes(e.name)) continue;
    const p = path.join(dir, e.name);
    // Beim Check der Hauptseite (Root) die Demos nicht mitprüfen
    if (target === ROOT && e.name === 'demo' && dir === ROOT) continue;
    if (e.isDirectory()) walk(p, out);
    else if (e.name.endsWith('.html')) out.push(p);
  }
  return out;
}
const htmlFiles = fs.statSync(target).isDirectory() ? walk(target) : [target];
if (!htmlFiles.length) { console.log(`Keine HTML-Dateien unter ${target}`); process.exit(1); }

// Dateien, die Git nicht kennt (untracked) bzw. ignoriert
const untracked = new Set(
  execSync('git ls-files --others --exclude-standard', { cwd: ROOT }).toString().split('\n').filter(Boolean)
);
const ignored = new Set(
  execSync('git ls-files --others --ignored --exclude-standard', { cwd: ROOT }).toString().split('\n').filter(Boolean)
);

// URL im HTML -> Datei im Repo (Domain-Root = Repo-Root, /demo/... liegt unter demo/)
function resolveRef(ref, fromFile) {
  if (/^(https?:|mailto:|tel:|data:|#|javascript:|\/\/)/i.test(ref)) return null;
  const clean = decodeURIComponent(ref.split(/[?#]/)[0]);
  if (!clean) return null;
  let p = clean.startsWith('/') ? path.join(ROOT, clean) : path.resolve(path.dirname(fromFile), clean);
  if (clean.endsWith('/') || (fs.existsSync(p) && fs.statSync(p).isDirectory())) p = path.join(p, 'index.html');
  return p;
}

// ---------- 1. Referenzen prüfen ----------
console.log(`\n[1] Referenzierte Dateien (${htmlFiles.length} HTML-Seiten)`);
const assets = new Set();
const refRe = /(?:href|src|poster)=["']([^"']+)["']|srcset=["']([^"']+)["']|url\(["']?([^"')]+)["']?\)/g;
for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  const rel = path.relative(ROOT, file);
  for (const m of html.matchAll(refRe)) {
    const refs = m[2] ? m[2].split(',').map((s) => s.trim().split(/\s+/)[0]) : [m[1] ?? m[3]];
    for (const ref of refs) {
      const p = resolveRef(ref, file);
      if (!p) continue;
      const r = path.relative(ROOT, p);
      if (!fs.existsSync(p)) err(`${rel}: "${ref}" existiert nicht`);
      else if (ignored.has(r)) err(`${rel}: "${ref}" ist durch .gitignore ausgeschlossen -> live 404`);
      else {
        if (untracked.has(r)) err(`${rel}: "${ref}" ist nicht in Git (git add vergessen?) -> live 404`);
        assets.add(p);
      }
    }
  }
  if (rel.startsWith('demo/') && !/name=["']robots["'][^>]*noindex/i.test(html))
    err(`${rel}: Demo-Seite ohne <meta name="robots" content="noindex">`);
  if (!/<meta[^>]+name=["']viewport["']/i.test(html)) err(`${rel}: kein viewport-Meta-Tag (Mobil!)`);
  if (!/<title>[^<]+<\/title>/i.test(html)) warn(`${rel}: kein <title>`);
}
// CSS-Dateien können selbst Fonts/Bilder referenzieren
for (const a of [...assets].filter((a) => a.endsWith('.css'))) {
  const css = fs.readFileSync(a, 'utf8');
  for (const m of css.matchAll(/url\(["']?([^"')]+)["']?\)/g)) {
    const p = resolveRef(m[1], a);
    if (!p) continue;
    const r = path.relative(ROOT, p);
    if (!fs.existsSync(p)) err(`${path.relative(ROOT, a)}: "${m[1]}" existiert nicht`);
    else if (untracked.has(r)) err(`${path.relative(ROOT, a)}: "${m[1]}" ist nicht in Git`);
    else assets.add(p);
  }
}

// ---------- 2./3. Medien prüfen ----------
console.log('\n[2] Medien (Größe, Video-faststart)');
function mp4IsFaststart(file) {
  const fd = fs.openSync(file, 'r');
  const buf = Buffer.alloc(8);
  let pos = 0;
  const size = fs.fstatSync(fd).size;
  try {
    while (pos < size) {
      fs.readSync(fd, buf, 0, 8, pos);
      let len = buf.readUInt32BE(0);
      const type = buf.toString('ascii', 4, 8);
      if (type === 'moov') return true;
      if (type === 'mdat') return false;
      if (len === 1) { const b = Buffer.alloc(8); fs.readSync(fd, b, 0, 8, pos + 8); len = Number(b.readBigUInt64BE(0)); }
      if (len < 8) return null;
      pos += len;
    }
  } finally { fs.closeSync(fd); }
  return null;
}
for (const a of assets) {
  const r = path.relative(ROOT, a);
  const kb = fs.statSync(a).size / 1024;
  if (/\.(jpe?g|png|webp|avif|gif)$/i.test(a) && kb > IMG_WARN_KB)
    warn(`${r}: ${Math.round(kb)} KB (> ${IMG_WARN_KB} KB) -> komprimieren (Skill medien-optimieren)`);
  if (/\.(jpe?g|png)$/i.test(a) && kb > 100 && !/(favicon|apple-touch|og-image)/i.test(a))
    warn(`${r}: ${a.split('.').pop()} statt WebP`);
  if (/\.mp4$/i.test(a)) {
    if (mp4IsFaststart(a) === false) err(`${r}: MP4 ohne faststart -> startet mobil nicht/verzögert (Skill medien-optimieren)`);
    if (kb / 1024 > VIDEO_WARN_MB) warn(`${r}: ${(kb / 1024).toFixed(1)} MB Video (> ${VIDEO_WARN_MB} MB)`);
  }
}

// ---------- 4. Browser-Check ----------
async function browserCheck() {
  console.log('\n[3] Browser (Mobil 390px + Desktop 1440px)');
  let chromium;
  // require statt import: ESM ignoriert NODE_PATH, unter dem Playwright global liegt
  try { ({ chromium } = createRequire(import.meta.url)('playwright')); }
  catch { warn('Playwright nicht gefunden -> Browser-Check übersprungen'); return; }

  const MIME = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp',
    '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.mp4': 'video/mp4', '.json': 'application/json' };
  const server = http.createServer((req, res) => {
    const p = resolveRef(req.url, path.join(ROOT, 'index.html'));
    if (!p || !fs.existsSync(p)) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(p)] ?? 'application/octet-stream' });
    fs.createReadStream(p).pipe(res);
  });
  await new Promise((r) => server.listen(0, r));
  const base = `http://localhost:${server.address().port}`;
  fs.mkdirSync(outDir, { recursive: true });

  const browser = await chromium.launch();
  const pages = htmlFiles.slice(0, 12); // nicht ausufern
  for (const file of pages) {
    let url = '/' + path.relative(ROOT, file).split(path.sep).join('/');
    url = url.replace(/index\.html$/, '');
    for (const vp of [{ name: 'mobil', width: 390, height: 844, mobile: true }, { name: 'desktop', width: 1440, height: 900 }]) {
      const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, isMobile: !!vp.mobile, hasTouch: !!vp.mobile });
      const page = await ctx.newPage();
      page.on('console', (m) => { if (m.type() === 'error') warn(`${url} [${vp.name}] Konsole: ${m.text().slice(0, 160)}`); });
      page.on('pageerror', (e) => err(`${url} [${vp.name}] JS-Fehler: ${e.message.slice(0, 160)}`));
      page.on('response', (r) => {
        if (r.status() >= 400 && r.url().startsWith(base)) err(`${url} [${vp.name}] ${r.status()} für ${r.url().slice(base.length)}`);
      });
      await page.goto(base + url, { waitUntil: 'networkidle' }).catch((e) => err(`${url}: lädt nicht (${e.message})`));
      await page.waitForTimeout(600);
      if (vp.mobile) {
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        if (overflow > 2) err(`${url} [mobil] Seite ist ${overflow}px breiter als der Bildschirm (horizontales Scrollen)`);
      }
      const shot = path.join(outDir, `${url.replace(/[\/]+/g, '_').replace(/^_|_$/g, '') || 'start'}-${vp.name}.png`);
      await page.screenshot({ path: shot, fullPage: false });
      await ctx.close();
    }
  }
  await browser.close();
  server.close();
  console.log(`  Screenshots (oberster Bildschirm): ${path.relative(ROOT, outDir)}/`);
  if (htmlFiles.length > pages.length) console.log(`  (nur die ersten ${pages.length} von ${htmlFiles.length} Seiten im Browser geprüft)`);
}

if (withBrowser) await browserCheck();

console.log(`\nErgebnis: ${errors} Fehler, ${warnings} Warnungen`);
process.exit(errors ? 1 : 0);
