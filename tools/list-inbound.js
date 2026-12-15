#!/usr/bin/env node
// List what the rest of the corpus says about one installment.
//
// Run:  node tools/list-inbound.js NN
//
// After changing what installment NN asserts, every sentence elsewhere that reports it can be
// left stale; phrase-grep cannot find such a report when it shares no wording with the edit
// (REVIEW.md, "A correction ripples to whoever cites the corrected claim"). This prints, for
// the other installments, the essays, and the README, each sentence that cites §NN (including
// "§§NN–MM" ranges and "§§NN, MM" lists) or links NN's file, with file and line. It cannot tell
// whether a report is still true; a reader must check each one against the amended text.
//
// It is a candidate list, not a proof of coverage. Sentences are read per paragraph (block quotes
// with their ">" removed), so a citation wrapped across lines is still found; the line shown is
// where the sentence's earliest citation or link starts. Links count when the destination of an
// inline link, or of a full, collapsed or shortcut reference ("[t][ref]", "[t][]", "[t]") whose
// definition may put its destination on the next line, resolves to NN's file or names a
// "NN-….md" in a synopsis/ or конспект/ directory (a repository URL, or a broken relative link). A § number
// directly preceded by a known source title, such as "*SL* §86", "*Enc.* §79" or
// "*Philosophy of Nature*, §250", cites that work and is skipped; any other italic before §
// (a German gloss such as "*Schein*, §20") is kept. Add a title to SOURCE_TITLES when a new
// source is cited by § number. Decimal loci such as "§10.2.3" are not installment numbers.
// Exit 0 after listing; 2 on bad usage.

const fs = require('fs');
const path = require('path');

const repo = path.join(__dirname, '..');
const arg = process.argv[2] || '';
const target = /^\d{1,2}$/.test(arg) ? arg.padStart(2, '0') : '';
if (!target) {
  console.error('Usage: node tools/list-inbound.js NN   (an installment number, e.g. 27)');
  process.exit(2);
}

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

// A destination cites NN when it resolves to NN's file, or when it names a file "NN-….md" in a
// synopsis/ or конспект/ directory: an absolute repository URL (including the sibling repo's
// counterpart) or a broken relative link still reports what NN says.
const ownNameRe = new RegExp(`^${target}-[^/]*\\.md$`, 'iu');
const resolvesToOwn = (dest, file) => {
  let d = dest.replace(/^<|>$/g, '').split('#')[0].split('?')[0];
  if (!d) return false;
  try { d = decodeURI(d); } catch { /* keep raw */ }
  const parts = d.split(/[\\/]/);
  if (ownNameRe.test(parts[parts.length - 1]) && /^(synopsis|конспект)$/iu.test(parts[parts.length - 2] || '')) return true;
  if (!ownPath || /^[a-z][a-z0-9+.-]*:/i.test(d)) return false;
  return path.resolve(path.dirname(file), d).toLowerCase() === ownPath;
};
const inlineLinkRe = /\]\(\s*(<[^>]*>|[^)\s]+)(?:\s+(?:"[^"]*"|'[^']*'|\([^)]*\)))?\s*\)/gu;
const refUseRe = /\[([^\]]+)\]\[([^\]]*)\]|\[([^\]]+)\](?![[(:])/gu;
const refDefRe = /^\s{0,3}\[([^\]]+)\]:\s*(<[^>]*>|\S+)?\s*$|^\s{0,3}\[([^\]]+)\]:\s*(<[^>]*>|\S+)\s/u;

// A paragraph is a run of non-blank lines. Headings, table rows, fences and bullet items start a
// new one; an ordered item does so only as "1." or inside a list, as in CommonMark, so a wrapped
// "27." continues the sentence. Block-quote lines are read without their ">" markers.
const paragraphsOf = lines => {
  const out = [];
  let cur = null;
  lines.forEach((raw, i) => {
    const quoted = /^\s*>/.test(raw);
    const line = raw.replace(/^\s*(?:>\s?)+/, '');
    if (!line.trim()) { cur = null; return; }
    const ordered = /^\s*(\d{1,3})[.)]\s/.exec(line);
    const item = /^\s*[-*+]\s/.test(line) || !!ordered;
    const startsNew = !cur || cur.quoted !== quoted || /^\s*(#{1,6}\s|\||```|~~~)/.test(line)
      || /^\s*\|/.test(cur.lines[cur.lines.length - 1].text)
      || (item && (cur.list || /^\s*[-*+]\s/.test(line) || +ordered[1] === 1));
    if (startsNew) {
      cur = { lines: [], quoted, list: item };
      out.push(cur);
    }
    cur.lines.push({ no: i + 1, text: line.trim() });
  });
  return out.map(p => {
    let text = '';
    const starts = [];
    for (const l of p.lines) {
      if (text) text += ' ';
      starts.push([text.length, l.no]);
      text += l.text;
    }
    return { text, lineAt: off => starts.filter(([s]) => s <= off).pop()[1] };
  });
};

// Sentence boundaries: end punctuation followed by space and an opening capital, quote or markup,
// but not right after a list-item number ("27. [Title](…)").
const boundary = /(?<=[.!?…])(?<!^\s*\d{1,3}\.)\s+(?=[*_"“«(\[A-ZА-ЯЁ0-9§])/gu;
const sentencesOf = text => {
  const out = [];
  let start = 0;
  for (const m of text.matchAll(boundary)) {
    out.push([start, text.slice(start, m.index)]);
    start = m.index + m[0].length;
  }
  out.push([start, text.slice(start)]);
  return out;
};

let count = 0;
for (const [label, file] of inputs) {
  const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/);
  const refDefs = new Map();
  lines.forEach((line, i) => {
    const m = refDefRe.exec(line);
    if (!m) return;
    const label = (m[1] || m[3]).trim().toLowerCase();
    const dest = m[2] || m[4] || ((lines[i + 1] || '').trim().split(/\s+/)[0] || '');
    if (dest && !refDefs.has(label)) refDefs.set(label, dest);
  });
  for (const para of paragraphsOf(lines)) {
    for (const [offset, sentence] of sentencesOf(para.text)) {
      if (refDefRe.test(sentence)) continue;
      const offsets = [];
      for (const m of sentence.matchAll(inlineLinkRe)) {
        if (resolvesToOwn(m[1], file)) offsets.push(Math.max(0, sentence.lastIndexOf('[', m.index)));
      }
      for (const m of sentence.matchAll(refUseRe)) {
        const label = m[3] !== undefined ? m[3] : (m[2] || m[1]);
        const dest = refDefs.get(label.trim().toLowerCase());
        if (dest && resolvesToOwn(dest, file)) offsets.push(m.index);
      }
      for (const m of sentence.matchAll(groupRe)) {
        if (!isSourceTitle(sentence.slice(0, m.index)) && citesTarget(m[1])) offsets.push(m.index);
      }
      const at = offsets.length ? Math.min(...offsets) : -1;
      if (at >= 0) {
        console.log(`${label}:${para.lineAt(offset + at)}: ${sentence.trim()}`);
        count++;
      }
    }
  }
}
console.log(`\n${count} sentence(s) cite §${target} outside ${ownFile || 'its own file'}. Check each against the amended text.`);