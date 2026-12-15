#!/usr/bin/env node
// Mechanical house-style gates for synopsis installments (EN: synopsis/, RU: конспект/).
// Run:  npx -y -p markdown-it@14 node tools/check-synopsis.js
// Exit 0 = all gates green, 1 = at least one failure.
//
// Strict gates (single-<em> abstract, ## I. … ## Coda/Кода) apply to Section III
// installments only (NN >= 10). Universal gates (no-LaTeX math, README entry, cross-reference
// loci) apply to all.

const fs = require('fs');
const path = require('path');

const repo = path.join(__dirname, '..');

// markdown-it gives the precise single-<em> render check. Resolve it locally, or from the
// sibling science-of-logic repo (the repos are mirrors). If neither resolves, the abstract
// gate is skipped with a warning rather than producing a false failure.
let md = null;
for (const p of ['markdown-it', path.join(repo, '..', 'science-of-logic', 'node_modules', 'markdown-it')]) {
  try { md = new (require(p))({ html: true, linkify: true, typographer: true }); break; } catch { /* try next */ }
}

const dir = ['synopsis', 'конспект']
  .map(d => path.join(repo, d))
  .find(d => fs.existsSync(d));
if (!dir) {
  console.error('No synopsis/ or конспект/ directory found.');
  process.exit(1);
}

const readmePath = path.join(repo, 'README.md');
const readme = fs.existsSync(readmePath) ? fs.readFileSync(readmePath, 'utf8') : '';

// Canon denylist: locked-terminology violations as mechanical gates. Optional file; each rule is
// { "pattern": "<regex>", "flags": "<opt>", "message": "<why + fix>" }.
const denyPath = path.join(repo, 'tools', 'canon-denylist.json');
let denyRules = [];
if (fs.existsSync(denyPath)) {
  try {
    denyRules = JSON.parse(fs.readFileSync(denyPath, 'utf8'))
      .map(r => ({ re: new RegExp(r.pattern, r.flags || ''), message: r.message }));
  } catch (e) {
    console.error('canon-denylist.json could not be parsed:', e.message);
    process.exit(1);
  }
}

const files = fs.readdirSync(dir).filter(f => /^\d+.*\.md$/.test(f)).sort();

let failures = 0;
const fail = (file, msg) => { console.log(`  ✗ ${file}: ${msg}`); failures++; };

const sources = new Map();

// Scan a source string line-by-line against the canon denylist; report under `label`.
const scanCanon = (label, text) => {
  const lines = text.split(/\r?\n/);
  for (const rule of denyRules) {
    lines.forEach((ln, i) => { if (rule.re.test(ln)) fail(label, `canon: ${rule.message} — line ${i + 1}`); });
  }
};

for (const f of files) {
  const nn = parseInt(f, 10);
  const sectionIII = nn >= 10;
  const src = fs.readFileSync(path.join(dir, f), 'utf8');
  sources.set(f, src);
  const html = md ? md.render(src) : null;

  // --- Strict gates (Section III only) ---
  if (sectionIII) {
    // 1. Abstract = a single outer <em> span (first <p> after the <h1>).
    if (md) {
      const pMatch = html.match(/<p>[\s\S]*?<\/p>/);
      if (!pMatch) {
        fail(f, 'no abstract paragraph found');
      } else {
        const ab = pMatch[0];
        const opens = (ab.match(/<em>/g) || []).length;
        const closes = (ab.match(/<\/em>/g) || []).length;
        const wraps = /^<p><em>/.test(ab) && /<\/em><\/p>$/.test(ab);
        if (!wraps || opens !== closes) {
          fail(f, `abstract is not a single <em> span (wraps:${wraps}, em ${opens}/${closes})`);
        }
      }
    }

    // 2. Section skeleton: Roman-numeral headings form a contiguous run I, II, …, N (no gaps,
    //    no repeats, in order) — N varies per installment — followed by a Coda/Кода.
    const heads = src.match(/^##\s+.*$/gm) || [];
    const romanToInt = (r) => {
      const v = { I: 1, V: 5, X: 10 };
      let n = 0, prev = 0;
      for (let i = r.length - 1; i >= 0; i--) {
        const d = v[r[i]];
        if (!d) return NaN;
        if (d < prev) n -= d; else { n += d; prev = d; }
      }
      return n;
    };
    const romans = heads.map(h => (h.match(/^##\s+([IVX]+)\.\s/) || [])[1]).filter(Boolean);
    if (!romans.length) {
      fail(f, 'no "## I." … roman-numeral sections found');
    } else if (!romans.map(romanToInt).every((n, i) => n === i + 1)) {
      fail(f, `roman sections not a contiguous I..N run (got ${romans.join(', ')})`);
    }
    if (!heads.some(h => /^##\s+(Coda|Кода)\s*$/.test(h))) fail(f, 'missing "## Coda"/"## Кода"');
  }

  // --- Universal gates ---
  // 3. No LaTeX-delimited math (math must be italic-plain).
  if (/\$[^$\n]+\$/.test(src) || /\\\([^)]*\\\)/.test(src) || /\\\[[^\]]*\\\]/.test(src)) {
    fail(f, 'LaTeX math delimiters found ($…$ / \\(…\\)) — use italic-plain math');
  }

  // 4. README has an entry linking this file.
  if (readme && !readme.includes(f)) {
    fail(f, 'no README entry links this file');
  }

  // 5. Canon denylist (locked-terminology violations).
  scanCanon(f, src);
}

// 6. Cross-reference loci. "§NN, IV", "§NN, II.4", "§NN, II and VIII" and "§NN, III–IV" must name
//    headings that exist in installment NN: a rendered "## IV." heading, and for "II.4" a rendered
//    "### 4." under "## II.". Labels are matched literally, so "IIV" is not "III". Headings and
//    citing prose are both read as visible text from the parsed document, so fenced code, inline
//    code and HTML comments neither supply nor hide a locus, and a soft line break does not split
//    one. This proves only that the target heading exists, not that the target says what the
//    citing prose claims; that needs a reader. Other forms ("§NN", "§§33, 34", "§NN Coda") and
//    the letter in "§NN, II.B" (its Roman part is checked) are not. Needs markdown-it; skipped
//    with a warning, like the abstract gate, if absent.
if (md) {
  // Visible text of an inline token. Code and images become a barrier (NUL), HTML comments and
  // other inline tags vanish without breaking the text around them, breaks read as spaces.
  // Raw <code>/<kbd>/<samp>/<tt>/<pre> and <img> are treated like their Markdown spellings; any
  // other raw inline HTML is read as invisible formatting. `marks` are the text offsets at which
  // a source line starts; `exact` is false when a skipped span may have hidden line breaks.
  const visible = (t) => {
    let text = '';
    const marks = [];
    let exact = true;
    let rawCode = 0;
    for (const c of t.children || []) {
      if (c.type === 'html_inline') {
        // Exact tag names only: a custom element such as <code-note> is ordinary formatting.
        if (/^<(?:code|kbd|samp|tt|pre)(?=[\s/>])/i.test(c.content)) { rawCode++; text += '\u0000'; exact = false; }
        else if (/^<\/(?:code|kbd|samp|tt|pre)(?=[\s/>])/i.test(c.content)) rawCode = Math.max(0, rawCode - 1);
        else if (/^<img(?=[\s/>])/i.test(c.content)) { text += '\u0000'; exact = false; }
        else {
          if (/^<br(?=[\s/>])/i.test(c.content)) text += ' ';
          for (const _ of c.content.match(/\n/g) || []) marks.push(text.length);
        }
      } else if (c.type === 'softbreak' || c.type === 'hardbreak') {
        if (!rawCode) text += ' ';
        marks.push(text.length);
      } else if (rawCode) continue;
      else if (c.type === 'text' || c.type === 'text_special') text += c.content;
      else if (c.type === 'code_inline' || c.type === 'image') { text += '\u0000'; exact = false; }
    }
    return { text, marks, exact };
  };

  const headingIndex = new Map();
  for (const [f, src] of sources) {
    const sections = new Map(); // Roman label -> numbered "### n." subsections
    let cur = null;
    const tokens = md.parse(src, {});
    tokens.forEach((t, i) => {
      if (t.type !== 'heading_open') return;
      const text = visible(tokens[i + 1]).text.trim();
      if (t.tag === 'h1' || t.tag === 'h2') {
        const label = (text.match(/^([IVX]+)\.(?:\s|$)/) || [])[1];
        cur = null;
        if (t.tag === 'h2' && label) {
          cur = sections.get(label) || new Set();
          sections.set(label, cur);
        }
      } else if (t.tag === 'h3' && cur) {
        const n = text.match(/^(\d+)\.(?:\s|$)/);
        if (n) cur.add(parseInt(n[1], 10));
      }
    });
    headingIndex.set(parseInt(f, 10), sections);
  }

  // A locus must be a whole token: not the start of a word (or of "II.4x"), and not "X" in "X-rays".
  const LETTER = '[\\p{L}\\p{M}\\p{N}]';
  const ROMAN = '[IVX]+(?:\\.\\d+)?';
  const END = `(?!${LETTER}|\\.\\d)`;
  const DASH = '[-\u2010\u2011]'; // joins a word as well as a range, unlike the en and em dash
  const locus = `${ROMAN}${END}(?!${DASH}(?!${ROMAN}${END})${LETTER})`;
  const refRe = new RegExp(
    `§§?(\\d{2})(?!\\d),\\s*(${locus})((?:(?:\\s*,\\s*(?:and\\s+)?|\\s+and\\s+|\\s*[–—\u2010\u2011-]\\s*)${locus})*)`, 'gu');

  for (const [f, src] of sources) {
    let rowMap = null; // table cells carry no map of their own
    for (const t of md.parse(src, {})) {
      if (t.type === 'tr_open') rowMap = t.map;
      if (t.type !== 'inline') continue;
      const { text, marks, exact } = visible(t);
      const map = t.map || rowMap;
      for (const m of text.matchAll(refRe)) {
        let line = '?';
        if (map) {
          line = map[0] + 1 + marks.filter(b => b <= m.index).length;
          if (!exact && map[1] - map[0] > 1) line = `${map[0] + 1}–${map[1]} (block)`;
        }
        const target = headingIndex.get(parseInt(m[1], 10));
        for (const loc of (m[2] + m[3]).match(new RegExp(ROMAN, 'g'))) {
          const [roman, sub] = loc.split('.');
          const section = target && target.get(roman);
          if (!target) fail(f, `cross-reference §${m[1]}, ${loc}: no installment ${m[1]} — line ${line}`);
          else if (!section) fail(f, `cross-reference §${m[1]}, ${loc}: no "## ${roman}." heading in §${m[1]} — line ${line}`);
          else if (sub && !section.has(parseInt(sub, 10))) fail(f, `cross-reference §${m[1]}, ${loc}: no "### ${sub}." heading under §${m[1]}, ${roman} — line ${line}`);
        }
      }
    }
  }
}

// The README is held to the canon denylist too.
if (readme) scanCanon('README.md', readme);

console.log(`\nabstract check: ${md ? 'markdown-it (precise)' : 'SKIPPED — markdown-it not resolvable (install it, or run beside the science-of-logic repo)'}`);
console.log(`cross-reference check: ${md ? 'markdown-it (rendered headings and prose)' : 'SKIPPED — markdown-it not resolvable'}`);
if (failures) {
  console.log(`FAIL — ${failures} issue(s) across ${files.length} file(s) in ${path.basename(dir)}/.`);
  process.exit(1);
}
console.log(`PASS — ${files.length} file(s) in ${path.basename(dir)}/ passed all ${md ? '' : 'executed '}mechanical gates${md ? '' : ' (the abstract and cross-reference checks did NOT run)'}.`);
