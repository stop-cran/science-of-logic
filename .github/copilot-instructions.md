# Copilot instructions — *science-of-logic*

This is a method-driven English synopsis of G. W. F. Hegel's *Science of Logic*. Reconstruct
the movement of the categories and its bearing on scientific investigation, not an encyclopedic
paraphrase. Section III proceeds by close readings in `synopsis/NN-*.md`. The Russian book in
the sibling `nauka-logiki` is a line-by-line translation, not a second independent exposition.

## Working together

This is an AI-first writing project under the human author's direction. Prefer GitHub Copilot
Desktop and inspectable child sessions. The [coordinator](../REVIEW.md#coordinating-a-round)
keeps one writer, independent reviewers and one record of decisions across both books.
Follow [the critique loop](../REVIEW.md#the-critique-loop) for manuscript work, including
additions to settled text. Stay within the authorized piece and languages.

Write and review under [Attribution and critique](../REVIEW.md#attribution-and-critique).
Check the relevant siblings before making a claim, but do not take corpus agreement as proof
of what Hegel said. After a change, [check the result and what depends on it](../REVIEW.md#1--mechanical-gates-must-be-green).
An improvement suggested by the translation goes back through English review.

## Verifying a quotation

Use the shared [source-consultation skill](https://github.com/stop-cran/ai-knowledge/blob/main/.github/skills/source-consultation/SKILL.md)
for edition-specific retrieval and preservation. Start with the ignored `.source-workbench.local.json`:
`book_skills_root` identifies the skills checkout, `workbench_root` the workbench and `config`
the CLI's TOML file. The routing JSON is not itself the configuration. If missing, use the
skill's explicit environment bindings or ask; do not scan the home directory, copy the runtime
or revive historical audit scripts. A link does not install the skill.

Check access and transmission permission **before** obtaining or passing evidence. Permission
to review a manuscript does not authorize sending source editions to a hosted reviewer. Do not
use another URL to bypass a local-only restriction. Keep evidence and the separate consultation
judgment in ignored `.source-consultations/`. A confined reviewer reports access limits rather
than widening them.

**Recall is a lead, not a verification.** Before publishing, read the passage in the named
edition, including the argument on both sides. Name the edition and locus actually read in the
consultation record. Distinguish a transcription or OCR from print collation, an editorial
attribution from direct inspection, and a catalogue entry from the work. A search match, a
summary or our own earlier wording cannot certify a quotation.

A failed match proves neither a misquotation nor a corrupt source. Check coverage, decoding,
normalization, edition and surrounding text. If a transcription is suspect, consult a better
witness where permitted; do not silently emend it because a reading looks strange. Leave an
unresolved reading explicit rather than presenting a guess as a quotation.

## House style

- Keep the dense academic register. Resolve genuine ambiguity without smoothing away the
  movement of the argument. Use `**bold**` for key terms and `English (*German*)` for glosses.
- In Section III, follow the `#` title with an italic abstract. Keep key terms bold; a nested
  title or term may render roman. Inspect the rendering, especially at the edges. Use contiguous
  `## I.` through the last numbered section, then `## Coda`. Recurring sections include *Three
  Misreadings, Answered Directly*, *What the Method Did Here — Observations* and *What Comes Next*.
- Use italic plain text for mathematics, not LaTeX. Cite installments as `§NN`. Keep one
  README entry per installment, parallel with the Russian index.

### Quotation form

Quote the cited edition, including punctuation. Miller's "Notion" stays "Notion" even when
our prose says *Concept*. Name another author in the line; cite `§NN` for our own earlier
words. A title or a term mentioned in quotation marks is not thereby a source quotation.

- Bold inside a quotation is our emphasis. Its first letter may change case to fit the host
  sentence; internal capitalization may not. Truncation at the end needs no ellipsis.
- Mark internal omissions with an ellipsis and check **what the omission removes**. Do not
  drop the premise, qualification or antecedent that makes the quotation support the claim.
- The narrow exception is a translator's square-bracketed German gloss in Miller: reproduce
  it in square brackets or omit the gloss silently. To preserve italic German inside the
  brackets use Markdown `\[*Seele*\]` and check the rendering. Our own parenthesized gloss
  belongs **outside** the quotation. Do not silently drop other bracketed material.

### Terminology

Consult [GLOSSARY.md](../GLOSSARY.md) before introducing a term. Prefer established renderings
so the reader can move between the synopsis and the editions: Miller for the *Science of Logic*,
Wallace for the *Encyclopaedia*. Keep settled corpus usage across installments. Prefer Hegel's
own formulation when it states the point; identify our reconstructions as ours.

Add new terms and their `§§` in the same commit. For a departure from the edition or settled
usage, give the edition's word and the reason in the glossary, as for *Concept* rather than
"Notion". A collision, misleading connotation or variation in the edition can justify a
departure; taste cannot. Reconcile discrepancies with the text and keep `ГЛОССАРИЙ.md` parallel.

## Publication

Both books use `main` tracking `origin/main`; do not recreate or push `master`. Publication
belongs to the coordinator within the author's authorization. Stage only intended files,
never build output, source material or private review records.

Keep working files CRLF, UTF-8 without BOM. In this checkout `README.md` is stored as CRLF
in Git, most other text as LF. Check `git ls-files --eol` and the staged diff. For example,
when both files changed:

```text
git -c core.autocrlf=false add -- README.md
git -c core.autocrlf=true add -- REVIEW.md
```

Use absolute paths with .NET file APIs; Windows PowerShell 5.1 redirection is not byte-safe.
GPG-sign (`-S`) as the configured owner, `Roman Konstantinovskiy <stop-cran@list.ru>`.
Use literal `§` for installment references and end the message with
`Co-authored-by: Copilot App <223556219+Copilot@users.noreply.github.com>`.
Verify `git log -1 --pretty="%h %G? %s"` shows `G`.
