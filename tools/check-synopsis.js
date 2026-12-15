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

// markdown-it gives the precise single-<em> render check. Resolve it first from the package that
// the documented `npx -p markdown-it@14` installs (npx puts that install's node_modules/.bin on
// PATH but sets no NODE_PATH, so a bare require cannot see it), then locally or via NODE_PATH,
// then from the sibling science-of-logic repo (the repos are mirrors). The version used is
// printed, with an advisory if it is not the pinned major 14. If nothing resolves, the abstract
// and cross-reference gates are skipped with a warning rather than producing a false failure.
let md = null;
let mdFrom = null;
let mdVersion = null;
const mdCandidates = (process.env.PATH || '').split(path.delimiter)
  .filter(d => /node_modules[\\/]\.bin[\\/]?$/.test(d))
  .map(d => path.join(d, '..', 'markdown-it'))
  .concat(['markdown-it', path.join(repo, '..', 'science-of-logic', 'node_modules', 'markdown-it')]);
for (const p of mdCandidates) {
  try {
    md = new (require(p))({ html: true, linkify: true, typographer: true });
    let version = '?';
    try { version = require(p === 'markdown-it' ? 'markdown-it/package.json' : path.join(p, 'package.json')).version; } catch { /* unknown */ }
    mdVersion = version;
    mdFrom = `${version} from ${p === 'markdown-it' ? require.resolve('markdown-it') : p}`;
    break;
  } catch { /* try next */ }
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
// { "pattern": "<regex>", "flags": "<opt>", "message": "<why + fix>" }. A rule with
// "advisory": true is printed for a reader to judge and does not fail the run: it marks wording
// that is usually a defect but can be legitimate in context (for example repair narration).
const denyPath = path.join(repo, 'tools', 'canon-denylist.json');
let denyRules = [];
if (fs.existsSync(denyPath)) {
  try {
    denyRules = JSON.parse(fs.readFileSync(denyPath, 'utf8'))
      .map(r => ({ re: new RegExp(r.pattern, r.flags || ''), message: r.message, advisory: r.advisory === true }));
  } catch (e) {
    console.error('canon-denylist.json could not be parsed:', e.message);
    process.exit(1);
  }
}

const files = fs.readdirSync(dir).filter(f => /^\d+.*\.md$/.test(f)).sort();

let failures = 0;
const fail = (file, msg) => { console.log(`  ✗ ${file}: ${msg}`); failures++; };
let advisories = 0;
const advise = (file, msg) => { console.log(`  ? ${file}: ${msg}`); advisories++; };

const sources = new Map();
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// README link targets. With the parser, every rendered link (inline or reference-style; not one
// inside a comment, code or an image's alt text) is collected, its destination decoded and stripped of "./" and any
// fragment. Without it, a textual inline link "](dir/file.md…)" is accepted as an approximation.
const normLink = h => {
  let d = h.split('#')[0].replace(/^\.\//, '');
  try { d = decodeURI(d); } catch { /* keep raw */ }
  return d.normalize('NFC');
};
const readmeLinks = new Set();
if (md && readme) {
  const walk = tokens => tokens.forEach(t => {
    if (t.type === 'link_open') readmeLinks.add(normLink(t.attrGet('href') || ''));
    if (t.children && t.type !== 'image') walk(t.children); // an image's alt text renders no link
  });
  walk(md.parse(readme, {}));
}
const readmeLinksTo = f => {
  const target = `${path.basename(dir)}/${f}`.normalize('NFC');
  if (md) return readmeLinks.has(target);
  return new RegExp(`\\]\\(\\s*<?(?:\\./)?${esc(path.basename(dir))}/${esc(f)}(?:#[^)\\s>]*)?>?(?:\\s+(?:"[^"]*"|'[^']*'))?\\s*\\)`, 'u').test(readme);
};

// Scan a source string line-by-line against the canon denylist; report under `label`.
const scanCanon = (label, text) => {
  const lines = text.split(/\r?\n/);
  for (const rule of denyRules) {
    const report = rule.advisory ? advise : fail;
    lines.forEach((ln, i) => {
      rule.re.lastIndex = 0; // a "g" or "y" rule is stateful; each line is tested from its start
      if (rule.re.test(ln)) report(label, `${rule.advisory ? 'advisory' : 'canon'}: ${rule.message} — line ${i + 1}`);
    });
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
        } else {
          // A title or term nested in the italic abstract renders roman between spans, which the
          // house style allows ("… of the</em> Science of Logic, <em>re-traversing …"). A long
          // roman run between spans is more likely a stray "*" and is printed for a reader.
          let depth = 0;
          let gapStart = -1;
          for (const m of ab.matchAll(/<\/?em>/g)) {
            if (m[0] === '<em>') {
              if (depth === 0 && gapStart >= 0) {
                const words = ab.slice(gapStart, m.index).replace(/<[^>]+>/g, ' ').trim().split(/\s+/).filter(Boolean);
                if (words.length > 6) advise(f, `abstract has ${words.length} roman words between italic spans ("${words.slice(0, 6).join(' ')} …"); check for a stray *`);
              }
              depth++;
            } else if (--depth === 0) {
              gapStart = m.index + m[0].length;
            }
          }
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

  // 4. README has an entry linking this file: a Markdown link whose destination is this file in
  //    the installment directory. A bare file name in prose does not count.
  if (!readmeLinksTo(f)) {
    fail(f, readme ? 'no README entry links this file' : 'README.md is missing or empty, so no entry links this file');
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

// 7. Glossary §§ column (advisory). GLOSSARY.md: the §§ column lists the installments in which
//    the term occurs, as the German form or its rendering. The glossary is read with markdown-it;
//    the tables checked are those whose third header cell is "§§". Each row is split into
//    alternatives at "/" (renderings also at "," or ";"); markup, brackets and a leading article
//    are removed. An alternative occurs when it stands as a whole word, allowing a short
//    inflectional ending (so "unit" does not match "unity", nor "unrest" "unrestricted"). This is
//    a heuristic: a listed installment containing no alternative is printed for a reader.
//    Unlisted occurrences are not, because renderings are common English words and the column is
//    not an exhaustive index. A §§ item that is not "§NN" or an ascending "§NN–§MM", a listed
//    number that is not an installment, and a source row whose cell count differs from the header
//    are printed too. Without the parser the check is skipped. The Russian glossary has no §§
//    column, so none of its tables is checked.
const glossaryPath = ['GLOSSARY.md', 'ГЛОССАРИЙ.md'].map(f => path.join(repo, f)).find(f => fs.existsSync(f));
let glossaryTables = null;
if (glossaryPath && md) {
  glossaryTables = 0;
  const gname = path.basename(glossaryPath);
  const gsrc = fs.readFileSync(glossaryPath, 'utf8');
  const glines = gsrc.split(/\r?\n/);
  const ENDING = '(?:s|es|n|en|e|er|ern|em|d|ed|ing|ings)?';
  const occurs = (text, term) => {
    const forms = [...new Set([term, term.length > 4 ? term.replace(/s$/i, '') : term])].map(esc).join('|');
    return new RegExp(`(?<![\\p{L}\\p{N}])(?:${forms})${ENDING}(?![\\p{L}\\p{N}])`, 'iu').test(text);
  };
  const clean = t => t.replace(/\*\*|\*|_|`|\([^)]*\)|\[[^\]]*\]/g, '').trim()
    .replace(/^(?:der|die|das|den|dem|des|the|a|an)\s+/i, '').trim();
  const byNumber = new Map([...sources].map(([f, src]) => [f.slice(0, 2), src.replace(/\*\*|\*/g, '')]));
  const rawCells = ln => ln.replace(/^\s*(?:>\s?)*/, '').trim().replace(/^\|/, '').replace(/(?<!\\)\|$/, '').split(/(?<!\\)\|/);
  const ITEM = /^§\s?(\d{2})(?:\s*[–—-]\s*§?\s?(\d{2}))?$/;
  const tokens = md.parse(gsrc, {});
  for (let i = 0; i < tokens.length; i++) {
    if (tokens[i].type !== 'table_open') continue;
    let j = i;
    let header = null;
    let inHead = false;
    let row = null;
    const body = [];
    for (; tokens[j].type !== 'table_close'; j++) {
      const t = tokens[j];
      if (t.type === 'thead_open') inHead = true;
      if (t.type === 'thead_close') inHead = false;
      if (t.type === 'tr_open') {
        row = { line: t.map[0] + 1, cells: [] };
        if (inHead) header = row; else body.push(row);
      }
      if (t.type === 'inline' && row) row.cells.push(t.content.trim());
    }
    i = j;
    if (!header || clean(header.cells[2] || '') !== '§§') continue;
    glossaryTables++;
    for (const r of body) {
      const ln = r.line;
      const width = rawCells(glines[ln - 1] || '').length;
      if (width !== header.cells.length) {
        advise(gname, `glossary: row has ${width} cells, the header ${header.cells.length} — line ${ln}`);
      }
      const [german = '', rendering = '', cell = ''] = r.cells;
      const listed = [];
      const bad = [];
      for (const item of cell.split(/\s*,\s*/)) {
        const m = ITEM.exec(item);
        if (!m || (m[2] && +m[2] < +m[1])) { bad.push(item || '(empty)'); continue; }
        for (let n = +m[1]; n <= +(m[2] || m[1]); n++) listed.push(String(n).padStart(2, '0'));
      }
      if (bad.length) {
        advise(gname, `glossary: §§ cell "${cell}" has items that are not "§NN" or an ascending range: ${bad.join(' | ')} — line ${ln}`);
      }
      const unknown = listed.filter(n => !byNumber.has(n));
      if (unknown.length) {
        advise(gname, `glossary: §§ cell lists ${unknown.map(n => '§' + n).join(', ')}, which is not an installment — line ${ln}`);
      }
      const alternatives = german.split('/').concat(rendering.split(/[/,;]/)).map(clean).filter(Boolean);
      const missing = listed.filter(n => byNumber.has(n) && !alternatives.some(a => occurs(byNumber.get(n), a)));
      if (missing.length) {
        advise(gname, `glossary: neither "${german}" nor "${rendering}" occurs in ${missing.map(n => '§' + n).join(', ')} — line ${ln}`);
      }
    }
  }
}

if (md && !/^14\./.test(mdVersion || '')) {
  advise('parser', `markdown-it ${mdVersion} is not the pinned major 14; run the documented npx command`);
}

if (md) console.log(`\nmarkdown-it: ${mdFrom}`);
console.log(`${md ? '' : '\n'}abstract check: ${md ? 'markdown-it (precise)' : 'SKIPPED — markdown-it not resolvable (install it, or run beside the science-of-logic repo)'}`);
console.log(`cross-reference check: ${md ? 'markdown-it (rendered headings and prose)' : 'SKIPPED — markdown-it not resolvable'}`);
if (glossaryPath) console.log(`glossary check: ${md ? `markdown-it (${glossaryTables} §§ table(s) in ${path.basename(glossaryPath)})` : 'SKIPPED — markdown-it not resolvable'}`);
if (advisories) console.log(`advisories: ${advisories} line(s) marked ? above — read each; they do not fail the run.`);
if (failures) {
  console.log(`FAIL — ${failures} issue(s) across ${files.length} file(s) in ${path.basename(dir)}/.`);
  process.exit(1);
}
console.log(`PASS — ${files.length} file(s) in ${path.basename(dir)}/ passed all ${md ? '' : 'executed '}mechanical gates${md ? '' : ' (the abstract, cross-reference and glossary checks did NOT run)'}.`);
