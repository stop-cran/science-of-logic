# Copilot instructions — *science-of-logic*

## What this repository is

A long-form **English synopsis of G. W. F. Hegel's *Science of Logic***, written as a
method-driven close reading. The emphasis is Hegel's **method of investigation** and its
contribution to the scientific paradigm and scientific method — not an encyclopedic
paraphrase. Section III proceeds installment by installment in `synopsis/NN-*.md`, each a
focused close reading of one stretch of the *Logic*. The Russian translation lives in the
sibling repository **nauka-logiki** and must mirror this one.

## Branch policy

The GitHub default branch for this repository and its sibling `nauka-logiki` is `main`.
Keep the local primary branch tracking `origin/main`; do not recreate or push `master`.

## Workflow (do not skip or reorder)

1. Write the English installment in `synopsis/`.
2. Submit it for external-agent review; expect **multiple rounds**, often cross-model.
3. Apply feedback **with judgment** (see below); answer the author's philosophical questions.
4. Translate into Russian in the **nauka-logiki** repository.
5. Review the Russian (its own rounds).
6. Commit and push each part, GPG-signed.

The author reviews each piece before authorizing the next — **never batch ahead** without a
check-in.

**Review process.** Authors self-check and reviewers critique against `REVIEW.md` (the checklist,
severity rubric, and critique loop). A review is for **method, philosophy, attribution, and
readability** — the mechanical gates already prove structure, emphasis parity, README filename
entries, the listed `§NN, IV`-style heading loci (when `markdown-it` is available), and line
counts, so don't spend a round re-deriving them, and don't report a finding whose whole
content is a preferred synonym. Run the mechanical gate before submitting:
`npx -y -p markdown-it@14 node tools/check-synopsis.js`. The `synopsis-reviewer-gpt`,
`synopsis-reviewer-claude`, and `synopsis-reviewer-gemini` custom agents in `.github/agents/`
form the default independent panel: **GPT 6.3 Astra, Claude Opus 5.5, and Gemini 4 Carbon**.
Use all three for the first breadth pass on the same frozen revision; use bounded rechecks
after fixes. In the Copilot app, run each reviewer as its own nested child session so the author
can inspect it. Routing and the local review-value record are specified in `REVIEW.md`.
Author-authorized supplements or recovery from an unfinished broad review can use
[Bounded facet reviews](../REVIEW.md#bounded-facet-reviews) and the model-neutral
`synopsis-reviewer-{argument,language,sources,science}` prompts. This is not an automatic
expansion or replacement of the default panel; retain overlapping whole-file judgment.

For authoring as well as review, apply [Attribution and critique](../REVIEW.md#attribution-and-critique).
That is the canonical contract for textual fidelity, methodological reconstruction, and criticism;
do not substitute agreement with Hegel for it.

## Handling review feedback

Apply genuine fixes (idiom, grammar, precision, consistency), but **hold** suggestions that
conflict with fidelity to Hegel or with established house style — **always with an explicit
rationale**. Principled, reasoned holds are preferred over blanket acceptance.

**Additions to settled prose go back through review.** Anything inserted into an installment that
has already gone clean — a gloss, a citation, a paragraph answering one of the author's questions —
is presumptively broken until the review panel has checked it in context. It is this project's single most
reliable defect source, and the typical fault is a *collision* with settled text later in the same
file rather than a false claim. Prefer cutting to patching. See `REVIEW.md`.

**Re-read after a fix batch — the defects no reviewer can see.** Edits in a batch are each written
against the *pre-batch* text and none of them sees the others, so a batch reliably manufactures its
own contradictions: a hedge that collides with a concession made elsewhere, a formulation struck at
one site and left standing at another, a framing removed by one fix and reinstated by the next, a
reversed verdict whose paragraph still ends on the old one. In the §27 round a single sequential pass
over the amended file returned **eight MAJOR findings of exactly these shapes** — after five reviewers
had already been run and applied. After any fix batch: **grep the whole file for every phrase the
batch deleted or reversed**, re-read each amended paragraph to its **last sentence**, then re-run the
checker. See `REVIEW.md`.

**Settle reviewer disagreements against the primary source.** When the panel splits on what Hegel or
a cited edition says, read the text rather than picking a reviewer — each is usually half right.

**Never assert an unverified universal negative.** "Hegel nowhere explains…", "Spinoza never
wrote…", "no such science existed…" — a negative claim over an author's whole corpus cannot be
settled by reading one chapter, and this project has produced **five**, four of them false or
overstated: §27's organism claim and its historical-geology claim; "Hegel nowhere explains the
choice of title" (he explains it twice, in the Foreword and in the Introduction); §26's "Hegel never
announces the fact" (true of the chapter and of the recapitulation that opens the next Doctrine —
unverifiable beyond them); and one the mirror manufactured on its own at §02, where the English
"a formula he **does not use as the name of his method**" was rendered "a formula Hegel **never
used**". **State the claim at the bound you actually checked, and name the bound** — "not in the
chapter, and not in the recapitulation that opens the Doctrine of the Concept". §25's *omnis
determinatio est negatio* paragraph is the model: the negative is asserted and then paid for, with
the letter, the language, the lost autograph and the competing lines of scholarship. **Sweep both
languages** — the mirror can introduce this defect into a line whose original was clean (`нигде не`,
`никогда не`, `не существовал`). A denylist rule was considered and rejected: any regex blunt enough
to catch the bad cases also fires on the verified ones, which must stay green.

**Check the corpus before the claim — it is usually already settled there.** A finished installment
constrains later ones, but remains answerable to the primary text. This round produced **six**
collisions in which a line asserted something the corpus had already decided against:
§09's praxis-grounding presented as Hegel's
own, against §06:33, which flags it as a materialist reconstruction; §05's "no subject who
experiences its contradictions", against §27:23, where the Concept is at work in nature "as blind,
as unaware of itself and unthinking"; §05's law covering "any complex system", against §03:113,
"the direction is not a law"; §05's "precisely Hegel's claim against atomism", against §26:121,
which "validates no emergentist thesis and refutes none"; §05's defective Understanding, against
§27:89, where stopping at fixity is "a subjective impotence of reason"; and §09:66's "passes over into the
Object", against §09:9 seven lines above it — and against *Encyclopaedia* §161, which denies
transition to this sphere outright, and §193, whose heading is *realisation*. **Before writing or
repairing a claim about Hegel, grep the corpus for the sibling paragraph that already governs it**,
and cite that sibling in the line.

The earlier §09/§27 organic–inorganic boundary verdict itself required correction: *SL* §§79,
1299, and 1788 state the distinction in the *Logic*, despite §1298's exclusion of concrete natural
shapes from its subject matter. The repaired paragraphs distinguish Hegel's stated boundary from
a modern challenge to it. Corpus consistency cannot certify an attribution against the source.
Nor does a corrected attribution certify the methodological warrant for that boundary: apply
the canonical distinction in [Attribution and critique](../REVIEW.md#attribution-and-critique).

**When correcting a locus or an attribution, read the whole stretch first.** §27:59 had to be
corrected **twice**: the Kant indictment in "On the Concept in General" does not end where either
earlier reading assumed — Kant is named and rebutted continuously through §1311. A fix written
against the pre-edit sentence instead of against the full passage swaps one false claim for another.

## Verifying a quotation

**Source-tool entry point.** Use the shared `source-consultation` skill in
`book-skills\.github\skills\source-consultation\SKILL.md`
([canonical skill](https://github.com/stop-cran/book-skills/blob/main/.github/skills/source-consultation/SKILL.md)).
First read this book's ignored `.source-workbench.local.json` for the explicit
`book_skills_root`, `workbench_root`, and `config` paths; otherwise ask for those paths
or use explicitly supplied environment bindings documented by the skill. Do not scan
the home directory, copy the runtime, or execute historical chapter-audit scripts.
The routing JSON is not the CLI's TOML configuration. In Copilot CLI, `/add-dir` for the
skill checkout exposes its skills; a link alone does not install them.
Keep evidence and the separate consultation judgment in ignored `.source-consultations/`.
This skill supplies the retrieval/preservation workflow; the attribution and quotation
rules below remain authoritative. A confined reviewer unable to access the checkout
must report that limitation, not silently widen its tool boundary or upload sources.

**Draft from memory; never land from memory.** Recalling a passage is how most quotations here were
first written, and the audit so far vindicates the practice — of the sixteen highest-confidence
mismatches in a corpus-wide sweep, **every one was sound and not one was a misremembered
quotation**. What makes it safe is the second step, which is not optional: before the line lands,
the span is read off the source. A quotation that has only ever been recalled is a draft, however
firm the recall.

**Verify against the text, not against a search engine, a summary, or the corpus.** A phrase that
returns hits is not thereby verified, and a phrase the corpus already contains is only evidence
that we wrote it before.

**Name the consultation status.** A checked editorial note that attributes a claim to another
work is not a direct inspection of that work. Cite the intermediary as the intermediary; a catalogue
record verifies a locator, not an entry's contents. The §28 Kluge lookup exposed this distinction:
a search response claimed to have inspected a scan whose supplied URL returned 404. Its purported
quotation and inspection claim were discarded; the editorial attribution remained usable as such.
In a verification report, name the edition and passage actually read, and distinguish that from
second-hand attribution or an unchecked lead.

**A failed match is not evidence of damage — probe the instrument and the source first, in that
order.** Every quotation in this project that was "corrected" on the strength of a failed lookup
was sound and the lookup was broken. Commit `f21ba3b` stripped two genuine Miller dashes because
the fetcher had silently eaten `&#8212;`; it was reverted in `04a9716`, and a dozen more
installments were queued for the same treatment. In the full sweep, all sixteen top-ranked "defect"
candidates dissolved: eight were the checker's own normalisation gaps, four were corruption in the
online source, three were the synopsis quoting itself, and one was Engels. Likewise a quotation
missing from the corpus may simply never have been fetched — four pages of the *Logic* were absent
for months, and restoring them cleared 102 spans in installment 16 alone.

**The online text is a transcription, and transcriptions are corrupt in places.** marxists.org's own
HTML — not our copy of it — reads `in its own sey`, `the other itse@ again`, `through its on nature`
(all quoted at §19) and `is in imperfect transcending` (§13). In every case the manuscript's reading
is the right one. Hence: **where the source reading is not English, the source is wrong**, and the
printed edition settles it. Never "correct" a sound quotation into a transcription error.

**A quotation that is not Hegel's names whose it is, in the line.** §26's Engels quotation from
*Anti-Dühring* is the model — it was the only thing that distinguished it from a defect. The same
holds when the synopsis quotes **itself**: re-using a formulation from an earlier installment is
legitimate and frequent, but it carries its `§NN`, so a reader never meets our own words dressed
as Hegel's.

## House style

- **Abstract**: the paragraph directly under the `#` title is wrapped in a **single `*…*`
  italic span**, with `**bold**` key terms and `(*German*)` glosses nested inside it.
  (Verify it renders as one `<em>` span before committing.)
- **Section skeleton**: `## I.`–`## N` contiguous Roman-numeral sections (N varies per installment),
  then `## Coda`. Recurring
  sections include *Three Misreadings, Answered Directly*, *What the Method Did Here —
  Observations*, and *What Comes Next*.
- **Math**: italic plain text (e.g. *y = x²*, *a · b = k*, *s ∝ t²*, *h*) — **not** LaTeX
  `$…$`.
- **Cross-references**: cite earlier installments as `§13`, `§16`, etc.

### Quotation form

This is the canonical quotation-form policy for authors, `REVIEW.md`, and every reviewer prompt.
Source checking is governed by [Verifying a quotation](#verifying-a-quotation).

- **Our bold inside quotations is our emphasis**, marking load-bearing words, not a claim about
  emphasis in the source. It is permitted and is not a textual alteration.
- **What counts as an altered quotation.** Apart from the permitted adaptations in this section,
  changes to the cited edition's wording or punctuation are alterations — not only substituted
  words, but added commas, added glosses, and material dropped from the middle without an ellipsis.
  Two specific traps, both of which have reached a draft: Miller writes **"Notion"**, so do not
  substitute our prose's *Concept* for it inside his quotations; and Miller's own German glosses
  are in **square** brackets (`[*Seele*]`, `[*begrifflos*]`, `[*das Eins*]`), so a **parenthesised**
  gloss inside a Miller quotation is ours and wrong. Our prose uses `English (*German*)`; a quotation
  either reproduces Miller's bracket verbatim **or omits it silently, with no ellipsis** — the gloss
  is the translator's interpolation, not Hegel's words, so dropping it removes nothing of the
  sentence. That exception is narrow: it covers **square-bracketed glosses only**, and every other
  omission from the middle of a quotation still needs its ellipsis. Established practice across §11,
  §12, §13, §18, §19 and §27 is to lift the German out of the quotation and give it in our own
  `English (*German*)` form in the lead-in — §13's "*ideal* (*ideell*)" ahead of "The proposition
  that the finite is ideal constitutes idealism" is the model. Unescaped `[*…*]` is safe for the
  checker; `\[` is not.
- **Capitalisation and truncation at the edges of a quotation.** A quotation adapts to its host
  sentence at its **first letter and nowhere else**. Raising a lower-case initial where the
  quotation opens a sentence of ours, or lowering a capital where it is embedded mid-sentence, is
  silent and needs no bracket — established practice throughout. Capitalisation **inside** a
  quotation is a different matter and is always an alteration: promoting a source's *subjective
  concept* to *Subjective Concept* puts our own terminological habit into Hegel's mouth.
  Truncating a quotation at its **end** needs no ellipsis. Omission
  from the **middle** still needs its ellipsis, per the rule above. `sweep2.py` reports the edge
  cases as `CASE-INIT-UP` / `CASE-INIT-DOWN`, which are expected and need no action; `CASE-MID` is
  the defect class. Its one standing false positive is the **mention-quote** — `"Subjective
  Concept"` at §09:31 names our own section title rather than quoting a source, so the checker,
  finding no citation, matches it against the whole corpus and reports a mismatch.

### Other conventions

- Keep the dense, weighty register; do not loosen it for readability unless a sentence is
  genuinely over-literal.
- Scientific illustrations need the **categorial-not-empirical guardrail**: a logical category
  does not deduce a concrete law or its constants. Its scope, including the assessment of Hegel's
  own physical claims, is governed by [Attribution and critique](../REVIEW.md#attribution-and-critique);
  do not turn it into scientific immunity.
- `README.md` carries a one-entry-per-installment index; **keep it parallel with the Russian
  README** (the two are mirrors of each other).
- Terminology has a **single source of truth**: [`GLOSSARY.md`](../GLOSSARY.md) (German → our
  English, with the `§§` where each term is used). Look a term up there before introducing it;
  when introducing a new one, add a row in the same commit. If the corpus and the glossary
  disagree, that is a defect: fix one of them, never leave both. Its Russian mirror is
  `ГЛОССАРИЙ.md`; keep the two parallel as with the READMEs.
- **Default to the established term.** Our prose prefers Hegel's term as the standard English
  editions render it — Miller for the *Science of Logic*, Wallace for the *Encyclopaedia* — so
  that a reader can move between the synopsis and the text without relearning. A word the corpus
  has already settled stays, so that one installment reads like the next; where it differs from
  the edition, `GLOSSARY.md` names the edition's word (the departures from Miller are listed under
  "Where Miller's word is not ours", e.g. *Concept* for "Notion"). A new departure, whether from
  the edition or from a settled word, needs a stated reason, such as a misleading connotation, a
  collision with another term of the corpus, or inconsistency within the edition; record it with
  that reason in `GLOSSARY.md`. Where Hegel states a point in his own words, prefer quoting them
  to a coined paraphrase, and mark our reconstruction as ours. The Russian mirror applies the same
  rule to its canonical editions.

## Environment and tooling (Windows / PowerShell 5.1)

- **`>` and `Out-File` write UTF-16LE.** Never use them to capture binary or to inspect a file's
  encoding — they will invent a BOM that is not there. Capturing `git cat-file blob` this way once
  made every file in this repo appear to be UTF-16 and nearly triggered a needless repo-wide
  re-encoding. Use `& $env:ComSpec /c "git cat-file blob <id> > out.bin"` for byte-exact capture.
- **.NET static calls ignore `Set-Location`.** `[System.IO.File]::ReadAllText("README.md")` resolves
  against the process start directory, not the current one. Always pass absolute paths.
- **`Set-Location` does not persist between tool calls**; each call starts fresh.
- **`npx` is blocked by execution policy** — use `& npx.cmd`. Checker command:
  `Set-Location <repo root>; & npx.cmd -y -p markdown-it@14 node tools/check-synopsis.js`
- **After any `create`/`edit`**, re-normalize to CRLF + UTF-8-no-BOM, then re-run the checker.
- **The `edit` tool has twice duplicated a blank line in `README.md`.** Prefer a PowerShell
  array-splice for that file, and always inspect `git diff` for stray blank lines afterwards.

## Line endings — a repo-specific trap

`core.autocrlf=true`, but the stored blobs are **not uniform**: `README.md` is committed with
**CRLF**, while every `synopsis/*.md`, `REVIEW.md`, and `tools/*` blob is committed with **LF**.
Staging everything the same way therefore produces a spurious whole-file diff on one side or the
other. Stage in two commands:

```
git -c core.autocrlf=false add -- README.md
git -c core.autocrlf=true  add -- REVIEW.md synopsis/ tools/
```

Confirm before committing that `git diff --cached --stat` shows only the lines actually edited. A
79-line diff on `README.md` means the EOL handling was wrong, not that the file changed.

## Commits

- **GPG-sign every commit** (`-S`). Signing program: `C:/Program Files/GnuPG/bin/gpg.exe`.
- Author: `Roman Konstantinovskiy <stop-cran@list.ru>`.
- Append the trailer: `Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>`.
- Stage only `.md` / `README.md`; **do not** stage build artifacts (`node_modules/`,
  `synopsis.html`, `synopsis.pdf`, `build-pdf.js`, etc.).
- Use the literal `§` character in commit messages.
- For multi-paragraph messages, write the temp file **inside `.git/`** (e.g. `.git/COMMIT_MSG_27.txt`)
  so it can never be staged by accident, and delete it after committing.
- Verify after committing: `git log --pretty="%h %G? %s" -1` should show `G` (good signature).
