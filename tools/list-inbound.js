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
// Source citations such as "*SL* §86", "*Enc.* §79" or "*Philosophy of Nature*, §250" are
// skipped: a § number directly preceded by an italic work title cites that work, not the corpus.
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

// "§NN", "§§NN–MM", "§NN–§MM", "§§NN, MM, OO": every two-digit number in the group is a citation.
const NUM = '\\d{2}(?!\\d)';
const RANGE = `${NUM}(?:\\s*[–—-]\\s*§?${NUM})?`;
const groupRe = new RegExp(`§§?(${RANGE}(?:(?:\\s*,\\s*(?:and\\s+|и\\s+)?|\\s+(?:and|и)\\s+)§?${RANGE})*)`, 'gu');
const citesTarget = group => {
  for (const m of group.matchAll(new RegExp(`(\\d{2})(?!\\d)(?:\\s*[–—-]\\s*§?(\\d{2})(?!\\d))?`, 'g'))) {
    const a = +m[1];
    const b = m[2] ? +m[2] : a;
    if (+target >= Math.min(a, b) && +target <= Math.max(a, b)) return true;
  }
  return false;
};
const sourceTitleBefore = /\*[^*\n]{1,60}\*,?\s*$/u;
const linkRe = new RegExp(`\\]\\((?:[^)]*/)?${target}-[^)]*\\.md(?:#[^)]*)?\\)`, 'u');

// Sentence boundaries: end punctuation followed by space and an opening capital, quote or markup.
const sentencesOf = line => line.split(/(?<=[.!?…])\s+(?=[*_"“«(\[A-ZА-ЯЁ0-9§])/u);

let count = 0;
for (const [label, file] of inputs) {
  fs.readFileSync(file, 'utf8').split(/\r?\n/).forEach((line, i) => {
    for (const sentence of sentencesOf(line)) {
      let hit = linkRe.test(sentence);
      if (!hit) {
        for (const m of sentence.matchAll(groupRe)) {
          if (sourceTitleBefore.test(sentence.slice(0, m.index))) continue;
          if (citesTarget(m[1])) { hit = true; break; }
        }
      }
      if (hit) {
        const text = sentence.trim();
        console.log(`${label}:${i + 1}: ${text.length > 600 ? text.slice(0, 597) + '...' : text}`);
        count++;
      }
    }
  });
}
console.log(`\n${count} sentence(s) cite §${target} outside ${ownFile || 'its own file'}. Check each against the amended text.`);
