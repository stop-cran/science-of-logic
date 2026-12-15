# Reviewing the English synopsis

The question is whether the reader can follow the movement of the argument and see **who
claims what, on what grounds, and with what limits**. Agreement with Hegel is not the test.

- **Writers** use [Attribution and critique](#attribution-and-critique), the [checks](#1--mechanical-gates-must-be-green)
  and the [writing conventions](.github/copilot-instructions.md) before submission.
- **Reviewers** apply the same standard under [Reviewer duties](#reviewer-duties) and return
  the [five-part report](#review-output-format).
- **Coordinators** use [The critique loop](#the-critique-loop) and [Coordinating a round](#coordinating-a-round)
  for both books. The [Russian guide](https://github.com/stop-cran/nauka-logiki/blob/main/REVIEW.md)
  adds the translation standard and its own checks.

## Attribution and critique

Distinguish four judgments. A passage may be right on one and wrong on another.

1. **Text:** what the named author actually says in the cited edition. Read the purpose clause,
   concessions and continuation, not just the most quotable sentence.
2. **Local warrant:** what this argument establishes for that purpose under its assumptions.
   Giving an argument is not yet proving the conclusion; a valid inference need not derive its
   own premises.
3. **Methodological reconstruction:** what we infer from the method. Identify the textual basis
   and supply the missing inference. Calling it *our reading* establishes ownership, not truth.
4. **Critical judgment:** whether the particular verdict meets the criterion invoked. Name and
   defend that criterion, preserve what the argument achieves, and show exactly where it falls short.

**Meet the opponent on his own ground** (*SL* §§1287–1288; §27, III). Reconstruct the strongest
case the position actually makes, neither replacing it with an easier target nor silently
improving it. An immanent criticism must show how the position's own requirements expose its
limit and how the proposed advance retains the earlier achievement. Apply this to Hegel, his
opponents and ourselves. An external historical or scientific objection is legitimate on its
own stated grounds. A reconstruction that changes the grounding of the method must justify
that change, not assume the method survives it intact.

**Follow the inference through changes of scope.** When the opening of the whole *Logic*
becomes a claim about beginnings in general, test a beginning the two claims treat differently.
Look for shifts carried by a pronoun, a qualifier or a repeated word. Marking the shift does
not warrant it. Distinguish entry into a standpoint from its justification and both from the
historical conditions of its emergence. Preserve their connection without substituting one
answer for another. Bound "first", "only" and "nowhere" by the evidence actually examined.

**A category is identified by its work in the argument.** Show the determination lost or the
unsupported inference invited. Ordinary "understanding" need not mean the Understanding.
Check the movement appropriate to the sphere (§06): a fluent account of *passing over* may
misrepresent reflection or development. Verify the order in the *Logic* and indicate deliberate
compressions. A section heading can locate a thesis; it cannot establish it.

**The categorial guardrail is not scientific immunity.** Separate the logical derivation, the
proposed concrete realization and the warrant connecting them. For instance, establishing that
Hegel restricts a realization to organic nature does not establish that his derivation requires
the restriction. Reconstruct his positive reason before testing it; a modern resemblance does
not license extending the category either. See [The Concept in Nature](essays/2026-10-01-the-concept-in-nature.md).

A category does not deduce a physical law or its constants. Conversely, assess concrete claims
about nature, including Hegel's, against the relevant science. An objection to an assumed model
need not refute the theory it purports to represent. Preserve the theory's explanatory achievement
without making it prove a stronger philosophical claim. Test a hypothetical example under its
stated assumptions; distinguish a failed consequence from a further empirical test. A mismatch
does not by itself identify the correct remedy.

## The critique loop

The human **author** sets direction, scope and publication authority. For a manuscript round,
one **writer** drafts and self-checks; independent **reviewers** report on the frozen candidate;
the **coordinator** adjudicates, returns repairs to the writer and checks the integrated result.
Settle English before translating. Review the translation against that exact English text.
Do not start the next piece without the author's authorization.

**Default panel:** three independent whole-file readings of the same revision with the same
brief. Use `synopsis-reviewer-{gpt,claude,gemini}` and the model, effort and context tier in
[the routing settings](.github/copilot/settings.json) (`subagents.agents`); use the Russian
equivalents for translation. Select those settings explicitly for Desktop children: the CLI
file does not configure them. Report unavailable settings rather than silently substituting.
At least one reviewer must use a different model from the writer; retain same-model regression
review where available. Independent readers can disagree about the **same** sentence in a way
that non-overlapping assignments cannot. No vendor has a standing specialty. A cold pass or
external review (such as `synopsis-foundry-review`) requires authorization and is supplemental.

**Stop** when the agreed coverage is complete, applicable gates pass, required source questions
are resolved, no confirmed Blocker, High or Medium remains open and accepted repairs have been
verified. Report missing coverage or evidence explicitly. Do not convene another panel for
taste. A substantive addition to settled prose, even a short gloss or citation, returns to the
panel in context: it may anticipate, duplicate or contradict a later step. Prefer a pointer
to an existing answer over a second explanation.

## Coordinating a round

**Keep one writer.** For substantial work in GitHub Copilot Desktop, use an inspectable child
session for the writer or translator and a separate child for each reviewer. The coordinator
owns decisions and publication, not a competing draft. A child starts without this conversation:
give it the checkout, role, scope, applicable instructions, permitted evidence and a private
destination for its work. Never have two sessions editing the same text.

**Protect independence and evidence.** Name frozen files by path and commit or content hash
(both languages for translation). Preserve the inputs, original reports and cited diffs;
give each revision, comparison or correction a new name. Keep prior suspicions, peer reports
and adjudication out of independent briefs. Judge completion from the saved report and actual
coverage, not a session's idle state or verdict. Resume an interrupted session from documented
coverage. If none survives, restart from the frozen brief or agree a recovery plan; a
continuation is not a fresh reading.

**Adjudicate premises, not votes.** Agreement sets a priority for checking. Read the relevant
edition for an attribution, the argument for a warrant, the corpus for a stylistic precedent.
Check the diagnosis and proposed remedy separately. Record a reason for holding a suggestion
or accepting a repair on different grounds. Give the writer the defect, evidence and what the
repair must preserve, not a prescribed sentence unless the wording itself is at issue.

**Test the repaired argument, not just the diff.** Freeze the result and rerun applicable checks.
Have substantive repairs independently rechecked against their finding IDs, changes and context.
After a repair batch, a fresh session reads the whole piece in order, including transitions,
attribution after objections, conclusions and [summaries elsewhere](#2--consistency--canon-propagation).
The two passes can run on the same stable revision. One fresh reader can do both by recording
the independent reading before seeing the repair brief. Later substantive edits reopen the
affected checks, including any dependent summaries. Verify purely editorial polish directly.
The same standard applies to the coordinator's wording: in §10 a suggested formulation
introduced Becoming too early, and a stylistic edit removed the distinction under discussion.

**Reconcile before publishing.** Decide any English issue raised in Russian review. Apply accepted
changes to English, bring Russian back into line and recheck both affected passages, including
their summaries, glossaries and indexes. Record the outcome even if no English change is needed.
For an authorized bilingual publication, only then push the signed owner commits to each `main`
and verify the remote heads. Merge work branches as needed and retire only this round's integrated
branches; never discard unrelated or unmerged work.

**Learn without accumulating rules.** After substantial work, record what the instructions,
prompts, skills or tools helped catch or let through. Distinguish a missing principle from a
missed check or a one-off mishap. Prefer clarifying one existing rule, removing duplication or
testing a recurring mechanical check over adding a ritual. Bring proposed policy changes to
the author with evidence; check their effect in a later round.

## Bounded facet reviews

With the author's authorization, supplement the panel or recover an unfinished assignment with
the smallest relevant set of model-neutral prompts:
[argument](.github/agents/synopsis-reviewer-argument.agent.md),
[language](.github/agents/synopsis-reviewer-language.agent.md),
[sources](.github/agents/synopsis-reviewer-sources.agent.md) or
[science](.github/agents/synopsis-reviewer-science.agent.md). Use the corresponding profiles
in the Russian checkout for translation.

Name the question, span, available context and gate results for the frozen files. Select a
named member's routing explicitly if recovering that assignment. Retain **at least two
independent whole-file reviews** on the same revision, including cross-model scrutiny of the
writer. Record any gap: several facets are neither a generalist nor several vendors.

After independent reports are saved, the coordinator may introduce the relevant reviewers for
a focused exchange, for example when resolving a pronoun determines whose inference it is.
Give them the concrete question and preserve any changed judgment separately. No routine
message round or consensus is required.

## Local review-value record

Keep one private round record in ignored `.review-observations/`, in the English checkout for
bilingual work; name it in the Russian handoff. Record the baseline, scope and revisions,
sessions and requested versus observed models (unknown if unavailable), coverage and limits.
Keep source records private. Link original findings and severities to decisions and reasons,
distinguishing **accepted**, **applied** and **rechecked** by whom and on which revision.
Keep corrections, regressions and process observations with the round, not in the manuscript.

When judging a review's contribution, compare with the recorded baseline. Separate new accepted
findings from confirmations, already-fixed issues, declined suggestions and unsupported claims.
Count distinct outcomes separately from raw reports. Unknown time or cost is not zero; one round
is not a model ranking.

## Reviewer duties

Review only. Do not edit or stage repository files. Verify the named snapshot; if comparing
with a prior revision, diff the actual inputs, not an assumed `HEAD`. Report missing inputs
or permission limits. Generalists run the gate first, then read the whole piece independently.
Facets use the supplied results and read their assigned span with enough context to resolve
the argument. Flag material concerns beyond the assignment as Questions.

Within your assignment, check every source quotation, including fragments in the abstract,
against the permitted edition under [Verifying a quotation](.github/copilot-instructions.md#verifying-a-quotation)
and [Quotation form](.github/copilot-instructions.md#quotation-form). Distinguish titles and
mentions from quotations. Verify attributed paraphrases in context. Read across every ellipsis:
in §10 the quoted words matched, but the omitted clause supplied the reason the surrounding
sentence claimed to give. A defect demonstrable from the manuscript stands on its own;
a suspicion depending on an unread source is a Question naming the missing evidence.

Save a private report in session artifacts, or return it to the coordinator for preservation
if you lack file access. On long assignments record enough progress to resume without repeating
the review. State what remains unread. Keep initial findings independent of peer reports and
adjudication. A facet or recheck answers only for its scope.

## 1 — Mechanical gates (must be green)

From the checkout root (use `npx.cmd` in Windows PowerShell):

```text
npx -y -p markdown-it@14 node tools/check-synopsis.js
```

Read the parser version and path, results and each `?` advisory. **`SKIPPED` is not a pass**,
even with exit code zero: restore the parser and rerun. A failure blocks the affected text;
identify unrelated baseline failures separately. The optional `.githooks/pre-commit` runs this
checker only, not the mirror audit.

- For §10 onward, it checks emphasis at both ends of the abstract and balanced `<em>` counts,
  not a single uninterrupted span. Roman titles and terms are allowed; long roman gaps prompt
  inspection. It checks consecutive numbered sections and a Coda.
- For numbered installments it checks for LaTeX math forms, rendered README links and selected
  heading references such as `§NN, IV`, `§NN, II.4`, lists and ranges. A heading's existence
  says nothing about its content. The canon denylist scans installments and README.
- Glossary `§§` table warnings flag suspect references, ranges, missing term matches and malformed
  rows for judgment. These checks do not certify essays, quotations, file bytes or translation.
  For bilingual work use the [Russian mirror checks](https://github.com/stop-cran/nauka-logiki/blob/main/REVIEW.md#1--mechanical-gates-must-be-green).

## 2 — Consistency & canon propagation

**Read both directions.** Follow every cross-reference to its passage. Check ordinals,
deferrals and claims about what was established or left open. When a claim changes, run
`npx -y -p markdown-it@14 node tools/list-inbound.js NN` in each affected book. Read each
candidate against the new claim and record coverage. An external author's section number can
look like ours; uncited paraphrases can be missed. Search distinctive old wording too.

Check the abstract, later recaps, Coda, previous forward pointers, essays, README and glossary.
Correct stale reports even when they share no words with the edit. In §10 this exposed a
claim in §06 that the immediate successor preserves its predecessor: Being and Nothing are
preserved in Becoming, not simply Being in Nothing. Recheck the whole amended paragraph,
especially its final verdict. Remove replies to withdrawn claims. Propagate terminology changes
to all affected uses in both books.

## 3 — Fidelity to Hegel

Apply [Attribution and critique](#attribution-and-critique) to the movement as a whole.
After a disputed step, can the reader still tell Hegel's answer from our endorsement?
Does the conclusion claim necessity for a sequence when only its first step was justified?

## 4 — House style

Use [the writing conventions](.github/copilot-instructions.md#house-style). Preserve density
without tangled syntax. **Describe the corpus; do not narrate its repair.** State the actual
qualification, not that an earlier draft was loose. A forward pointer should tell the reader
what remains to be shown.

## Severity rubric

Rate what the reader loses, not how much text the repair takes.

- **Blocker** — false fact or attribution, invalid transition, direct contradiction or failed gate.
- **High** — distorted account of Hegel, premature result, missing categorial guardrail, unreadable
  argument or reference sending the reader to the wrong argument.
- **Medium** — lost terminological distinction, weakened paragraph verdict or material sibling drift.
- **Low** — grammar, idiom, spelling or local polish with a concrete payoff.
- **Optional** — taste. Do not press a preferred synonym.

## Review output format

1. **Verdict** — publishability and blockers within actual coverage; complete, partial, blocked
   or bounded recheck.
2. **Verified checks** — revision, scope, parser receipt, results, advisories read, sources
   actually consulted and limits. Distinguish supplied checks from your own.
3. **Findings** — by severity, stable ID, file and line, *fix* or *hold* with rationale. Show
   the disputed step, criterion and owner, evidence, retained achievement and specific loss
   where relevant. Name the witness and locus for a source claim.
4. **Questions** — missing evidence, unresolved judgments or a proposed rule change and its basis.
5. **Handoff** — identify the report and what remains for the coordinator or writer.

## Case notes

For historical evidence, not current instructions: [earlier rounds, including the mirror audits](https://github.com/stop-cran/science-of-logic/blob/7257ff2979af805c20fcda1ee52db132d1e0aa4f/REVIEW.md#L391-L1019)
and [worked examples of attribution and criticism](https://github.com/stop-cran/science-of-logic/blob/7257ff2979af805c20fcda1ee52db132d1e0aa4f/REVIEW.md#L8-L151).
