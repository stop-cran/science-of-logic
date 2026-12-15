#!/usr/bin/env node
// List what the rest of the corpus says about one installment.
//
// Run:  npx -y -p markdown-it@14 node tools/list-inbound.js NN
//
// After changing what installment NN asserts, every sentence elsewhere that reports it can be
// left stale; phrase-grep cannot find such a report when it shares no wording with the edit
// (REVIEW.md, "A correction ripples to whoever cites the corrected claim"). This prints, for
// the other installments, the essays, and the README, each sentence that cites §NN (including
// "§§NN–MM" ranges and "§§NN, MM" lists) or links NN's file, with file and line. It cannot tell
// whether a report is still true; a reader must check each one against the amended text.
//
// Documents are read with markdown-it, the parser of tools/check-synopsis.js, so paragraphs,
// block quotes, list items, table cells and links are what the renderer produces: a citation
// wrapped across lines is one sentence, a link is any rendered link (inline, reference-style or a
// bare URL, as the gate's linkify renders it; not an image's alt text), and code, HTML comments and reference definitions are not prose.
// The line shown is where the sentence's earliest citation or link starts. A link cites NN when
// its destination resolves to NN's file or names a file "NN-….md" in a synopsis/ or конспект/
// directory (a repository URL, or a broken relative link). A § number directly preceded by a
// known source title, such as "*SL* §86", "*Enc.* §79" or "*Philosophy of Nature*, §250", cites
// that work and is skipped; any other italic before § (a German gloss such as "*Schein*, §20")
// is kept. Add a title to SOURCE_TITLES when a new source is cited by § number. Decimal loci such
// as "§10.2.3" are not installment numbers. It is a candidate list, not a proof of coverage:
// sentence splitting is heuristic and an external § reference may need setting aside by hand.
// Exit 0 after listing; 2 on bad usage or when markdown-it cannot be resolved.

const fs = require('fs');
const path = require('path');

const repo = path.join(__dirname, '..');
const arg = process.argv[2] || '';
const target = /^\d{1,2}$/.test(arg) ? arg.padStart(2, '0') : '';
if (!target) {
  console.error('Usage: npx -y -p markdown-it@14 node tools/list-inbound.js NN   (an installment number, e.g. 27)');
  process.exit(2);
}

// Resolve markdown-it as tools/check-synopsis.js does: the npx-installed package, then a local or
// NODE_PATH install, then the sibling science-of-logic repo.
let MarkdownIt = null;
for (const p of (process.env.PATH || '').split(path.delimiter)
  .filter(d => /node_modules[\\/]\.bin[\\/]?$/.test(d))
  .map(d => path.join(d, '..', 'markdown-it'))
  .concat(['markdown-it', path.join(repo, '..', 'science-of-logic', 'node_modules', 'markdown-it')])) {
  try { MarkdownIt = require(p); break; } catch { /* try next */ }
}
if (!MarkdownIt) {
  console.error('markdown-it is not resolvable. Run:  npx -y -p markdown-it@14 node tools/list-inbound.js NN');
  process.exit(2);
}
const md = new MarkdownIt({ html: true, linkify: true });

const firstDir = names => names.map(d => path.join(repo, d)).find(d => fs.existsSync(d));
const synopsisDir = firstDir(['synopsis', 'конспект']);
const essaysDir = firstDir(['essays', 'очерки']);
if (!synopsisDir) {
  console.error('No synopsis/ or конспект/ directory found.');
  process.exit(2);
}
const ownFile = fs.readdirSync(synopsisDir).find(f => f.startsWith(target + '-') && f.endsWith('.md'));
const ownPath = ownFile ? path.resolve(synopsisDir, ownFile).toLowerCase() : null;

const inputs = [];
for (const f of fs.readdirSync(synopsisDir).filter(f => /^\d{2}-.*\.md$/.test(f) && f !== ownFile).sort()) {
  inputs.push([path.join(path.basename(synopsisDir), f), path.join(synopsisDir, f)]);
}
if (essaysDir) {
  for (const f of fs.readdirSync(essaysDir).filter(f => f.endsWith('.md')).sort()) {
    inputs.push([path.join(path.basename(essaysDir), f), path.join(essaysDir, f)]);
  }
}
if (fs.existsSync(path.join(repo, 'README.md'))) inputs.push(['README.md', path.join(repo, 'README.md')]);

const SOURCE_TITLES = new Set([
  'sl', 'enc.', 'encyclopaedia', 'encyclopedia', 'science of logic', 'philosophy of nature',
  'philosophy of right', 'philosophy of mind', 'phenomenology', 'phenomenology of spirit',
  'monadology', 'critique of judgment', 'critique of pure reason', 'tie', 'epm', 'chemistry 2e',
  'university physics', 'crystallography in a nutshell',
  'нл', 'энц.', 'энциклопедия', 'наука логики', 'науки логики', 'философия природы',
  'философии природы', 'философия права', 'философии права', 'феноменология духа',
  'феноменологии духа', 'эфс', 'монадология',
]);
const titleBefore = /(?:\*([^*\n]{1,60})\*|_([^_\n]{1,60})_),?\s*$/u;
const isSourceTitle = before => {
  const m = titleBefore.exec(before);
  return !!m && SOURCE_TITLES.has((m[1] || m[2]).replace(/[«»"“”]/g, '').trim().toLowerCase());
};

// "§NN", "§§NN–MM", "§NN–§MM", "§§NN, MM, OO": every two-digit number in the group is a citation.
const NUM = '\\d{2}(?![\\d]|\\.\\d)';
const RANGE = `${NUM}(?:\\s*[–—-]\\s*§?${NUM})?`;
const groupRe = new RegExp(`§§?\\s?(${RANGE}(?:(?:\\s*,\\s*(?:and\\s+|и\\s+)?|\\s+(?:and|и)\\s+)§?${RANGE})*)`, 'gu');
const citesTarget = group => {
  for (const m of group.matchAll(/(\d{2})(?!\d)(?:\s*[–—-]\s*§?(\d{2})(?!\d))?/g)) {
    const a = +m[1];
    const b = m[2] ? +m[2] : a;
    if (+target >= Math.min(a, b) && +target <= Math.max(a, b)) return true;
  }
  return false;
};

const ownNameRe = new RegExp(`^${target}-[^/]*\\.md$`, 'iu');
const citesOwn = (href, file) => {
  let d = (href || '').split('#')[0].split('?')[0];
  if (!d) return false;
  try { d = decodeURI(d); } catch { /* keep raw */ }
  const parts = d.split(/[\\/]/);
  if (ownNameRe.test(parts[parts.length - 1]) && /^(synopsis|конспект)$/iu.test(parts[parts.length - 2] || '')) return true;
  if (!ownPath || /^[a-z][a-z0-9+.-]*:/i.test(d)) return false;
  return path.resolve(path.dirname(file), d).toLowerCase() === ownPath;
};

// The visible text of one inline run, with emphasis markers kept (they mark source titles) and
// inline code blanked; records where each source line and each link starts.
const runOf = (inline, firstLine) => {
  let text = '';
  let line = firstLine;
  const lines = [[0, line]];
  const links = [];
  for (const c of inline.children || []) {
    if (c.type === 'text') text += c.content;
    else if (c.type === 'softbreak' || c.type === 'hardbreak') { text += ' '; lines.push([text.length, ++line]); }
    else if (/^(em|strong|s)_(open|close)$/.test(c.type)) text += c.markup;
    else if (c.type === 'code_inline') text += ' '.repeat(c.content.length + 2);
    else if (c.type === 'html_inline') {
      // hidden markup (a comment) still spans its source lines
      for (const nl of c.content.matchAll(/\n/g)) { void nl; text += ' '; lines.push([text.length, ++line]); }
    } else if (c.type === 'link_open') links.push([text.length, c.attrGet('href')]);
    else if (c.type === 'link_close' && links.length && !text.slice(links[links.length - 1][0]).trim()) {
      text += `‹${links[links.length - 1][1]}›`; // a link whose only content is an image
    }
  }
  return { text, links, lineAt: off => lines.filter(([s]) => s <= off).pop()[1] };
};

// Sentence boundaries: end punctuation followed by space and an opening capital, quote or markup,
// but not right after a list-item number ("27. [Title](…)").
const boundary = /(?<=[.!?…])(?<!^\s*\d{1,3}\.)\s+(?=[*_"“«(\[A-ZА-ЯЁ0-9§])/gu;

let count = 0;
for (const [label, file] of inputs) {
  let rowLine = 1;
  for (const t of md.parse(fs.readFileSync(file, 'utf8'), {})) {
    if (t.type === 'tr_open' && t.map) rowLine = t.map[0] + 1;
    if (t.type !== 'inline') continue;
    const run = runOf(t, t.map ? t.map[0] + 1 : rowLine);
    const cuts = [0, ...[...run.text.matchAll(boundary)].map(m => m.index + m[0].length), run.text.length + 1];
    for (let k = 0; k + 1 < cuts.length; k++) {
      const start = cuts[k];
      const end = cuts[k + 1];
      const sentence = run.text.slice(start, end);
      const offsets = run.links.filter(([o, href]) => o >= start && o < end && citesOwn(href, file)).map(([o]) => o);
      for (const m of sentence.matchAll(groupRe)) {
        if (!isSourceTitle(sentence.slice(0, m.index)) && citesTarget(m[1])) offsets.push(start + m.index);
      }
      if (offsets.length) {
        console.log(`${label}:${run.lineAt(Math.min(...offsets))}: ${sentence.trim()}`);
        count++;
      }
    }
  }
}
console.log(`\n${count} sentence(s) cite §${target} outside ${ownFile || 'its own file'}. Check each against the amended text.`);