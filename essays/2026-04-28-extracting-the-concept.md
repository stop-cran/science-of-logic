# Extracting the Concept, Not the Common Part

*A note for friends and colleagues on when shared code deserves a shared abstraction: resemblance starts the inquiry; the rules and differences of the cases must justify the boundary. With software examples and an invitation to argue back.*

---

If you write code with other people, you will eventually find yourself in the conversation that goes like this. Two (or three, or seven) places in the codebase look suspiciously alike. Someone proposes pulling the shared bit out into a helper. Someone else worries that the resulting helper has no clear meaning, that its name is awkward (`utils2.processCommon`, `BaseStuffHandler`), that the parameters keep growing as new callers want slightly different behaviour. Sometimes the result is a helper that nobody loves and that future maintainers struggle to remove. Sometimes the discussion finds a responsibility with its own meaning in the domain, and the shared code acquires a reason to belong together. And sometimes a small, well-defined helper was all that was needed.

The difference is not just a stylistic preference. There is a useful question here that Hegel's *Logic* sharpens through its distinction between **the abstract universal** and **the concrete universal of the Concept**: have we merely selected a shared feature, or understood a principle connecting the differences? The software application is ours. A good design does not become Hegel's Concept merely by getting a domain name, and his Logic does not choose our architecture for us. This note tries to make the comparison earn its keep in a case — with the hope that you'll either nod or push back.

---

## The scene: two ways of "extracting the common part"

Here is the kind of case I mean. Suppose you have, in some order-management codebase:

- `Order.computeTax()` — walks the line items, applies category-specific rates, exempts certain customer classes, returns a `Money` value.
- `Invoice.computeTax()` — walks the line items, applies category-specific rates, exempts certain customer classes, returns a `Money` value.

The two methods look almost identical. You go to extract.

**Path A — extraction by resemblance.** You pull out the syntactically common bits. You produce something like:

```text
TaxUtility.computeFromLines(lines, customerClass, exemptionRules) -> Money
```

It works. The duplication is gone, and that is a real achievement. The function might already express a sound, limited calculation. But resemblance alone has not established that its callers need the same calculation. Trouble appears when differences are admitted without understanding them: an invoice needs a date of supply, an order has only an expected date, and the helper acquires an `isInvoice` branch plus dummy values for whichever parameters do not apply. A parameter is not itself the problem. The problem is that the shared operation no longer has one account of what its inputs mean.

**Path B — extraction by responsibility.** You ask: *what must remain the same, and why do these cases differ?* Suppose our simplified system uses the same rate schedule, exemption rules and rounding convention for order estimates and invoice calculations. An order supplies an expected date; an invoice supplies the recorded date of supply. The shared responsibility is **calculation from specified tax rules and inputs**, not the whole order or invoice. A `TaxCalculation` component takes line amounts and categories, customer tax status, and the applicable date; the callers remain responsible for establishing those inputs and distinguishing an estimate from an invoiced amount. Its contract can require that identical inputs produce the same result under fixed rules and rounding conventions, and that exempt lines contribute zero tax. Those are rules we can explain and test, rather than consequences of the callers' names. If the two workflows actually require different rules, the proposed boundary must change.

Notice what this does *not* require: making `Order` and `Invoice` subclasses of `TaxableTransaction`. They are different documents, not automatically two species of one entity. Nor does it require a class rather than a function: the helper from Path A can become the right implementation once its contract is understood. The gain is a reasoned boundary — shared tax rules can change together without dragging the documents' unrelated lifecycles with them. That boundary earns its keep under these requirements.

A second case. Two services retry network calls with exponential backoff. A shared `RetryUtil.tryWithBackoff(fn, opts)` can be exactly right: it can specify which failures permit another attempt, how delays grow, and when to stop. If the services must also limit the duration of a call or stop sending requests to a failing dependency, the responsibility becomes broader: *resilience policy*. Retry, timeout and circuit breaking answer different aspects of that problem, and a small **policy** abstraction may let the services configure their composition rather than reimplement it. The ordering and interaction of the strategies then need an explicit contract. This is a reason to investigate a richer abstraction, not to build a framework merely because several familiar strategy names can be listed.

A third, cautionary case. Two classes both have an `updatedAt` field and an `updatedBy` field. Someone reaches for `extends TimestampedEntity`. But on inspection, one `updatedAt` records "the last time an admin manually edited this record"; the other records "the last time this event was successfully propagated to subscribers." These are not the same event. The two shared field names do not establish a shared lifecycle. A base class that makes the events obey one update rule would tie unrelated change cycles together. The right move at that level is the *opposite* of extraction: leave the lifecycles separate, perhaps rename the fields. A lower-level timestamp or actor value type could still be useful; that is a different responsibility.

These cases can lead to a shared calculation, a *richer* policy, or a refusal to merge two lifecycles. The concern is familiar from Sandi Metz's account of [the wrong abstraction](https://sandimetz.com/blog/2016/1/20/the-wrong-abstraction); Hegel gives us another way to ask what the proposed unity explains. The thread running through them is: **"what code is shared?" begins the inquiry; "what makes it belong together, and what must stay different?" carries it forward.**

---

## What the Logic sharpens

Hegel criticizes the treatment of universality as merely what several things have in common: the **abstract universal** isolated from its relation to particularity (*Encyclopaedia* §163, first Addition; §164). The synopsis [examines that criticism in detail](../synopsis/27-the-concept-universal-particular-and-singular.md#v-the-universal-free-power-not-the-common-element). It is not a dismissal of [empirical inquiry](../synopsis/01-from-school-logic-to-dialectic.md#3-empiricism), nor a claim that abstraction is useless. In our example, both records have line items: selecting that shared feature is accurate. What it does not establish is why the same tax rule applies, or which differences matter to its application. We have **a content selected by leaving differences aside**, not yet **a principle explaining their connection**. Such an abstraction can be precisely adequate to a limited job; the mistake is to demand that it explain what it has omitted.

Hegel's **concrete universal** makes the stronger demand that particularity belong to the universal's own determination, rather than be supplied as an external collection of cases ([synopsis 27](../synopsis/27-the-concept-universal-particular-and-singular.md#vi-the-particular-a-principle-not-a-merely-external-mark)). A closer comparison for our task is **division** within finite cognition ([synopsis 09](../synopsis/09-doctrine-of-the-concept.md#cognition)): its principle should come from the nature of the object being divided, though finite cognition still starts from given premises (*Encyclopaedia* §230, Addition; §231). Here we distinguish the tax treatment of lines: exempt and taxable lines differ in treatment, and the applicable date can affect the rate. These differences follow from the stipulated rule; the callers supply the facts that make each line a case of it. That dependence on given rules and facts is why finite cognition offers the closer comparison. The argument in Path B supports a limited calculation boundary.

Hegel's account of the syllogism sharpens a question: what warrants the connection between a case and what we infer about it ([synopsis 29](../synopsis/29-the-syllogism-mediation-and-the-threshold-of-objectivity.md#iii-the-first-figure-a-middle-that-does-not-yet-mediate-itself))? Suppose the rule in our toy system taxes a non-exempt line of category A at 20% on its date of supply. This invoice records just such a line, with a net amount of 100; the tax on that line is therefore 20. The **middle term** picks out lines meeting the rule's category, exemption and date conditions: that is why this rate applies to this line. This explains the amount under the given rule; the rule's content and applicability remain premises to establish in the domain.

The [synopsis on Understanding and Reason](../synopsis/03-understanding-and-reason.md#i-two-faculties-or-one-activity-in-two-moments) supplies a further distinction. Hegel distinguishes three sides of one activity: *Understanding* (*Verstand*) fixes determinations; the dialectical or negatively rational side exposes their own undoing; the speculative or positively rational side grasps the positive content of that result (*Encyclopaedia* §§79–82). The latter two are sides of *Reason* (*Vernunft*); the Understanding's precision remains indispensable. Our helper offers a modest comparison: it promises one shared operation, but accommodating incompatible meanings in its inputs undermines that promise. Recognizing this conflict gives a reason to revise the boundary, not merely a cue to invent a better name. A successful repair retains the valid calculation and the callers' distinct obligations while rejecting the helper's conflation of different input meanings. That is the point of comparison with [sublation (*Aufhebung*)](../synopsis/02-with-what-must-science-begin.md#vi-what-this-teaches-the-structure-of-the-dialectical-step): preservation through a determinate correction, not keeping every earlier design choice.

Hegel's unity of theoretical and practical cognition, discussed in [synopsis 09's account of Cognition](../synopsis/09-doctrine-of-the-concept.md#cognition), is a systematic claim, not another name for an edit–test loop. Our narrower comparison is [reciprocal correction](../synopsis/09-doctrine-of-the-concept.md#vi-where-the-doctrine-of-the-concept-lives-in-scientific-practice): understanding directs an intervention, whose difficulties can expose a mistaken understanding. Suppose the proposed extraction agrees with both callers for one line but changes an invoice total containing several small lines. At 20%, two lines of 0.03 yield 0.02 tax if each line's tax is rounded to the nearest cent, but 0.01 if only their combined tax is rounded. Check where each caller rounds. If their required conventions differ, Path B's assumption of one rounding convention fails. One repair is to share the unrounded line-tax calculation, leaving each caller's required rounding and aggregation outside it. Passing tests establish only what they cover. Refactoring preserves observable behaviour; correcting an erroneous business rule is a further change, not something to hide inside it. A clearer structure makes the responsibility available for scrutiny, not finally understood.

---

## A working test: what justifies the extraction?

These three questions ask for checkable evidence from the code and its requirements before extracting.

1. **Do the shared parts mean the same thing, and what gives them a reason to change together?** The tax calculation has a common rule under stated assumptions; the two timestamps record different events. Naming a responsibility helps expose the answer, but `TimestampedEntity` sounds perfectly respectable and can still conceal the wrong grouping.

2. **Can you state the contract and test it separately from the callers?** `TaxCalculation` must apply the agreed rules and rounding convention to the stated inputs; tests should check those rules, including exempt lines, independently of the callers' document names. A retry helper can likewise specify when repetition after an uncertain outcome is safe, alongside an attempt budget, delay schedule and cancellation behaviour. Which guarantees are required depends on the task.

3. **Does the abstraction preserve the differences that matter without acquiring unrelated responsibilities?** In the tax example, the callers establish different dates while sharing the calculation. In the resilience case, retry and circuit breaking need different behaviour and a clear account of their interaction. Judge the distinction by the responsibility it expresses, not by whether its implementation uses a parameter, branch, subtype or composed strategy.

Clear answers support a candidate extraction; they do not settle its cost, stability or scope. Try it against the actual caller obligations and likely changes, keeping the option of a smaller helper or no shared abstraction. If the answers wobble, sit with the code longer — or take the case to a colleague, or to Copilot, and have the argument out before committing.

---

## An invitation to argue with this — and with Copilot

Two requests for the friends and colleagues this is addressed to.

**First, push back.** Copilot, the AI co-author of this synopsis, and I have been working through Hegel's *Logic* and its bearing on scientific and technical practice. Many things in the synopsis will look strange on first reading, and some things may simply be wrong — either because Hegel is wrong, or because we are wrong about Hegel, or because the application to a present-day case (cosmology, software, biology, anything) is forced. *We would rather hear about it.* The synopsis is meant as a working document, not a tablet. If a passage seems obscure or smuggles in an assumption, please say so.

**Second, take a case to Copilot.** Bring a real problem from your own work and ask whether the categorial moves in the synopsis have anything to say about it. The question behind this note came out of a lunchtime argument with colleagues, brought back to the drafting table the next morning. For an extraction, point Copilot to the callers, their requirements and the relevant synopsis passages. Ask it to distinguish shared obligations from caller-specific ones, give evidence for that judgment, look for a case that would defeat the proposed extraction, and compare it with the smallest helper or no extraction. Start with analysis; authorize running checks separately from changing files, with an explicit scope for each. What is needed is a case you actually care about and a willingness to be talked out of your first answer.

The practical lesson we draw is that **the reasons for an abstraction should be available to the people who rely on it**. A colleague or Copilot can supply a useful proposal; those using it should be able to examine its evidence and revise it against the actual work.

If you have a refactoring you are undecided about, a design choice you keep arguing about with your team, a place where extraction by resemblance keeps biting you, or a place where you suspect a shared responsibility but cannot yet justify its boundary — that is exactly the kind of conversation we would like to be having.

---

*See also: the [main README](../README.md) for the full sequence of installments; [synopsis 06 (Orientation to the Logic)](../synopsis/06-logic-orientation.md#ii-the-categories-were-already-at-work) for the distinction between Hegel's grounding and our practical reconstruction; [synopsis 09 (Doctrine of the Concept)](../synopsis/09-doctrine-of-the-concept.md) for the overview; and the closer readings of [the Concept in synopsis 27](../synopsis/27-the-concept-universal-particular-and-singular.md) and [mediation in synopsis 29](../synopsis/29-the-syllogism-mediation-and-the-threshold-of-objectivity.md). For the related problem of keeping automation answerable, see [Hard Core, Soft Shell: Automation That Stays Answerable](2026-05-31-the-script-and-the-concept.md).*
