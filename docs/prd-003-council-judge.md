# PRD-003: The Council Judge (final say across many viewpoints)

Status: draft for build. Owner: Bambu. Repo: executiveusa/GPT-Agent-im-ready, branch council-judge-20261201.
Date: 2026-12-01. Not merged, not deployed.

## 1. Why this exists

The council already runs a board debate. Seats speak twice (blind round, then a reply round) and a chair rules
APPROVE, REJECT, MODIFY or halt (council/runtime/sidecar/pauli-council.js, startBoardDebate and boardRule).
Today the chair is a thin step: it sees every statement and writes a ruling with a recommendation and scores.
There is no written standard the chair rules by, no record of why a viewpoint lost, no check that the ruling
follows from the evidence, and no way to tell a good ruling from a lucky one.

Bambu wants one judge with the final say. Many viewpoints in, one clear ruling out, and every ruling can be
audited later. The judge's lens is built from David Senra's public interviews with founders
(YouTube @DavidSenra, 36 videos pulled so far, auto-captions, index in council/senra-judge/video-index.json).
Senra's channel is a long study of how builders actually decide: what they refuse, what they bet on, what
they cut. That is the right lens for the seat that decides when advisors disagree.

The judge is a lens, not the real person, and not his endorsement. Same boundary as every other seat.

## 2. Goals

1. One judge seat ("the Judge") that always rules last and whose ruling is final inside the council.
2. A written rubric the judge scores every proposal against, so rulings are comparable over time.
3. Every ruling cites which seat said what, which source backs the judge's reasoning, and why a losing
   viewpoint lost.
4. Independence is enforced in code: the judge model never matches any seat model (already true for the chair;
   keep it and test it).
5. The judge can say "halt" and send the decision to Bambu. It never overrides his standing rules.
6. A build agent can run the whole thing offline with fake models in tests, and live only with an approved budget.

## 3. Non-goals

- No deploy, no default-branch merge, no scheduled job, no daemon.
- No merge to main and no deploy. The transcripts are on the branch only (see section 11).
- No spending beyond the approved live-call budget. Offline tests use zero.
- The judge does not send messages, post, pay, or contact anyone. It rules on proposals only.
- It does not predict real customers. Software features here are not proof of that (see runtime LIMITATIONS.md).

## 4. Users and what each needs

- Bambu: a clear ruling in plain words, the one reason it won, the one reason the strongest opposing seat lost,
  and a flag when the council is split and he has to decide.
- Orchestrator agents (Hermes, CodeDen, Claude, Codex): a machine-readable ruling they can act on and a
  guarantee that a MODIFY ruling carries replacement text.
- A future auditor: a receipt that shows who was in the room, what each said, and how the ruling was reached.

## 5. How a decision flows

1. Intake. A proposal arrives with a mission id, a budget grant and an expiry (existing runner behavior).
   The Judge pre-screen checks the proposal is decidable: it states a choice, options, and what success means.
   If not, the Judge returns NEEDS_FRAMING with the exact missing questions. No model spend beyond the screen.
2. Opener. The opener seat (King Doe) frames the discovery questions (existing).
3. Round 1, blind. Each seat answers alone, without seeing others (existing).
4. Round 2, reply. Seats see round 1 and answer the strongest objection (existing).
5. Judge review. The Judge reads all statements and the tally, scores them, and writes the ruling.
6. Ruling check. A deterministic checker (plain code, no model) verifies the ruling is well formed before it locks.
7. Lock and receipt. The ruling locks, a receipt with a hash is written, and the result goes to the caller.

## 6. The rubric (the Judge's written standard)

Each proposal gets a score from 0 to 5 on each line, with one sentence of evidence per line. The weights are
config, not code, so Bambu can change them.

| Line | Question the Judge asks | Default weight |
|---|---|---|
| Reality | Does this rest on something that is true and checked, or on a hope? | 20 |
| Customer | Who pays, why now, and what do they do differently on day one? | 20 |
| Cost of being wrong | If this fails, what does it cost and can it be undone? | 15 |
| Focus | Does it fit the current work limit (three revenue projects) or spread effort? | 15 |
| Edge | Is there a reason we win that a competitor cannot copy this month? | 10 |
| Speed to proof | How fast can we get a real signal, with money or a customer, not a vote? | 10 |
| Honesty | Do the seats agree on the facts even if they disagree on the call? | 10 |

Hard rules the rubric cannot outvote (each forces halt or REJECT):
- The proposal needs a spend, publish, send, or account change that Bambu has not approved: halt to Bambu.
- The proposal touches customer zero's systems or contacts anyone outside: REJECT or halt.
- The proposal depends on a claim no seat can source: MODIFY, with the unsourced claim named.

## 7. How the Judge handles disagreement

- Weighted tally is a signal, not the answer. A 6 to 4 vote does not decide. The Judge may side with the
  minority and must say why.
- The Judge must restate the strongest opposing argument in its own words before ruling. If it cannot, the
  ruling fails the check and the Judge runs once more. After the second failure the result is halt.
- A split where the top two options score within 5 points on the rubric is "too close". Result: halt, with a
  one-line question Bambu can answer, never a coin flip.
- Dissent is kept. The receipt carries each dissenting seat's one-line position.

## 8. Ruling contract

The locked ruling is JSON. Fields:

- ruling: APPROVE, REJECT, MODIFY or halt
- modifications: required text when MODIFY, null otherwise (already enforced)
- recommendation: one plain paragraph a non-technical owner can read in 30 seconds
- scores: the rubric lines with score and evidence sentence
- winning_view: seat id and one line
- strongest_opposition: seat id, one line, and why it lost
- dissent: list of seat id plus one line
- sources: list of citations, each a seat file path or a video id with a short quote and the line it supports
- confidence: low, medium or high, with the rule that low forces a note to Bambu
- escalate: boolean, true on halt
- models: chair model and every seat model (already recorded)
- receipt_hash: hash over the whole locked object

Plain-words rule: recommendation and winning_view contain no jargon. A checker flags unexplained acronyms.

## 9. The Senra lens (the Judge's persona file)

Location: council/senra-judge/PROFILE.md, with SOURCES.md and video-index.json in the same folder.
Built the same way as the Kallaway and King Doe seats:

- Source: the pulled transcripts (YouTube auto-captions). Full text is in council/senra-judge/transcripts/ on this branch (section 11).
- PROFILE.md holds five to eight principles the Judge rules by, each with two or three cited moments
  (video id and a short quote under 25 words), plus "what this lens refuses to do" and "known gaps".
- Principles must come from the transcripts, not from general knowledge of the man. Every principle needs at
  least two cited videos. A principle with fewer is dropped, not softened.
- The profile states plainly that it is a source-grounded lens, not the real person.

## 10. Requirements

Functional
- F1. Add a judge module beside the existing runner: council/runtime/sidecar/pauli-judge.js.
- F2. The rubric lives in council/runtime/districts/pauli/board/judge-rubric.json and loads at start.
- F3. boardRule accepts the extended ruling fields and rejects a ruling missing any required field.
- F4. A deterministic ruling checker (pauli-judge-check.js) enforces section 8 and the hard rules in section 6.
- F5. Judge independence: the judge model cannot equal any seat model. Keep the existing chair-conflict error.
- F6. NEEDS_FRAMING intake result for undecidable proposals.
- F7. "too close" detection and halt with a one-line question.
- F8. The receipt includes dissent and sources and its hash covers them.
- F9. A CLI command `judge replay <receipt>` re-runs the checker on a stored receipt and prints PASS or the failures.
- F10. A one-page read-only viewer (static HTML, no server) that renders a receipt for Bambu: ruling at the top,
  one reason, scores, dissent. See section 12 for design rules.

Non-functional
- N1. Offline by default. Every test uses fake models and temp folders.
- N2. No new runtime dependency unless unavoidable. Node 18 or newer. Plain CommonJS like the rest.
- N3. Live model calls need an explicit budget grant, a request timeout and an output-token cap. The current
  caller has neither (see LIMITATIONS.md). Add both before any live run. Default timeout 60 seconds, default
  output cap 1500 tokens for the Judge.
- N4. Nonfinite and negative numbers in budget fields are rejected (LIMITATIONS.md lists this as a gap).
- N5. Receipts are append-only files. A failed receipt write fails the run closed, not open.

## 11. Boundaries and rights

- The repo is public and stays public (decision of 2026-11-04). On 2026-12-01 21:36 Bambu ordered every
  transcript assembled into this repo ("take every one of these videos and assemble it, all the transcripts...
  into the I'm Ready repo"). They are in council/senra-judge/transcripts/ on this branch only, never on main
  until he merges. They are third-party YouTube auto-captions, credited to the channel with source links.
  Earlier seats kept full text out of the repo (council/README.md); this seat is the exception by his order.
- Quotes in the profile and in rulings stay under 25 words with the video id.
- No seat publishes, sends, spends or promises without Bambu's approval.
- Private individuals under restriction are excluded.
- Never put an API key in a commit, a command or a transcript.

## 12. Viewer design rules (for the one-page receipt viewer)

Use Leon's taste-skill (design-taste-frontend) and Leon's cook skill for the viewer, and the gauntlet-loop
for the quality bar. Sources (verified live 2026-12-01):
- https://github.com/Leonxlnx/taste-skill (MIT)
- https://github.com/Leonxlnx/cook (MIT)
- https://github.com/robonuggets/gauntlet-loop (CC-BY-4.0)
The viewer is one static page. Plain words, the ruling large, one reason under it, scores as a simple list.
No chart library. It must read on a phone. Bar for the gauntlet: a person who has never seen the council can
state the ruling and the reason after ten seconds.

## 13. Build loop and quality bar (how the orchestrator works)

The orchestrator builds in small slices and does not stop between slices. Each slice follows the gauntlet:

1. Write the slice's pass bar first (a test or a checklist line).
2. Builder makes the slice.
3. A separate critic session, which did not write the slice, tries to break it and returns PASS or FAIL with
   specifics. The critic does not fix.
4. Fix and repeat until PASS. Maximum 5 rounds per slice, then record the blocker and move to the next slice.
5. Commit with a clear message and push the branch after each PASS. No force pushes. No merges.

Slices in order:
- S1. rubric file and loader, with tests
- S2. extended ruling contract and boardRule validation, with tests
- S3. ruling checker and hard rules, with tests
- S4. NEEDS_FRAMING intake and too-close halt, with tests
- S5. receipt changes and replay command, with tests
- S6. budget guards (timeout, output cap, nonfinite rejection), with tests
- S7. Senra PROFILE.md from the transcripts in council/senra-judge/transcripts/ (cite only)
- S8. receipt viewer page, checked on a phone-size screenshot
- S9. README and LIMITATIONS update, plus one worked example receipt from fake models

Done means: `npm test` in council/runtime passes with the new tests, every slice has a PASS from a critic
session, all commits are pushed to the branch, and a final summary lists what changed and what is unproven.

## 14. Acceptance tests (offline)

- A1. A proposal with no stated choice returns NEEDS_FRAMING and spends nothing.
- A2. A judge model equal to a seat model is rejected with chair-conflict.
- A3. MODIFY without replacement text is rejected.
- A4. A ruling with no strongest_opposition is rejected by the checker.
- A5. A proposal that needs unapproved spend returns halt even when every seat votes APPROVE.
- A6. Top two options within 5 rubric points returns halt with one question.
- A7. Replaying a stored receipt returns PASS, and editing one byte in it returns FAIL.
- A8. Nonfinite budget values are rejected.
- A9. The viewer renders a fake receipt and the screenshot at 390 px wide shows the ruling and reason without scrolling sideways.

## 15. Risks

- Persona drift: a model playing a lens can invent principles. Mitigation: two-citation rule, quotes checked
  against the stored transcript text by a script, not by the model.
- Overconfident rulings. Mitigation: low confidence forces a note to Bambu; the too-close rule.
- Auto-captions contain errors. Quotes are marked as captions and kept short.
- Free models are weak at structured output. Mitigation: the checker rejects malformed rulings and the Judge
  gets one retry. Numbers are computed in code. The model only writes the words.
- Cost. Live runs are capped by the budget grant; see section 16.

## 16. Budget

Bambu's voice note of 2026-12-01 21:36: "a $5 budget for that site... with DeepSeek 1017". So 5 US dollars on DeepSeek (deepseek1017), this job only. Offline tests cost
zero. Live calls are limited to S7 (writing the Senra profile from transcripts) and one end-to-end example in
S9. Stop and report at 4 dollars spent. Never exceed 5. No other spend.

## 17. Open questions for Bambu

1. Transcripts are in the public repo on a branch by his order. Keep the branch unmerged until he says so?
   This PRD assumes yes.
2. Should the Judge ever be allowed to override a hard rule when Bambu is unreachable? This PRD says no.
3. Rubric weights: keep the defaults above or change them?
