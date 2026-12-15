# Review checklist & critique loop — *science-of-logic*

Operational companion to `.github/copilot-instructions.md`. **Single source of truth** for two
roles: the **author** self-checking *before submitting*, and the **`synopsis-reviewer-gpt`**,
**`synopsis-reviewer-claude`**, and **`synopsis-reviewer-gemini`** agents (a three-vendor panel).
Run it every round.

## Attribution and critique

**Reviewer-checked contract; authors self-check it before submission.** Fidelity means accountable
representation, not assent to Hegel's verdict. For a substantive claim about Hegel, his opponents,
or our reconstruction, distinguish:

1. **Text:** what the named author or edition actually says.
2. **Local warrant:** what the argument establishes, under its stated assumptions and for its
   stated purpose.
3. **Methodological reconstruction:** what we infer from Hegel's method, with an explicit owner,
   textual basis, and inferential step. Calling it *our reading* supplies ownership, not proof.
4. **Critical judgment:** whether the particular verdict satisfies the criterion invoked.
   Agreement and disagreement both need grounds; neither is the review's predetermined result.

**Meet the opponent on his own ground.** In *SL* §§1287–1288 Hegel requires refutation to engage
the strength of the position itself, not defeat it through assumptions it can reject; the higher
standpoint must contain the subordinate one. See §27, III. Apply this symmetrically to Hegel, his
opponents, and our synopsis: establish the position's actual commitments and achievement, then test
whether its own requirements expose a limit. Do not replace it with an easier target or silently
improve it into a position its author never held. Merely announcing this procedure does not prove
that Hegel, or we, have performed it.

**A method–system tension must be demonstrated.** Name and ground the methodological criterion,
show how it bears on the particular argument, and specify the content the verdict loses or fails
to justify. Preserve what has actually been established, including concessions. A disagreement in
valuation is not yet an immanent criticism. An external scientific or historical criticism remains
possible, but must name and defend its own standard rather than present it as the opponent's.
Likewise, a reconstruction that changes the method's grounding must justify that change, not treat
the method as an intact recipe detachable from its grounding.

**A textual boundary is not its own methodological warrant.** Distinguish a category's logical
derivation, the author's account of its concrete realization, and the argument connecting them.
Reconstruct the positive reason for a restriction before testing it; a general derivation neither
proves that restriction nor licenses every proposed extension. Conversely, a scientific explanation
can achieve something definite without establishing the author's stronger ontological claim.
Preserve that achievement and state what further determination is still at issue.
**Grounding, 2026-10-01 — add:** the §09/§27 correction properly located the organic/inorganic
boundary in *SL* §§79, 1299, 1788; the author's follow-up exposed the risk of treating that textual
settlement as critical closure. The operative question is whether the subjectivity derived through
reciprocity warrants the exclusive organic realization, not whether Hegel states it or QFT resembles
it. *Enc.* §§216–219 and *Philosophy of Nature* §§247–250 supply his positive case, including the
limits he expressly sets to philosophical deduction. The
[working essay](essays/2026-10-01-the-concept-in-nature.md) preserves the sources and open questions;
it is a case study, not a verdict binding future reviewers.

**Scope belongs to the claim.** Read restrictive purpose clauses and both favourable and hostile
continuations. An exact quotation can still misrepresent the argument. Failure to derive categories
does not by itself invalidate inferences within them; a conditional achievement does not establish
adequacy for that further task. Neither polemical severity nor later scientific productivity settles
this distinction. Do not collapse validity under assumptions, adequacy of proof, and derivation of
the assumptions into one question.

**A change of scope is a claim.** When a passage widens or narrows its subject — the opening of the
whole Logic to beginnings in general, living individuals to the Concept's natural realization —
name both scopes and test the sentence on a case the two treat differently. A pronoun, a
qualifier, or a shared word that carries the narrow claim into the wide one without saying so is
a scope shift. Flag an unmarked change in either direction; even where the change is marked, test
whether the argument warrants the new scope. Report the sentence where the shift happens and the
case that separates the scopes, not only a preferred wording.
**Grounding, 2026-12-15 — add:** in `fad4cc5` §35:39, the question of what can begin a science of
pure thought was followed by “Its content” and “whatever its determinate kind” without marking
the shift to beginnings in general. On repair candidate r1, GPT integration and the Gemini
argument recheck independently identified the remaining shift. `62218ad` marks the widening at
:39 and the return to the opening of the Logic at :45.

**Identify a category by its role, not by a shared word or implementation shape.** First state
the determination or inference the passage actually claims. Ordinary "understanding", Russian
«основание», a document's lifecycle, or a branch in code does not by itself assert a logical
category; nor does every code extraction instantiate Hegel's analogy. To report a category or
translation error, show the distinction lost or the unsupported inference invited in context.
A possible lexical echo alone is not enough. This does not relax the glossary for genuinely
technical uses.

**Test a stipulated example at its stated scope.** Distinguish a failed consequence under its
assumptions from a further requirement worth investigating in an actual application. Do not
require a toy model to implement every production obligation, or exempt it from correctness
within its assumptions. If the missing step is a practical demonstration, identify the assumption,
one concrete observation that would defeat it, and what must be reconsidered. Mark invented
cases as hypothetical. A mismatch alone establishes neither which behaviour is correct nor a
unique remedy.

**Grounding, 2026-12-06 — add/clarify:** the
[extraction-essay revision](essays/2026-04-28-extracting-the-concept.md) (EN `80927dd`, RU `e1da3e6`)
kept legitimate parameters and branches, separated shared rules from caller-specific obligations,
and made a rounding counterexample revise the proposed boundary. Its review also produced
unsupported category diagnoses from ordinary Russian words and demands for production tax
details outside the stipulated case. These checks make claim-scope discipline operational;
they do not turn the essay's illustrative contract into a rule for other domains.

**The categorial guardrail is not scientific immunity.** It limits what a logical category establishes
about a concrete scientific object; it does not license redescribing Hegel's own physical argument as
exclusively logical. Reconstruct the concrete claim and its premises, test the proposed application,
and preserve any scientific achievement without treating it as proof of the category. A criticism of
an assumed explanatory model does not refute a theory whose actual commitments differ from that model.
**Grounding — §19 full review (add/clarify):** the former §19 made the centrifugal-force critique
immune to mechanics, although *SL* §§798–799 predict consequences for orbital motion and deny that
the assumed factors can explain its reversal. The repair retains the empirical concession in §797,
distinguishes the assumed factor-model from Newtonian dynamics, and separately tests the quantitative
inference in §§794–795. Neither logical nor scientific success settles the other question by itself.

For findings of this kind, show **the target passage and scope → criterion, owner, and source →
inferential step and retained achievement → bounded conclusion**. Use the existing Findings or
Questions sections, not an extra gate receipt. State what was checked; an unavailable source or an
unestablished premise is a limit to report, not something a reviewer may certify from memory.

**Distinguish the questions a grounding claim answers.** A way of entering a standpoint is not
by itself its justification; the beginning's grounding in the completed science is not the same
question as the historical conditions under which philosophical thinking arises. Check which
question the passage and its source answer before treating one answer as a substitute for another.
Preserve their connection as well as their distinction: logical presuppositionlessness does not
mean historically unconditioned thinking, nor does the bare logical beginning explain its emergence.
**Grounding, 2026-09-30 — add:** §02's review retained immediate entry by resolve without making it
replace phenomenological justification or completed systematic grounding (*SL* §§93–104); its
historical clarification preserves Hegel's connection of history, system, experience, and the
sciences (*Enc.* §§12–14). Apply the distinction where those questions arise, not as a new
four-stage template that every argument must traverse.

**Worked case — a provisional Question on §27, VIII.** This is a specimen for the existing Questions
section, not the verdict future reviewers must reach:

> **Question — does the depreciation exceed its stated limit?** §27's calculus paragraph contests
> *SL* §1480's verdict: Leibniz's procedure is better "solely in being more methodical on the
> arithmetical side", but "for the rest, they were both equally meaningless". I checked these clauses
> in the supplied Miller transcription, together with the objection that fixed combinations ignore
> the Concept's self-transformation. §62 states that "the result essentially contains that from
> which it results". Our inference is that an exhaustive inventory, combined with stipulated rules
> distinguishing valid from invalid forms, permits checking whether an accepted list omits a
> rule-valid form. Counting combinations alone does not answer that question. This conditional
> achievement does not derive the forms or the rules; Hegel's objection to that sufficiency stands.
> Applying his criterion to this assessment is our reconstruction. It supports the criticism only
> if the "rest" depreciated includes this coverage check, not just the further derivation.
> Does the arithmetical concession already cover the check? That scope premise needs adjudication:
> if it does, this alleged loss is not established. Neither the enumeration's correctness nor
> Leibniz's universal-characteristic programme has been verified here.

**Limits and evolution.** This contract neither proves Hegel's method nor supplies the standards of
every external discipline. Report unresolved questions as such. When a user correction, conflicting
sources, a rule-caused failure, or a new precedent exposes a gap, flag the proposed rule change to the
author in Questions (once per distinct issue); do not silently turn a case verdict into policy.
**Grounding, 2026-09-17 — add/regroup:** *SL* §§62, 1287–1288 and the §27 calculus investigation
(EN `d8da0f6`, RU `b89ce77`) supply the warrant and the observed escapes. Future changes to this
contract should name the source or review escape they address. Independent review also exposed
the residual consensus-as-proof rule below and an example that named, but did not show, its inference.

## The critique loop

1. **Author** drafts/edits an installment, runs the mechanical checker, submits.
2. **Independent panel** — GPT 6.3 Astra, Claude Opus 5.5, and Gemini 4 Carbon — critiques
   the same frozen revision against this file before seeing competing verdicts.
3. **Author** applies genuine fixes *with judgment*, **holds** the rest *with explicit rationale*,
   propagates any canon change to earlier installments, re-runs the checker, and **verifies**.
4. Repeat until a round is **clean**: no Blocker / High / Medium findings and all mechanical
   gates green. **Stop condition:** once a round yields only **Low / Optional single-word polish**,
   the piece is *settled* — don't spin further rounds chasing taste (diminishing returns).
5. Author authorizes → translate in **nauka-logiki** → run the same loop there.

Never batch ahead of the author's authorization.

**Additions to settled prose restart the loop.** A late insertion into an installment that has
already gone clean — a gloss, a citation, a paragraph written to answer one of the author's
questions — is **presumptively broken** and must go through the review panel before it lands.
This is the most reliable defect source the project has: of four additions drafted for §25 in a
single round, one was cut outright and three were substantially rewritten over two further
rounds, and every §25 defect found after the installment first went clean had entered this way.
The characteristic failure is not a false claim but a **collision**: the addition restates a
point the settled text already makes later and better, and the two then disagree about the
*character*, the *cause*, or the *level* of the same move. Three symptoms worth watching for — the
addition asserts something the neighbouring settled line denies (e.g. "already has a content" four
lines after "no content has entered"); it pre-empts a motor the next section supplies; or it routes
a figure *down* the ladder where the settled text routes it *up* (a later §25 draft sent absolutized
chance down into formal necessity, where the section close and the Coda take it up into absolute
necessity). **Prefer cutting to patching**: if the settled text already carries the point, the
addition's only job was to point at it, and a forward reference does that without risk.

**A correct objection does not entail new prose.** The strongest version of this failure is an
addition that is philosophically *right* and still unpublishable, because the objection it answers
was already discharged elsewhere in the installment. Before drafting, search the file for the
answer; if it is there, the whole remedy is one clause pointing at it. Check too that the addition
is not smuggling in a coinage where the settled text already has a bolded term for the same thing —
a term with exactly one corpus occurrence, and that one your own, is the tell.

**Default to three independent reviewers.** Run `synopsis-reviewer-gpt` (**GPT 6.3 Astra**),
`synopsis-reviewer-claude` (**Claude Opus 5.5**), and `synopsis-reviewer-gemini` (**Gemini 4 Carbon**)
on identical whole-file briefs and frozen inputs. Gemini is a standing panel member, not only a
tie-breaker. Each reviewer records its own findings before seeing competing reports or the
coordinator's adjudication. Version changes are named by commit or file hash; do not silently
compare findings on different drafts.
An author-authorized departure from whole-file coverage must follow
[Bounded facet reviews](#bounded-facet-reviews), not silently change a generalist's brief.

The CLI routing is in `.github/copilot/settings.json` under `subagents.agents.<name>`, at `xhigh`
and `long_context` (Gemini 4 Carbon: `high`, its maximum effort). For nested Copilot app sessions, explicitly select the corresponding model,
reasoning effort and context tier at creation; the CLI routing file does not configure those
sessions. Report unavailable models or settings rather than silently substituting. Prefer nested
app sessions to hidden CLI processes for long-running review.

**Run each reviewer as its own child session.** In the Copilot app, create every generalist and
facet with `create_session` as a child of the coordinating session, one reviewer per session and
named for the piece and the reviewer (for example `§NN review — GPT`), rather than as a hidden
CLI subagent. The author can then open each session, watch its progress, and read what it did;
the coordinator can read a quiet reviewer's live `activity` before concluding it has stalled.
A child starts without this conversation, so its kickoff must stand alone: the frozen paths and
hashes, the prompt it follows, the permitted evidence, and the report path, with peer reports
and adjudication left out of an independent brief. Record each session id, the requested model and
the observed one (unknown if unavailable) in the local record, and keep the sessions as evidence
until the round is closed. Resume an interrupted reviewer by messaging the same session so it
continues from the last checkpoint its saved report verifies; if none is verified, record the
missing coverage and restart from the frozen brief or follow the recovery rule under
[Bounded facet reviews](#bounded-facet-reviews). A recheck or continuation by the same session is
not a fresh review; start the sequential integration pass in a fresh session.

**At least one reviewer ≠ author model.** Keep cross-model scrutiny and the same-model regression
check, but do not assign a model a permanent philosophical or stylistic specialty on the evidence
of a few rounds. After fixes, recheck affected findings and run a sequential integration pass over
the amended text. Label bounded rechecks honestly; do not restart three fresh full reviews merely
to pursue Low / Optional polish.

Foundry-served external reviewers (for example DeepSeek or xAI, invoked through
`synopsis-foundry-review`) are **supplemental fresh-vendor passes** and count toward vendor
diversity; triage their findings under the same severity and clean-round stop rules. They do not
replace the default GPT + Claude + Gemini first-review panel unless the author explicitly changes that
round's routing.

## Bounded facet reviews

**Optional, model-neutral, and explicitly scoped.** The default remains three independent
whole-file reviewers. With the author's authorization, use a facet as a supplement or split an
unfinished broad assignment into separate facet sessions. Do not automatically launch all four
facets, assign a vendor a permanent specialty, or infer a provider failure from an unfinished run.
For a recovery replacement, retain at least two independent whole-file reviews on the same
revision, including cross-model scrutiny of the author. Record the changed coverage plan and any
missing generalist; several facet reports are neither a completed generalist review nor extra
independent vendors. If this overlap is unavailable, surface the coverage gap instead of claiming
the normal panel is complete.

Use the smallest relevant set of prompts:

| Facet prompt | Owned question |
|---|---|
| [synopsis-reviewer-argument](.github/agents/synopsis-reviewer-argument.agent.md) | Does the philosophical inference preserve its owner, scope, concessions, and warrant? |
| [synopsis-reviewer-language](.github/agents/synopsis-reviewer-language.agent.md) | Does the English syntax and register convey the intended thought without material ambiguity? |
| [synopsis-reviewer-sources](.github/agents/synopsis-reviewer-sources.agent.md) | Are quotations, paraphrases, editions, and consultation claims accurately distinguished? |
| [synopsis-reviewer-science](.github/agents/synopsis-reviewer-science.agent.md) | Are the scientific claims precise at their stated scope, without confusing scientific and philosophical warrant? |

These prompts have no model pin. When covering a named panel member's assignment, explicitly
select that member's model, effort, and context settings using the routing above; settings keyed
to a generalist's name do not automatically apply to a new facet agent. Record actual routing
when known and disclose unavailable settings. A standalone supplemental facet does not silently
inherit a panel identity.

**Coordinator supplies a bounded packet.** Name the immutable manuscript path and hash (both
EN and RU for translation), the single facet, assigned sections or line ranges, permitted context
and source access, and a private report path. Supply mechanical results for those same hashes;
an installment-only gate does not cover an essay or prove mirror parity. Distinguish inherited
out-of-scope failures from failures in the assigned text. Keep peer reports, prior adjudication,
and private reasoning out of an independent breadth brief. Rechecks instead receive the accepted
finding IDs, exact repairs, new frozen hashes, and the context needed to test them.

**Reviewer execution contract.**

- Remain review-only: do not edit or stage repository files. Save a report in session artifacts.
  Verify input identity; do not substitute a changing working file for the named snapshot.
- Read the assigned span sequentially with enough surrounding argument to resolve antecedents
  and qualifications. A line boundary is not permission to clip the evidence. Route a material
  out-of-facet concern as a Question rather than silently taking on another full review.
- Save coverage, provisional findings, and unresolved Questions early and after each assigned
  section. Record factual progress, not private reasoning. Revisit a candidate only for new
  evidence or a specific unresolved check; do not repeatedly restart the same enumeration.
  If interrupted, the saved report must say what remains unread.
- Check source and transmission permissions before acquiring or passing source evidence. A public
  URL, an available local file, or permission to review a manuscript does not authorize uploading
  its source editions. Do not fetch an alternate copy to bypass a local-only restriction.
  This evidence rule also governs generalists. Use the source-consultation entry point and report
  inaccessible loci; a corpus parallel or string match is not independent contextual verification.
- An unverified source-conditioned suspicion belongs in Questions, with the exact missing
  evidence, not in Findings as an established defect. A separately demonstrable disclosure or
  attribution inconsistency can still be a finding. Do not call OCR consultation print collation,
  edition differences mistranslations, or quotation accuracy proof of philosophical warrant.
  Before saving, sort each finding by its premise: if it depends on what a source says at a locus
  you did not read in the witness named, move it to Questions.
- Use the existing severity rubric and output format. Qualify the verdict by facet and actual
  coverage; distinguish complete, partial, blocked, and bounded-recheck reports. Include stable
  finding IDs, file/line evidence, and a proposed fix or reasoned hold. Do not issue a whole-piece
  publication verdict from one facet or treat missing checks as passes.

**Coordinator closes the seams.** Wait for the independent reports before sharing findings;
preserve their originals, deduplicate against the recorded baseline, and adjudicate rather than
vote-count. Preserve source limits and reasoned holds. Freeze each repair candidate at a new path;
never overwrite a snapshot still cited by a report. Have accepted fixes independently rechecked
at their affected loci, and retain an independent sequential whole-file integration pass across the amended
argument. The integration pass owns what piecewise repairs miss: transitions, ownership, and every
summary of an amended claim — the abstract, the README entry, recaps in later sections and the Coda,
and the inbound reports that `list-inbound.js` lists. In the §27 round (2026-12-15) all three of its
unique findings were such summaries. Record who performed each pass and rerun the applicable mechanical gates. A new
substantive insertion still follows the settled-prose rule. Stop when no confirmed
Blocker/High/Medium remains and accepted repairs are rechecked; do not restart taste rounds.
An unresolved required source check remains an explicit limit, not a clean certification.
Adjudicate a source-conditioned finding on its premise, not on its proposed wording: check the
premise against the permitted witness, and record when an accepted repair rests on grounds other
than the reviewer's.
**Grounding, 2026-12-15 — add:** a §35 report inferred that *SL* §1817 is a single physical
paragraph; the local witness has three. The wording change was accepted for clarity, not on that
premise, and the round record says so.

**Grounding, 2026-12-14 — add/qualify:** in the Concept in Nature translation review, an unfinished
broad Gemini assignment repeatedly revisited candidates across several domains. Four separately
scoped assignments saved argument, language, attribution, and science reports; accepted repairs
then received bounded rechecks, alongside the retained GPT/Claude whole-file reports. This supports
an authorized recovery option and durable reporting, not a diagnosis of the interruption or a
general claim that facets outperform overlapping generalists. Report and source-access limits
remain in the private bilingual record, not in published prompts.

## Local review-value record

After adjudication, keep a small round record in ignored `.review-observations/`, not in the
published synopsis. For a bilingual round, keep one authoritative record in the English checkout
and name that location in the Russian handoff. A read-only reviewer may save its own report in
session artifacts; the coordinator owns the local record and never feeds it into a blind review.

Record the reviewed hashes, language and scope, reviewer/session and actual model when known,
original finding IDs and severities, source evidence, final disposition and rationale, and the
specific edit or editorial decision produced. Separate **new accepted findings**, **independent
confirmation of already-known issues**, **already-fixed findings**, **optional/declined proposals**,
and **incorrect or unsupported findings**. Track report corrections and repair-induced regressions
too. Preserve original reports alongside dated corrections; do not overwrite the evidence.

Compare against the baseline recorded before the additional review, not a reconstructed claim
of novelty. Count deduplicated outcomes, not raw objections or agreement. Record observed time or
cost only when available; unknown is not zero. State limitations and whether fixes are merely
accepted or actually applied and rechecked. One round is not a model ranking.

**Grounding, §33 (2026-12-08).** The additional review found a useful English antecedent correction
and Russian reading difficulties, while its capital-terminology findings overlapped prior work.
Its own report needed a nonexistent quoted sentence withdrawn and quotation counts qualified.
Quotation coverage must distinguish actual source quotations from titles and mention-quotes,
name digital/OCR normalization, and never describe a transcription match as print collation.

## The reviewer panel — what to parallelize, and what not to

Reviewers may be run in parallel, but **whole-file judgment must retain independent overlap**.
Procedural work can be separated; judgment facets are the explicitly authorized supplement or
recovery exception in [Bounded facet reviews](#bounded-facet-reviews), not a new default panel.

**By default, the three generalists receive *identical* whole-file prompts.** This layer is
load-bearing. Its value is not coverage but **adjudicable disagreement**: two reviewers given the
same file and the same instructions, disagreeing about the same line, is the single most productive
event in this project's history. The §22/§25 condition-totality reversal — the most consequential
correction the corpus has had — surfaced exactly this way, from two reviewers contradicting each
other on a line that had already survived two Claude passes and two GPT passes. Replacing all
generalists with complementary facets removes that overlap **by construction**. A recovery plan
must preserve it, including a generalist whose vendor differs from the author model.

**Procedural checks, not extra default reviewers.** The default three generalists retain full scope.
Use direct checks or existing tooling for the following work; add a separate facet agent only
with the author's authorization, not as automatic expansion of the panel:

- **Quotation verifier** — extract *every* quoted span, including fragments inside the abstract,
  and check each verbatim against the primary source. Exhaustive, not sampled. This exists because
  the corpus once shipped a fabricated attribution; a generalist asked to also do everything else
  will sample.
- **Propagation sweeper** — body ↔ abstract ↔ README ↔ the prior installment's forward-pointers,
  plus every claim the new file makes *about* a sibling installment. The characteristic defect is a
  fix applied in the body and not in the abstract or the README.
- **Corpus-lock auditor** — terminology, gloss format, heading skeleton, typography, against the
  established 26 files rather than against taste.

**Faceting is a division of labour, not of authority.** A facet agent reports; it does not
adjudicate. Splits are still settled against the primary source, never by preferring a reviewer.

**Two failure modes the split introduces, and their countermeasures.** First, defects fall in the
**seams** between facets — so the generalists' prompts stay unrestricted, and the seams are their
responsibility. Second, a pure parallel fan-out loses the **regression pass**: in the §26 round the
second reviewer read the file *after* the first reviewer's fixes had landed, verified them verbatim,
and on that basis withdrew eleven of its own candidate findings. Preserve this — after fixes, run
one **sequential whole-file pass** on the amended text.

**Migrate downward whenever possible.** The three facets above are procedural by design, which
means each is a candidate for `tools/check-synopsis.js` and `tools/canon-denylist.json`. An agent
that greps is an expensive grep. Whenever a direct corpus-lock check or an authorized facet pass
catches a recurring mechanical defect, consider a denylist entry and verify that the proposed
pattern produces **zero matches against the already-settled files** before adding it. This does
not require a separate corpus-lock agent in every round.

### The §27 round — the doctrine's first live confirmation, and one correction to it

The §27 panel was the first run under the rules above, and it produced three results worth keeping.

**The duplicated generalists earned their cost.** Two generalists received **byte-identical**
whole-file prompts on different vendors. They converged on two sibling-misdescriptions — §27 had
attributed to §03 the opposite of what §03 says, and had attributed to §06 a warning §06 never
issues — which the propagation facet found independently, giving triple agreement and no need for
adjudication. They then **flatly contradicted each other** on the section handling the sciences:
one cleared it explicitly, in terms ("factually sound and do not overreach"), while the other
returned six blockers in the same paragraphs — a false genealogy for modern logic, an
impossibility claim the text does not support, an overreached cladistics parallel, an
attribution of periodicity to nuclear charge alone, and a claim that the *impotence of nature*
passage was detachable when the next sentences in Miller ground it systematically. Every one was
upheld against the primary source. Had the clearing reviewer run alone, the section would have
shipped. **Coverage would not have caught this; only overlap could.**

**A narrow facet can be weaker than a generalist at its own facet.** The quotation verifier
returned 52 of 54 spans verified and one genuine alteration. The generalist, not assigned to
quotations at all, found four further quotation defects the facet had passed: a dropped
parenthetical inside a quoted sentence, and three German glosses placed inside quotation marks,
one of them a word **not in Miller at all**. The cause is instructive — the facet checked whether
the *words* were Hegel's and
stopped there, while the generalist also checked the punctuation, the brackets, and the silent
elisions. Widen the quotation verifier's brief to include quotation boundaries and editorial
interventions, not merely word identity. This does not weaken the case for facets; it shows a facet
is only as good as the definition of its facet.

**Quotation form has one source.** The current rules, including our bold emphasis and the narrow
exception for Miller's square-bracketed glosses, live in
[Quotation form](.github/copilot-instructions.md#quotation-form). Apply that policy, not a second
definition reconstructed from the historical reports here.

**Check a facet's scope before believing its negative.** The verifier's single NOT FOUND was an
artifact of the page range *the prompt* assigned it: the quoted phrase is verbatim Miller, on a
page the prompt had not listed. A facet's negative finding is a claim about its search space
first and about the corpus second.

**The sequential regression pass is where the round's remaining defects were.** Five reviewers — two
generalists and three facets — had been run and every finding applied. A single sequential pass over
the **amended** file then returned **eight further MAJOR findings, every one of them created by the
repairs themselves**, and none of them visible to any reviewer who read the file before the fixes
landed. They fell into four recurring shapes, and the shapes matter more than the instances:

- **A hedge collides with a concession made elsewhere.** One fix conceded that Hegel does allow the
  three moments to be counted "if one insists"; a paragraph four sections away still said counting
  them was "forbidden outright."
- **A struck formulation survives at a second site.** A sentence deleted from §III for overclaiming —
  "the method can describe itself only when it has a result to describe" — was still standing, word
  for word, in the Coda.
- **A fix re-imports the framing another fix removed.** "Explanation" had just been struck from the
  *Merkmal* passage as the wrong criterion; a repair three paragraphs later reinstated it verbatim
  ("the later one *explains the earlier*, which is what having a principle means").
- **A reversed verdict leaves its old closing sentence standing.** The *impotence of nature* paragraph
  was rewritten to argue the passage is load-bearing, and still ended by calling it "a badly-expressed
  observation."

The common cause is that a batch of edits is applied blind: each edit is written against the text as
it stood *before* the batch, and none of them sees the others. The countermeasure is **mechanical, not
judgmental** — after applying a fix batch, grep the whole file for every formulation the batch deleted
or reversed, and re-read each amended paragraph **to its last sentence**, which is where a reversed
verdict characteristically survives. No gate in `tools/` catches any of this, and no parallel reviewer
can: the defects did not exist when they read. Budget for this pass; it is not a formality.

### The §27 regression rounds — five further results

**Vendor verdicts split, and the minority vendor was right every time.** Round 1: one vendor
returned *not publishable* with two Blockers while two others certified the file clean; every
Blocker held. Round 2, over the amended file, reproduced the split **exactly** — the two
certifying vendors again returned "publishable, no Blockers" on *both* their facets, while the
minority vendor returned "not yet publishable" on both, and all four of its findings were then
verified true against the sibling installments and applied. Round 3 reproduced it a **third**
time: the fast vendor certified "publishable, no Blockers" and its sole Medium asked for
something the paragraph's last sentence already contained, while the minority vendor returned
2 High and 2 Medium — every one of which was verified true and applied. Round 4 reproduced it a
**fourth** time, and more sharply: the fast vendor's generalist facet returned **no findings at
any severity**, while the minority vendor returned 2 High and 1 Medium on the generalist facet
and 2 Medium and 2 Low on style — all seven verified true and applied, and the Medium (a
cross-reference pointing at §VII for a result used only in §VIII) provably so. **Do not vote-count
across vendors.** A majority certification is not evidence; adjudicate every finding against the
siblings and the primary source. The fast, cheap vendor has now four times certified a file
containing real defects, and twice returned findings the text already satisfied.

Round 5 reproduced the split a **fifth** time, with the same polarity: the fast vendor certified
*publishable* on both facets, its generalist again returning **no findings at any severity**, while
the minority vendor returned *not yet publishable* on both. Its leading finding is the sharpest
evidence yet for the rule below. The round-4 fix had rewritten the abstraction argument at `:97` to
locate the defeat in **what abstraction keeps**, expressly denying that the omitted differences
survive — but five paragraphs earlier `:65` still said the abstract universal has content "only by
borrowing it back from what it stripped," which is that denied reading verbatim. The fix had
contradicted a passage it did not touch. That passage *had* been checked against the rewrite in the
same session and cleared as consistent; the author's own re-reading missed it, and only the next
round's outside eye caught it. **An author cannot certify his own fix batch, and neither can the
vendor that has already passed the file.**

Round 6 held the split a **sixth** time and closed the argument. The fast vendor returned
*publishable* on both facets with its fidelity pass reporting **zero findings**, and its three
generalist findings all failed on inspection — one of them proposing a "tighter" citation that
would have relocated *Macht* to a transition later than the one where §26 actually establishes it,
i.e. a correction that would have **introduced** the error it claimed to prevent. The minority
vendor, meanwhile, returned three Mediums that every one verified, two of them in the dominant
class: an **opponent-scope overreach** — the chapter arguing against "the tradition" where its own
coda, its README entry and §09 all name the narrower *school logic*, so that Aristotle and the
scholastics were being charged with the empiricists' doctrine — and a **retrofit ripple** in which
§27's new guardrail ("neither uniform nor ever quite finished", "the Logic does not certify any
such transition") contradicted §03's surviving "the historical pattern is **invariant**", "every
advance in the empirical sciences", and "every successful scientific theory". §03 had *already*
been amended by this installment on a different point, which is precisely why the residue survived:
**a sibling corrected once reads as a sibling checked.** It is not.

Round 7 turned the panel on **§03 itself** — a file amended twice by later installments but never
reviewed on its own — and held the split a **seventh** time, with the first *falsification* of a
certifying verdict. The fast vendor returned *publishable* on both facets; its fidelity pass
reported **zero findings** on the stated premise that the target contains "no direct quotations with
quotation marks present," so that the quotation-integrity check was "vacuously clean." §03 contained
four quoted spans. The premise was checkable and false, and the same vendor affirmatively certified
as "explicitly presented… the guardrails are in place" the very line that proved to be the round's
worst error: "this is precisely the sequence Hegel reconstructs in the Philosophy of Nature," where
the *Philosophy of Nature* proceeds **Mechanics–Physics–Organics** (§04), **mechanism–chemism–
teleology** is *logical* Objectivity (§27), and §03's own list was a third triad. The minority
vendor returned 3 Blockers, 5 Highs, 2 Mediums; **every one verified against the text, and none was
wrong.** Where earlier rounds showed a certification to be *unreliable*, this one shows one resting
on a false statement of fact about the file. That is the end of the argument for vote-counting.

**A narrowing retrofit must be checked against the whole file, not the lines it edited.** Round 6
carried §27's guardrail back into §03 at four lines. Round 7 found the retrofit *defeated three
lines away*: surviving universals — "every actual act of cognition," "the advance of any science,"
"precisely the sequence," "has had to learn the hard way" — simply overrode it. A disclaimer
standing beside an unrestricted assertion does not neutralize it. **Prefer cutting the universal to
adding another qualifier**, and after a narrowing pass grep the file for the quantifiers themselves,
not only for the deleted formulation.

**An early installment is the corpus's weakest point, and the panel has never seen it.** §03 was
written before §16, §17, §26 and §27 existed; each of those later fixed a result §03 had stated
loosely, and §03 kept the loose statement. Its three Blockers were all of this kind — a calculus
claim superseded by §16/§17, a move "beyond reciprocity" that §26 explicitly calls an empty mode of
representing, and a Nature-sequence attribution §04 and §27 jointly refute. **Schedule a regression
round on the early installments as the later ones land**; being cited by a newer file is not being
checked against it.

**The abstract is a propagation site, and it is the one that gets missed.** The scope fix touched
five places; four were found by reading, and the fifth — the installment's own opening abstract —
only by the mandatory grep for the deleted formulation. The abstract restates the whole argument in
a single very long line, so the eye slides over it and `view` truncates it. **Grep it explicitly by
its own text after every substantive change.** This is the third consecutive fix batch in which the
countermeasure grep caught a live residue that re-reading had passed.

Round 8 re-ran the panel on the repaired §03 and held the split an **eighth** time, with a **second
falsified certification** — and this one falsified on a *verification claim* rather than a countable
fact. The fast vendor's fidelity facet returned **zero findings at every severity** and certified
that "every forward/backward claim about §04, §06, §26, §27 [was] verified against the supplied
sibling text." The round's single Blocker was precisely a backward claim about §26. Round 7 showed a
certification resting on a false premise about the file; round 8 shows one resting on a false report
of work performed. The minority vendor raised the Blocker on all three facets independently — which
is **within-vendor correlation, not three confirmations**, and was treated as one finding — and was
**3-for-3** on every externally checkable claim it made.

**A retrofit ripples in both directions, and the countermeasure grep must cover the whole deleted
span.** The round-8 Blocker was manufactured by the round-7 repair. After rewriting §03's causality
paragraph, the grep ran on the *formula that motivated the fix* ("each substance is at once cause
and effect of every other") and cleared the corpus. It did not run on the other distinctive phrases
in the same deleted span — and §26 was quoting two of them verbatim, so that §26 now made a checkably
false statement about §03's text. Two rules follow. First: **when a fix deletes or rewrites a span,
grep every distinctive phrase in the span, not only the one that motivated the fix** — a sibling may
be quoting the part you did not think you were changing. Second: **the ripple runs both ways.** Ask
not only what the edited file quotes, but *who quotes the edited file*; grep the corpus for the
edited installment's own number and read every hit. Applying that rule in round 8 turned up a second
live ripple in §01 that reading had missed. A sibling that cites you is a sibling you can break.

Round 9 re-ran the panel on the twice-repaired §03 and produced a **third** void certification, the
first outright conflict between two facets, and the discovery that the repairs had themselves become
a defect. Nine fixes were accepted across §03 and §04; the minority vendor found all of them.

**Verify the check before declaring a round dead.** Round 9 was diagnosed as having died in flight
because `Get-Process python` returned nothing, and its output was wiped and the round relaunched. The
process is named **`python3.13`**; the check had been wrong for several rounds, and the original run
was very likely healthy and merely slow. Match on a pattern —
`Get-Process | Where-Object { $_.ProcessName -match 'python' }` — and before destroying any output,
read the `.log.out` files and count the reports on disk. A panel that looks dead is usually just
slow. Launch panels **detached**, so that a session teardown can never be what kills them.

**A certification that presupposes access the panel does not have is void, whether or not it happens
to be false.** The fast vendor's fidelity facet returned zero findings and certified that every
direct quotation had been "extracted and compared for verbatim fidelity." No edition of the primary
text is in the panel's context. The minority vendor stated that limit explicitly and **declined to
certify**, which is the correct behaviour. Three consecutive rounds have now produced a failed
certification: round 7 on a false premise about the file, round 8 on a false report of work
performed, round 9 on work that was not possible. Read what a certification claims to have *done*,
and ask whether the panel could have done it.

**A style facet can attack a fidelity repair, and a load-bearing hedge looks like accretion from the
outside.** The fast vendor's style facet proposed restoring, at `:19`, the exact unrestricted
universal that round 8's fidelity findings had forced out — offered as tightening flabby prose.
Before accepting any stylistic proposal, **check the line against the last two rounds' rulings on
it**; a qualification that reads as defensive throat-clearing may be the entire result of a previous
round. Conversely, the same facet was right that §03 asserted its ownership of the reconstruction
three separate times in one paragraph. Both observations are stylistic; only the history
distinguishes them.

**Repairs accrete, and a pile of disclaimers is itself a defect.** Rounds 7 and 8 answered scope
findings by adding qualifications, and by round 9 the paragraph introducing the four procedures
carried three overlapping statements that the reconstruction was the synopsis's own — which reads as
a review response left inside the essay. The standing rule to **prefer cutting a universal to adding
a disclaimer** has a corollary: when disclaimers have already accumulated, consolidate them into one
that carries every limit rather than adding a fourth. The same edit dropped a categorical negative
about Hegel for which no warrant could be found; an unsourced denial is a claim like any other.

**Withdrawing a claim withdraws its rebuttal.** The revision that grounded the script-and-concept
essay in §09, §13 and §29 (`61e795d`, 2026-10-05) cut the May text's ladder of categories, its
"bites first" ordering and its "necessary first stage", and wrote in their place several sentences
denying them — "not a chemical rung to complete a ladder", "not a deduction that these invariants
always decay first", "not a necessary route for every project". A reader meeting the essay fresh
sees answers to an argument that is no longer there, which reads as a review response left inside
the essay. The ordinary installment panel did not have essays in scope (see "The panel cannot see
`essays/`…" below), so its reviews could not catch this pairing. **When a claim is withdrawn, grep
the file for its words and for the negations aimed at it, and recast each rebuttal as a positive
statement of what the text now claims.** Keep a denial only where a live claim or stated question invites the
misreading it blocks, and then once, where it can carry the limit. This completes the rule to
prefer cutting a universal to adding a disclaimer: the cut is unfinished until the disclaimers
written against the universal go too, and the test of a load-bearing hedge is whether its target is
still in the text.

**Withdrawing an endorsement need not withdraw the question.** A reader's question may still
motivate the piece after the essay withdraws an earlier answer. Preserve or restore the attributed
question, without endorsing its premise or inventing its wording. The 2026-12-06 review of
[The Layer and the Clock](essays/2026-06-28-the-layer-and-the-clock.md) recovered the originating
question from the archive: omitting it had obscured why the essay kept answering it.

**A correction ripples to whoever cites the corrected claim, not only to whoever quotes the corrected
words.** §27 established that fixed determinations are not the Understanding's fault but reason's
failure to go on, and §03 was amended to say so. §04 still credited §03 with "the characteristic
product of the Understanding" — a claim §03 now explicitly refuses, in a sentence sharing no
distinctive phrase with anything that had been edited. Phrase-grep cannot find this. **After changing
what an installment asserts, grep the corpus for its number and read what each citation says it
holds.** `npx -y -p markdown-it@14 node tools/list-inbound.js NN` lists the sentences in the other
installments, the essays and the README that cite §NN or link its file, reading each document
with the gate's parser (so wrapped citations, block quotes, table cells and reference-style
links are read as rendered, and code, comments and image alt text are not); read each listed sentence against the amended text
and record in the round record that the list was read. It is a candidate list, not a proof of
coverage: it skips a § number directly after a known source title (*SL*, *Enc.*, …; extend its
`SOURCE_TITLES` when a new source is cited by number), keeps one after a German gloss
(`(*Schein*, §20)`), and may list an external § reference that a reader then sets aside. **Grounding, 2026-12-15:** this rule, grounded
in the same §27/§04 pair, did not stop a later stale report: after §27 came to leave the warrant of
the impotence-of-nature verdict open, §04:120 still said §27 rejects it, and all three §27 panelists
found that as a Blocker. A rule that recurs unfollowed gets a tool.

### Round 10 — §02, with a ripple into §10

**Verify a suspected fabrication before dismissing it.** A reviewer grounded a complaint on §28. The
corpus has twenty-seven installments, and the finding was very nearly rejected as invention — but
§27 does forward-reference a §28 at four places, booking there the residue of a debt it only
half-discharges. The fact was sound; only the proposed remedy was misplaced. **A reference to an
installment not yet written is legitimate in this corpus, and the cheapest check — does the file
exist — is the wrong one.** The disposition that follows is now a standing category of its own:
**accept the fact, reject the remedy.** A reviewer can be right about what is wrong and wrong about
where to repair it, and the two judgements must be taken separately.

**A sibling can contradict itself, and the target inherits the contradiction.** §02 called *Dasein*
the "first concrete category" on §10's authority. §10 says so at :118 — and at :82 says Becoming
"is more concrete than either," then compares *Dasein* only to Being and Nothing, stepping around
Becoming. The defect was never §02's; it was §10 disagreeing with itself, and §02 faithfully
reproducing one side. Repairing the target alone would have preserved the error at its source.
**Checking an installment against its sibling is not enough; the sibling must be checked against
itself.** The fix — *the first concrete determination that stands*, the first result that *remains*
— was written into both files at once.

**A style facet attacked a fidelity repair for the second consecutive round.** One vendor's style
report proposed sharpening the very sentence another had ruled must be cut, and lightening a
qualification another had explicitly filed a Hold to preserve. Neither reviewer could see the
other's report; both were doing their assigned job. This is not vendor error but a structural
property of a facet panel, and it is now predictable rather than surprising. **Check every style
proposal against the last two rounds' rulings on the same line before acting on it.**

**Within-vendor correlation is not confirmation.** One model flagged the same line on all three
facets and the "first concrete" claim on two. That is one finding each, not three and not two. Both
were accepted — but on verification against §10 and against the named-philosopher list, never
because reports agreed. **The panel supplies candidates; the corpus supplies warrants.**

**Detect a file's conventions; do not carry them forward as an assumption.** This corpus was
believed to use typographic apostrophes, and exact-string edits were being defended against a hazard
that does not exist here: a full non-ASCII inventory of §02 returned em dashes, one section sign,
two en dashes and one umlaut — every apostrophe and quotation mark plain ASCII. **Inventory the
non-ASCII codepoints of the file you are about to edit.** It costs one command and it retires a
whole class of imagined risk — while revealing the real one, which is the em dash.

**The mechanical gate does not check that text is *sane*, only that it is well-formed — and a
generated script is a file PowerShell must first decide how to read.** An edit script written as
BOM-less UTF-8 was parsed as the ANSI codepage; every em dash, section sign and umlaut it carried
was double-encoded into the corpus, and the gate returned PASS on all twenty-seven files, because
mojibake is still valid UTF-8. The damage was visible only on re-reading the prose. **After any
scripted edit, re-read the changed lines as text, and audit for the double-encoding signature
(`\u00C2`, `\u00C3`, `\u00E2\u0080`) before staging.** Repair by reinterpretation must be applied
per line and guarded against the replacement character: a line mixing sound and corrupt characters
cannot be reinterpreted wholesale and has to be rebuilt from character codes. **A passing gate is
not evidence that an edit landed correctly; it is evidence of nothing more than what it measures.**

**A detached launcher reports its own sleep, never the panel's completion.** Waiting on the
notification wastes the interval; the interval is where the target file should be read in full, so
that adjudication rests on one's own reading rather than on the panel's account of it.

**A fix can trade one imprecision for another, and the same paragraph can be right to flag
twice.** §27's abstraction argument was flagged by the same vendor in two consecutive rounds for
**opposite** reasons. Round 3 objected that "the product is itself a singular" equivocates on
type and token; the rewrite that removed the equivocation produced "carries over the very content
the operation set out to strip," which round 4 objected to as a straw man — retaining the common
content is precisely what abstraction *intends*. The correct formulation was a **third** thing,
neither of the two errors: what abstraction retains is itself one determinate content among
others, so universality is reached only *in* individual content. **A fix batch is not
self-certifying.** When a fix rewrites an argument rather than correcting a reference, the
rewrite is new text and earns a fresh pass. Re-review after substantive rewrites, and do not
treat a paragraph as settled merely because it was amended in response to a verified finding.

**A reviewer's line citation can be wrong while its finding is right.** Round 3's first High
cited a sibling at lines that are blank. The substance was nonetheless correct, and was
confirmed by grep against the sibling's headings. **Verify the claim, not the coordinates** —
and do not dismiss a finding because its pointer misses.

**A requested facet can fail silently.** Round 3's launcher requested two facets from the
minority vendor; only one report appeared at first, with a zero-byte stderr log — the second
arrived late. Check for *missing outputs*, not only for errors, and re-check before concluding
a facet failed.

**A facet's certification is not evidence of absence.** Round 1's second Blocker — a quotation
headed "Second, to §25" whose backward link was in fact **§26** — was returned by the **style**
facet, and missed by *both* dedicated fidelity facets, one of which had explicitly "verified" the
attribution as correct. Facets of one model are correlated (one finding appeared in three of four
facets from the same vendor), so **multiple facets are not a substitute for another vendor**.
In an explicitly authorized facet round, retain non-fidelity scrutiny; in the default panel,
all three generalists already carry that responsibility without an extra facet agent.

**The dominant defect class is cross-sibling contradiction, not local error.** Every round-2
finding had the same shape: a claim in the new installment contradicted by a sibling's committed
text — "at no point importing an external standard" against §25's recorded limit that *the repair
is the critic's*; "without announcing it" against §23 and §24, which name immanent critique
outright; a placement in §06 in tension with what §27 reports Hegel saying about a **calculus**.
Local prose is comparatively safe; **the sentences that assert what the corpus elsewhere does are
the ones to audit**, and the fix belongs wherever the contradiction is — three of these were
repaired by amending the *sibling*, not the new file.

**Check the round log before acting on a re-flagged finding.** Two round-1 findings had already
been adjudicated in an earlier round and recorded above; reviewers see the rubric, not the
adjudication history, and will raise them again. Read this file's round log first — otherwise a
settled ruling is silently reversed by the next round's "fix".

### Round 11 — §02 again, and a defect that no panel could have seen

The round-10 batch rewrote arguments rather than wording, which by the rule above earns a fresh
panel; round 11 was that panel. Five findings were accepted, six declined. The accepted five are
worth less than the three lessons the round produced about *how the ledger was read*.

**A reviewer's line numbers were right and the author's recollection was wrong.** The previous
round's log recorded that this vendor's citations "run about two low," and the first reflex was to
discount its numbering. A direct read of the file disproved that: the citations were exact. The
standing instruction — verify a cited line against the file before ruling — must be applied
symmetrically. **Treat your own memory of a line number as no more reliable than the reviewer's**,
and never carry a claim about a reviewer's accuracy forward as if it were a property of the vendor.

**A line number is not a stable key for a protection.** "§02:86 is protected" had been carried
over from round 10. It was false in the way that matters: :86 was the one consequence round 10 had
*not* narrowed, and it was the correct target. Protections must be keyed to the **claim or
sentence**, never to its address, because every accepted edit can move the address.

**An unnarrowed sibling in a numbered list is itself evidence.** Round 10 narrowed consequences 2
and 3 and left consequence 1 a bare universal. That asymmetry, noticed only on re-reading,
independently corroborated the reviewer. It is the practical form of the older rule that a
narrowing propagates by claim and not by phrase: after narrowing one member of a list, **read the
others for the same claim in different words.**

**The cited sibling was right and the citing original was wrong.** A propagation was urged from
§02 into §10:39–41. Reading §10 showed it already stated the point correctly — and that it cites
§02 as its source. The error ran the other way. **Never propagate on a reviewer's assertion
without reading the sibling; it may already contain the correction.**

**The panel cannot see `essays/`, and a repaired defect survived there.** The §02 repair removed
an account of the *Phenomenology* as a stripping-away leaving a residue. A bidirectional grep for
the deleted phrases — run across the whole repository, not merely `synopsis/` and `README.md` —
found the same error twice in a tracked essay that cites §02 as its authority. No reviewer could
have caught it: the essays are never in the panel's context. **The grep for deleted phrases is not
a formality after a fidelity repair; it is the only instrument that reaches the unreviewed parts
of the corpus. Run it repository-wide.** The essays are mirrored in Russian too, so such a repair
incurs a translation obligation as well as an English one.

**A style facet attacked a fidelity repair for the third consecutive round.** The proposal would
have restored the universal quantifier that round 10 had deliberately removed, in the name of a
firmer cadence. Declined, as in the two preceding rounds. The pattern is now regular enough to
state as procedure: **check every style proposal against the last two rounds' rulings on the same
claim before weighing its prose merits.** A style facet optimizes the sentence it is shown and
cannot know what the sentence cost.

**"Accept the fact, reject the remedy" was applied three times in one round** — including once
where the proposed rewrite was *more* editorial than the text it replaced, judged by the
reviewer's own stated criterion. The observation and the repair are separate objects and are
separately right or wrong.

**Describe the corpus; do not narrate its repair.** Two vendors independently objected to a clause
that located a qualification by where the exposition would later make it precise. The replacement
states the qualification's **content** instead. This had been settled once before, at §26, on the
same reasoning; two independent confirmations make it standing doctrine. A forward pointer is
legitimate when it is anchored in content and illegitimate when it narrates the document.
`check-synopsis.js` prints common narration phrases as advisories. **Grounding, 2026-12-15:** in the
§27 round the defect recurred twice, in the reviewed text and in the coordinator's repair of it
("a picture this corpus has itself used loosely"), and only a bounded recheck caught the second.

**Prefer the editing tool to a generated script for edits inside a line.** Every edit this round
was made directly, which sidestepped the double-encoding trap entirely and — because each
replacement lay wholly within one line — left every line ending untouched, so the Russian mirror's
1:1 parity survived the round without repair work.

### Round 12 — §10, and the twin a phrase-grep could not find

A regression panel on §10: two vendors across fidelity, generalist and style. Two Blockers, four
Highs and a scatter of smaller findings were accepted; five were declined. One vendor returned
"publishable" on two of the three facets and missed both Blockers.

**"Publishable" is not evidence of absence.** Both vendors read the same file against the same
rubric in the same round. One found two Blockers; the other found none, and said so twice. A clean
report is something a model produced, not a property of the text. **Never let a favourable verdict
retire a facet**, and never count verdicts across vendors.

**A "verified ✓" list can be false, and the vendor's own sibling facet may disprove it.** One
report certified the attribution of "the truth is the whole" as checked and sound; the same
vendor's generalist facet flagged that very sentence. The quotation is at §09:13, and the text
credited it to another installment in another section. **A claim marked verified is still a claim.
Check it like any other** — the more so when a sibling facet disagrees with it.

**A stored primary-text warrant turns a Question into a ruling.** The panel could only *ask*
whether the threefold gloss of *Aufhebung* was Hegel's own; it said as much, and deferred. The
stored quotation — "to sublate has a **twofold** meaning: it means to preserve, to maintain, and
equally it means to cause to cease" — settled it at once: the third face is the word's ordinary
sense of raising up, not Hegel's gloss. **Keep the primary-text warrants in the working set. They
convert the findings a panel cannot close into findings the author can.**

**A file can contradict itself twenty lines apart.** §10 argued conservation at :118 and :130
while calling *Dasein* a "residue" at :110, and set out three distinct modes of transition at :9
while universalizing a single collapse-model at :140. Eleven earlier rounds had read the file
without seeing either, because each read it a passage at a time. **Reading a file against itself,
end to end, is a distinct check** — not a by-product of reading it closely.

**A repaired defect has unpropagated twins. Grep for the claim, not the string.** §10:140 was the
twin, in different words, of the §02:52 over-generalization repaired in round 11. The section
mislabel repaired at six sites in §10 had a seventh in §11:11, reachable only by sweeping the
corpus for the *form* of the error. Conversely, a sweep for the bare word "residue" returned
twenty-three hits across fourteen files, of which twenty were correctly scoped and owed nothing.
**The same phrase is a defect in one place and doctrine in another; judge every hit by its claim.**

**A sweep that propagates nothing is still a result worth logging.** Recording that the
twenty-three hits were examined and that the defect was local spares the next panel from raising
it again and the next author from running the sweep again.

**One edit can discharge two findings.** The §10:130 attribution was reported once as the wrong
installment and once as the wrong section. It was a single error with a single repair.

**Accept the fact, reject the scope.** A High gathered three sentences under one charge of
over-generalization. One was the defect; the other two stated correct doctrine about sublation and
were held. **A finding's evidence and its extent are separately right or wrong** — the companion
to the older rule that an observation and its proposed remedy are separate objects.

**Verify the premise of a systematic-error hypothesis before acting on it.** Six wrong section
labels looked like the residue of an earlier restructuring, which would have made them a migration
to finish rather than slips to correct. One line elsewhere in the same file used the sections
correctly, and disproved it. The repair was the same either way; the entry in this log is not.

**A no-op edit is silent.** An edit whose search text and replacement text are identical reports
success and changes nothing. In a batch of ten it is invisible, and here it dropped a Blocker.
**Re-read the file after a batch; never count the tool's successes.**

### Round 13 — §01, and the discovery that the mirror is wrong rather than merely behind

The first installment had never been regression-reviewed: it was written before the standards
that later rounds established, and it held the densest defect cluster yet found — thirteen
repairs in 108 lines, including a self-contradiction one sentence wide (line 41 said old
metaphysics "assumes that **one** of each pair must simply be true," then immediately: "Hence
the antinomies: with equal cogency **one proves** both"), and a Kantian misattribution inside it
(soul-simplicity is the Second *Paralogism*, not an antinomy; Kant's antinomies are
cosmological only). **Review debt concentrates in the earliest work**, which was written before
the criteria existed to catch it. Sweep oldest-first, not newest-first.

**Spot-check a vendor's *rationale*, not only its "verified ✓" list.** Both facets of one vendor
reached opposite verdicts on the same span; the facet that voted *hold* cited §03:61 as its
warrant, and §03:61 turned out to say nothing of the kind. **Intra-vendor disagreement is
settled by checking the warrant, never by counting facets** — and a citation offered in support
of leaving text alone deserves the same scepticism as one offered in support of changing it.

**A vendor that fails a facet is still worth launching.** One model failed the fidelity facet
twice, and its generalist facet nevertheless produced the round's best find — the line-41
self-contradiction, which all three facets of the other vendor read past. **For an explicitly
authorized facet round, require the requested scope to be covered across the panel, not every
run to succeed**: pair models so that a failed facet leaves no evidence gap. This does not add
facets to the default three-generalist panel.

**Two failure signatures, distinguished.** A `*.failed.txt` of ~220 B with a timing shape like
`807s / 1s / 1s` is an expired token: the first facet consumed the credential's life and the
siblings died instantly. A `*.failed.txt` of ~62 B reading `stopped after N turns without a
contract-valid review`, on a single very long facet whose siblings succeeded, is a contract loop
— the model cannot satisfy that facet's output contract, and relaunching changes nothing. **The
per-run log is failure evidence only when non-empty; zero bytes means "no error *yet*."**

**Line-count parity cannot see within-line drift.** An audit of the Russian mirror found the
line counts intact in every file and the content diverging *inside* lines: guardrails the
English gained in earlier rounds were never mirrored, and in two places the Russian still
asserts precisely what those rounds removed. **A mirror can be wrong while every parity check
passes.** Two complementary audits are needed, and neither suffices alone: a **cross-reference
multiset** per line (catches wrong and missing §NN pointers; blind to length-only loss) and a
**per-line length ratio against the file's median** (catches dropped guardrails; blind to
divergence where the lengths happen to match). Run both; treat any ratio below ~0.6 as a
probable dropped qualification rather than a stylistic compression.

**PowerShell variable names are case-insensitive.** `$a` silently overwrites `$A`; the symptom
surfaces far away as "Cannot index into a null array." Never distinguish two variables by case
alone — and note this makes a whole class of transliterated-parallel-array scripts quietly wrong.

**`initial_wait` is a maximum, not a sleep.** The call returns as soon as the command finishes,
so it cannot be used to pace polling. To actually wait, put `Start-Sleep` *inside* the command.

### Round 14 — repairing the mirror, and what the repair itself revealed

Round 13 diagnosed the Russian mirror as *wrong* rather than behind. Repairing it across §01,
§02, §03, §06, §10, §25 and one essay confirmed the diagnosis at scale and taught four things
the diagnosis could not.

**The severe cases are not omissions but assertions of the corrected error.** In file after
file the mirror did not merely fall short of the English — it published the very claim the
English guardrail had been written to remove. §03:81 kept the textbook ladder «от гипотезы к
**теории**, а от теории — к **закону**» against an English line that says in terms that
theories do not mature into laws. §10:140 promised that «то же упражнение будет повторяться»
against a line whose whole point is that the *form* of the movement does not repeat. §03:113
declared «Диалектический образец безошибочен» where the English says the direction is not a
law. **A stale mirror is not a weaker version of the current text; it is the refuted version,
still in print.**

**Never repair a flagged line by patching its reference.** The audit flags a missing §NN, and
the temptation is to add the pointer. In every case examined the missing pointer was a symptom:
the line was the previous *generation*, and the guardrail it lacked was the reason the pointer
existed. Read the pair; re-translate the line.

**Repair raises the file's own baseline and exposes more.** §03's median ratio rose 0.91 → 0.97
once its truncations were fixed, and two further defects (:81, :101) surfaced that had been
hiding *below* the median a corrupted file had itself depressed. **A median computed over
damaged text understates the damage. Re-run the audit after every repair pass and expect new
findings — the first pass is a lower bound, not an inventory.**

**Check formatting before content when line counts diverge.** The one essay whose line count
disagreed (108 vs 112) had no missing content at all: its Russian numbered list was
blank-line-separated where the English is tight. Four blank lines, not four lost sentences.

Two classes remain invisible to both audits and must be swept by grep: the legacy
«конспект NN» / `synopsis NN` citation form, which matches no `§NN` pattern and barely moves
the ratio; and additions the mirror makes on its own, which inflate the ratio in the *safe*
direction. Every "mirror longer" outlier this round proved benign Russian expansion — but the
one real defect among them was an inserted fourth clause in an emphatic triad, which no audit
would ever have ranked as urgent.




- Review the **current** file, not a remembered one. Prefer a **word-diff against the
  last-reviewed commit**: `git --no-pager diff --word-diff=plain <prev>..HEAD -- <file>` — so
  nothing is judged from a stale snapshot. (This bit us once: a "deviation" note was raised
  against EN text that had already been changed.)
- After the author applies fixes, **re-read** the changed spans and **verify** — don't assume.
- When introducing a **new rendering of a recurring phrase**, check how the **settled siblings**
  already render it (the mirror of retrofit-ripple): e.g. "the claim is categorial" was settled as
  «утверждение … категориальное» in §18, so §19 had to match it, not invent «притязание».
- An optional **cold / no-context reviewer pass** (a reviewer given only the installment, no project
  framing) is worth running once per piece: it reliably catches scholarly-provenance slips, over-reach,
  and false friends that the project-anchored reviewers read past.
- **Independent convergence is a priority signal, not a substitute for grounds.** When reviewers
  independently flag the *same span*, check it promptly against the relevant source or corpus and
  [Attribution and critique](#attribution-and-critique). Fix an established defect; hold an
  unsupported or misconstrued finding with a reason, even if multiple reviewers agree. On §25 both
  independently recommended cutting both edits, each catching a decisive defect the other missed;
  the checked defects, not the agreement alone, warranted the cuts.
- **Adjudicate a reviewer split against the primary source or against the corpus — never by
  preferring a reviewer.**
  When reviewers disagree about what Hegel (or a cited edition) actually says, go read it; one
  fetch usually settles it. When they disagree about **house style**, count the corpus: a §23
  emphasis split was decided by ten instances showing philosopher names bolded on first appearance
  and plain thereafter, which made one reviewer's stated premise simply false. Expect each reviewer
  to be *half* right. On §25 one reviewer had the
  correct Russian section heading and the wrong Spinoza wording while the other had the reverse,
  and the verified answer matched **neither** proposal in full — it also dissolved a mirror-vs-
  citation conflict both had reported as a forced choice. A split is therefore a signal to
  *check*, not to arbitrate. The remedy may also be neither reviewer's: a proposed Russian
  hyphenated calque for *that-it-is* was rejected because its first word is a homonym of an
  interrogative, inverting *Dass-sein* into *Was-sein*.
- **Verify a quotation before an argument leans on it.** Follow
  [Verifying a quotation](.github/copilot-instructions.md#verifying-a-quotation) and
  [Quotation form](.github/copilot-instructions.md#quotation-form), including consultation status.
  A section *heading* can identify what Hegel claims; it does not by itself establish the claim.
- Tier every finding by severity; mark each a **fix** or a **hold (rationale)**.
- You are **review-only**: report; the author edits.

### The Russian panel — §27, four rounds, and what a translation facet actually catches

The first corpus-wide Russian review ran four rounds over the same installment and produced
6, 10, 7 and 6 accepted fixes. **Fix counts do not decay; the *kind* of finding does.** By round
4, three of the five rejections were re-raisings of items already adjudicated with a written
warrant in round 3 — that, and not a falling count, is the signal to stop. Answer a re-raising
by citing the earlier ruling; a repeat without new evidence does not overturn a considered hold.

**Grep before acting on any finding — it cuts both ways.** It confirmed a real governing canon
the reviewer alleged was violated; it confirmed a guardrail formula the reviewer said was
mangled; and it *rejected half* of two otherwise-valid findings, because the noun the reviewer
wanted replaced was the corpus's settled rendering. Accepting those remedies whole would have
broken a canon in the course of fixing a calque. Take the diagnosis, verify the remedy separately.

**Whenever an installment recaps an earlier one, grep that installment for the recapped phrase.**
This produced a defect class of its own: the same Hegel quotation rendered two ways in two
installments, and a two-part procedure named with a different second term than where it was
established. Neither is visible from the English side or from any mechanical gate.

**Reviewers prescribe fixes that are already in the file.** One vendor did this twice in a single
round, and in the same round asked for Russian content that is not in the English at all — a
mirror-breaking request. That vendor has now fabricated in two consecutive rounds on the
translation facet while remaining honest on style; facet-level trust is not vendor-level trust.

**Recurring Russian calque classes**, worth re-checking after every translation: "share" →
«разделять» (want «общий»); "account" as a discourse formula → «отчёт» (want «представление» —
though the idiomatic «дать отчёт о» is legitimate and must not be purged with it); "live case" →
«живой случай»; "gloss" → «глянцевая отделка»; "answered" transferred to the thing answered
*about*; «принципиальный» for "principled". Watch the homograph «уже» (already / narrower) at
clause head. And a translation facet catches what no style facet will: a genuine orthographic
error, and a lowercase English "ones" that was a deliberate return to a capitalized category
named two sentences earlier.

**A reviewer may be right that the Russian reads badly and still be wrong to change it**, when
the English reads the same way by design — a doubled "precise/exactly", a twice-repeated verb.
Check the English before repairing the Russian; the mirror, not Russian euphony, governs.

## What the panel is for — and what it is not for

**The scripts prove the mechanics; you are not the scripts.** `check-synopsis.js` and
`check-mirror.js` already decide structure, emphasis parity, README linkage, denylisted terms,
line counts, and EOL bytes, and they run before every commit. A round spent re-deriving what a
gate has already proven is a round wasted, and the reports that do it crowd out the findings only
a reader can produce.

Two things are worth a reviewer's budget, in this order:

1. **Method and philosophy.** Does the installment get Hegel's *movement* right — does the
   transition it claims actually follow, is the contradiction the real one, is a result claimed
   before it has been earned? Is an attribution correct: Hegel's own claim distinguished from
   Miller's rendering, from a commentator's, from ours? Is a physics or history example true, and
   under the categorial-not-empirical guardrail?
2. **Readability.** Can a serious reader follow the argument at full speed — is the structure
   legible, does each paragraph land its verdict, is a hard sentence hard because the thought is
   hard rather than because the prose is tangled?

Notation, cross-reference arithmetic, and terminological tidiness matter only where they carry
argument: a wrong `§NN` that sends the reader to the wrong proof, a rendering that flattens a
distinction the argument needs. **A finding whose entire content is a preferred synonym is not a
finding.** Before reporting one, say what the reader gains; if the answer is only "it reads
better to me," hold it.

## 1 — Mechanical gates (must be green)

Run from the repo root:

```
npx -y -p markdown-it@14 node tools/check-synopsis.js
```

For every Section III installment (NN ≥ 10) it checks:

- **Abstract renders as a *single outer* `<em>` span** — the house-style trap. A trailing
  `**bold**` term or a stray `*` that drops outside the span is the usual cause. The paragraph
  must open and close inside emphasis with balanced tags. A title or term nested in the italic
  abstract renders roman between spans, which the house style allows, so the check does not prove
  every word is italic; a roman run of more than six words between spans is printed as an advisory
  (a likely stray `*`).
- Section skeleton present: `## I.` … and a `## Coda`.

For every numbered installment it checks:

- **No LaTeX math** (`$…$`, `\(…\)`) — math is italic-plain.
- A **README entry** links the file: a rendered Markdown link, inline or reference-style, to
  `synopsis/NN-….md`. A bare file name, or a link inside an HTML comment or code, does not count,
  and a missing README fails every installment. Without the parser a textual inline-link match is
  used instead.
- **Canon denylist** — locked-terminology violations in `tools/canon-denylist.json` fail
  mechanically (e.g. a stray `ℏ`); the installments **and** the README are scanned.

**Advisories** (`?` lines) do not fail the run; read each and decide. A denylist rule marked
`"advisory": true` flags wording that is usually a defect but can be legitimate in context: the
repair-narration rule matches the corpus or "we" as the subject of a loose, wrong or earlier
wording, and a free-standing "an earlier draft". It is a heuristic: it misses other phrasings and
can flag a sentence about someone else's draft or misreading, so read each hit. The glossary
check reads the glossary with the parser; in each table whose third header cell is `§§` it splits
a row into its German forms and renderings and flags a listed installment in which none occurs as
a whole word (a short inflectional ending allowed), a listed number that is not an installment, a
§§ item that is not `§NN` or an ascending `§NN–§MM`, and a source row whose cell count differs
from the header. Without the parser it prints `glossary check: SKIPPED`. The parser check flags a
`markdown-it` that is not the pinned major 14.

Across **all** numbered installments it also checks **cross-reference loci**: an explicit
`§NN, IV`, `§NN, II.4`, `§NN, II and VIII` or `§NN, III–IV` must name rendered headings that
exist in installment NN, with Roman labels matched literally and fenced code, HTML comments and
inline code ignored on both sides. This needs the same parser as the abstract check. Without it
both checks print `SKIPPED` (the skip alone does not fail the run), so read the receipt: it must show
`abstract check: markdown-it (precise)` and `cross-reference check: markdown-it …`. The documented
`npx -p` command supplies the parser: the checker tries the package npx installed first, then a
local or `NODE_PATH` install, then the sibling repo, and prints the one selected as
`markdown-it: <version> from <path>`. A receipt still showing `SKIPPED` means those gates did
not run; fix the environment and rerun rather than reporting PASS. **Grounding, 2026-12-15:** until
then the checker could not see the package npx installed, because npx sets no `NODE_PATH`; with no
other install resolvable, as in this checkout, the documented command skipped both checks while
printing PASS. The §27 panel ran them only because its kickoff supplied `NODE_PATH`. The check
proves only that the heading exists. It does not check other locators (`§NN`, `§§33, 34`,
`§NN Coda`, the letter in `§04, II.B`) or what the target says: verify those and every claim
about a sibling against the passage.

Don't eyeball anything the script can prove. Wire it to run automatically with a pre-commit hook —
`git config core.hooksPath .githooks` (the committed `.githooks/pre-commit` runs the checker) — or as
a Copilot CLI hook.

**What the checker cannot see.** It proves structure, not prose. Check these by hand every round:

- **Repetition across paragraphs** — the same figure, example, or cross-reference deployed twice
  in one installment. An n-gram sweep over the file catches what re-reading misses. (Beware
  fixed-width context regexes such as `.{130}pat.{130}` — they silently skip matches near line
  boundaries.)
- **An addition that contradicts a later section** — only a reader tracking the argument end to
  end will catch it; see *Additions to settled prose* above.
- **Smuggled canon violations.** Transition language is the recurring one: `§06` assigns
  *Übergehen* to Being, so a phrase like "must take in an *other*" is a category error inside the
  Doctrine of Essence, however natural it reads. When an addition describes a move, name the
  move's kind and check it against `§06`'s typology.
- **EN↔RU divergence** — run the mirror-parity audit documented in the Russian repo's `REVIEW.md`.

## 2 — Consistency & canon propagation

- **Cross-references are accurate.** Verify deferral threads (e.g. §15 → §16 → §17), ordinal
  counts ("the *fourth* appearance of the bad infinite"), and "secured / located / first" claims
  by *reading the cited installments* — not from memory. For the listed forms the gate proves that
  a locus exists; the reviewer proves that it says what is claimed. For each claim *about* a
  sibling, open the cited locus and record the passage, the exact step it establishes, and what it
  leaves open; then compare that with the citing sentence. A heading that exists can still be the
  wrong argument.
  **Grounding, 2026-12-15 — add:** `fad4cc5` cited a nonexistent §01, III (now caught by the
  gate); a §09, IV that exists but concerns the Idea, not the three modes of movement (§06, IV;
  §09, I); and a characterization of §17 that did not match what §17 leaves open — the passage
  into the ratio of powers, not the later threshold of Measure. Only the first is mechanical.
- **Retrofit ripple.** A change here may expose or create an inconsistency in an
  already-committed installment or either README. If so, **propagate the fix backwards** and
  name the file/line. (History: ℏ→h, real-vs-realized, Engels-vs-Hegel attribution,
  отношение-степеней, home/seat→средоточие.)
- **Categorial-not-empirical guardrail** present wherever a natural-science example appears:
  distinguish the logical claim from its scientific application, under
  [Attribution and critique](#attribution-and-critique), not as immunity from scientific assessment.

## 3 — Fidelity to Hegel

- The installment's architecture tracks the corresponding stretch of the *Logic*; deliberate
  compressions are **defensible and flagged**, not silent re-orderings.
- Physics examples are precise *under the guardrail* (e.g. Proust = definite vs Dalton = multiple
  proportions; "at ordinary pressure"; no anachronism asserted as Hegel's own).

## 4 — House style

Defer to `.github/copilot-instructions.md` (don't duplicate): dense register, `**bold**` key
terms, `(*German*)` glosses, `§NN` cross-references, italic-plain math.

## Severity rubric

Severity tracks **what the reader loses**, not how formal the defect is.

- **Blocker** — a factually wrong claim, a misattribution, a transition that does not follow, or
  a passage asserting what another passage denies. Also a red mechanical gate.
- **High** — a fidelity error in the Hegel; a result claimed before it is earned; a missing
  categorial-not-empirical guardrail where physics appears; a passage a competent reader cannot
  follow. A cross-reference is High only when following it lands the reader on the wrong argument.
- **Medium** — terminology drift that costs a distinction; a paragraph that loses its verdict;
  inconsistency with a sibling installment that a reader would notice.
- **Low** — idiom, grammar, spelling, and polish that has an argumentative payoff.
- **Optional** — taste; offer, don't press. Synonym preferences live here or nowhere.

## Review output format

1. **Verdict** — publishable? any blockers?
2. **Verified ✓** — the reviewed revision (commit or file hashes for uncommitted work), full-file
   or changed-span scope, and checks actually run. Label a bounded recheck as such, not as a fresh
   full-file pass; identify who rechecked any edits made after the main panel.
3. **Findings** — grouped by severity, each marked *fix* or *hold (rationale)*. A finding that
   rests on what a source says names the witness and locus actually read; otherwise it is a
   Question.
   Preserve the original finding and the reason for a retraction or severity change. Distinguish
   raw reviewer counts from deduplicated, adjudicated findings.
4. **Questions** — design/judgment calls for the author.
5. **Handoff** — the author applies the agreed fixes; offer to re-review the next iteration.
