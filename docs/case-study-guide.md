# Case study guide

What every case study covers, and how to write one by voice. Each point maps to a field in the case study template
(`src/components/case-study-template/types.ts`), so the answers can be dropped straight into a content file.

## What every case study covers

### 1. At a glance (the Summary)
A reader who stops here should still know what you did.
- **The problem** in two sentences: who had it, and what it cost them.
- **What you did**: three bullets of specific actions, not responsibilities.
- **What you learnt**: one honest takeaway.
- **Headline**: one sentence on what changed, and for whom.

### 2. Role and ownership
- Your title on the project, and what you led (design end to end, one surface, the system, the research?).
- What you owned and were accountable for, versus what you contributed to.
- When you joined the project, and when you left it (e.g. "from mid-project to launch").
- Whether your role changed during the project (e.g. from research into leading delivery).
- What was **not** your work, such as screens another designer made. Say so plainly, and label any illustration of it.
- Anything you did beyond design: engineering, data, enablement, mentoring.

### 3. Partners
- Who you worked with, by function and team (Product, Engineering, People Science, Data Science, Research, Marketing, Support).
- What each partner gave you, and what you gave them.
- Any partnership that changed the outcome (e.g. working with a security team to unblock real data).

### 4. When
- Start and end dates, and the shipped or launch date.
- Phases, if the project had them (discover, direction, prototype, test, ship).
- The scale of the team and company at the time, if it matters (e.g. design grew from 10 to 30 people).

### 4a. Confidentiality (near the top, if it applies)
- What was changed or rebuilt, and why (e.g. "rebuilt from my Figma files, details changed").
- What you can walk through live in an interview but can't share.

### 5. Context and problem
- The situation before the work: the customer problem and the business problem.
- Why it mattered now: strategy, market, a customer signal.
- Strategic priorities it supported.
- How you framed or reframed the problem. A reframe is often the most interesting decision.
- How success was defined, before you knew the result.
- The surprising part, if there is one (e.g. "the AI was the easy part"). It gives the case study its angle.

### 6. Research behind the work
- Methods: interviews, usage data, support or feedback themes, concept testing, benchmarks, People Science research.
- Who you spoke to or studied (roles, sample size), and who ran it versus what you did yourself.
- The two or three findings that shaped the work, and what each changed.
- A real customer quote that shows the insight.
- Discovery that continued after build began, and what it changed.

### 7. Process (optional)
- A short line of phases, with one phrase on what happened in each.
- Where you worked in code or prototypes rather than static design, and why.

### 7a. Design principles (optional)
- Three to five principles that guided the work, each in a few words, and what each meant in practice.
- Which principle settled which decision.

### 8. Key decisions
For each one (three to five is plenty):
- **The call**: what you decided.
- **The tension**: what pulled the other way (time, engineering cost, customer need, a stakeholder).
- **Why**: the reasoning, and the evidence behind it.
- Who disagreed, and how it got resolved.

### 9. Trade-offs (optional)
- The options you weighed, what you chose, and what you gave up on purpose.
- What you'd have built with more time or budget.

### 10. UI components (optional)
- The key pieces of the interface, what each does, and its states (e.g. one component, eight states).
- Its anatomy: each part, its size, and the rule behind it.
- Do and don't usage rules, and the values from the design system.
- Which design system parts you reused, and what you added or contributed back.
- A live embed, prototype or annotated image of each.
- How the components work for different data, or for an AI agent as well as a person.

### 11. Challenges and risks
- The hard parts: what broke, what testing surfaced, what was politically or technically difficult.
- The risks you fixed before release, each with what could have gone wrong (e.g. silent data loss, nothing for engineering to build).
- Edge cases: which you decided, which stayed open, and why.
- What you did about each, and what it cost.

### 12. Outcome
- What shipped, and when.
- Measured results with their baseline (e.g. "CSAT from 47%", "+4% conversion in sales calls that used it").
- If you can't measure it yet, say what you'll measure and when. Don't claim a result you don't have.
- Customer reaction, business reaction, and anything that changed because of the work (a team, a roadmap, an investment).
- A worry you had and whether it came true (e.g. "we feared admins wouldn't switch it on"), with what the data showed.
- Say when a number is from before launch (e.g. testing) and when it is from after.

### 13. Reflection and what I'd do differently
- The biggest shift in your thinking.
- Two or three specific things you'd change, with why.
- What you'd tell someone starting similar work.
- What you'd do next.

### 14. Enablement and impact beyond the feature (optional)
- Tools, frameworks, talks or practices you created that other people still use.
- How you raised the quality of other people's work.

### 15. Artefacts and credit (optional)
- Working files behind the case study: personas, service blueprints, interaction maps and flows, state and anatomy specs, journey maps, frameworks, repositories.
- A one-line caption for each: what it shows and who it's for.
- Whether the prototype is built from the shipped design, and how it differs.
- Anything confidential: what was changed, and what you can show in an interview instead.
- The people who made it possible.

### 16. Tools and way of working (optional)
- Where you prototyped (code, Figma, an AI tool) and what that showed you that a static frame hides.
- How you handed over to engineering (specs, state maps, prototypes).

### How the page is built (from the recordings)
- A **Summary** that holds the problem, what you owned, what you did and what you learnt, with a **Deep dive** for everyone else.
- Section headings written as claims, not labels (e.g. "Would admins risk it?", "Five risks to fix first").
- A clickable prototype near the top, with a note on how it differs from the shipped design.
- A small evidence block per claim: a before/after bar, a three-up reasons card, or a numbered list with tags.
- Artefact cards at the end, then links to the next project.

## Writing it by voice

Answer out loud, in whatever order the story comes. Rambling is fine; the synthesis step tidies it up.

**How a session works**
1. Name the project and the template file to fill in.
2. I ask for one section at a time, in the order below, with three to five short questions each.
3. You answer by voice. I turn it into that section's fields, in your first-person voice, and read it back.
4. You correct anything that's wrong or missing. Then we move on.
5. At the end I list every `[placeholder]` still open, so nothing gets published unfinished.

**Rules I follow when synthesising**
- First person, plain language, specific over general.
- I keep your numbers, names and quotes exactly. I never invent a metric, date, partner or quote.
- Anything you didn't say becomes a `[bracketed]` gap, and I ask about it.
- Short sentences. No "leveraged", "spearheaded" or "passionate".
- I flag claims that need evidence ("improved significantly") and ask what the number was.

**Interview order** (the order the story is easiest to tell in, not the order of the page)
1. The story in one minute: what was the project, and what are you proudest of?
2. Role, ownership, partners, dates.
3. The problem and why it mattered.
4. Research, and what it told you.
5. Decisions, one at a time (call, tension, why).
6. Trade-offs, if any.
7. UI components, if any.
8. Challenges.
9. Outcome and metrics.
10. Reflection and what you'd change.
11. The one-line headline, then the Summary (I write this last, from everything above).
12. Artefacts, confidentiality and credits.

## Questions to ask for each section

**The story in one minute**
- Describe the project as if to a friend who isn't a designer.
- What are you proudest of, and what was hardest?

**Role, ownership, partners, dates**
- What was your title, and what were you personally responsible for?
- What did you own that nobody else did?
- Who did you work with most closely, and what did each person bring?
- When did it start, when did it launch, and were there phases?

**The problem**
- Who had this problem, and how did you know?
- What was it costing them or the business?
- Why this work, and why then?
- How did you describe the problem at the start, and did that change?
- How was success going to be measured?

**Research**
- What did you do to learn about the problem, and who did you talk to?
- What did you run yourself, and what did others run?
- What two or three things did you learn that changed what you built?
- Is there a customer quote that sums it up?
- Did you keep researching once building started? What did that change?

**A decision** (repeat for each)
- What did you decide?
- What was the strongest argument against it?
- Why did you choose it anyway, and what evidence did you have?
- Who disagreed, and how did you resolve it?

**Trade-offs**
- What options did you weigh and drop?
- What did you give up, and was it worth it?

**UI components**
- Which pieces of the interface matter most, and what does each do?
- What states do they have (empty, loading, error, edge cases)?
- What did you reuse from the design system, and what did you create?

**Challenges**
- What went wrong, or was harder than expected?
- What did testing or real use show you that you'd missed?
- How did you handle it, and what did it cost in time or scope?

**Outcome**
- What shipped, and when?
- What moved, by how much, compared with what?
- What did customers, sales, support or leaders say?
- What changed in the business because of it?

**Reflection**
- What's the biggest thing you'd tell someone starting this work?
- What would you do differently, and why?
- What did this change about how you work?

**Artefacts and credit**
- What working files could a reader open (maps, specs, frameworks, code)?
- Is anything confidential, and what did you change?
- Who should be credited?

## What good looks like (from the examples)

- **A short framing of role up front**, in plain words, including the unusual parts of what you did.
- **Numbers that set scale**, such as team growth or customer value, so the reader understands the stakes.
- **A clear structure that carries through**, e.g. four pillars or a repeated call/tension/why card, so the page scans.
- **Evidence for decisions**: research with who ran it, and real customer quotes.
- **Impact measured against a baseline**, with an honest note when the measure is still to come.
- **Visuals that show the work**: live UI, annotated states and frameworks, not only screenshots.
- **Credit and confidentiality handled openly**, including what isn't yours.
- **Headings that make a claim**, so the page reads as an argument.
- **A named surprise**: the part that turned out harder or easier than expected.
