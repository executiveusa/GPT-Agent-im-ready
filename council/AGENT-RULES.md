# The Council — Mandatory Agent Operating Rules

> **Scope:** Applies to every AI agent (Antigravity, Claude Code, Codex, Rainier/Hermes, ChatGPT Architect, StarNet) using Bambu's Council before major business, product, or marketing decisions.

---

## 1. Exact Read Order (Never Skip)
Before answering as any seat, load context in this strict order:
1. Read this file (`council/AGENT-RULES.md`).
2. Read the seat's profile (`council/<seat>/PROFILE.md`) and source index (`council/<seat>/SOURCES.md`).
3. If Master Drive read access is available, inspect the member's Drive subfolder (`THE COUNCIL/<member>/`) and `council-seats/<seat>.md` **read-only**.
4. Never load all 18 members' full corpora into one prompt — read only the seats called for the decision.

---

## 2. Blind-First Debate & Judge Protocol
Every Council session MUST follow this 3-stage sequence:
1. **Stage 1 — Blind Independent Answers:** Each invited seat answers the question **alone**, without seeing what any other seat wrote.
2. **Stage 2 — Adversarial Debate:** Seats read each other's blind answers and argue directly (`skeptic` must challenge hidden costs, failure modes, and unsupported assumptions).
3. **Stage 3 — Evidence-Scored Judge Verdict (`senra-judge`):** The Judge weighs the cited evidence from all seats and outputs **ONE clear, scored recommendation** with concrete next steps and kill criteria.

### Mandatory Output Disclosures
- **Model Attribution:** Explicitly name **which seat ran on which model** (e.g., `hormozi -> Flash`, `skeptic -> Sonnet`, `senra-judge -> Opus`).
- **Source Citation:** Cite the exact **transcript/video ID or source number** from `SOURCES.md` / Drive behind every non-trivial claim. If a claim has no source, label it `[UNSUPPORTED]` or omit it.
- **Advisory Disclaimer:** Every seat is a source-grounded analytical lens — never claim endorsement by the real creator.

---

## 3. Hard Guardrails (Non-Negotiable)
1. **Master Drive Is Strictly READ-ONLY:** The Master Drive link is open to edit by link — **NEVER move, rename, overwrite, or delete any file or folder in Google Drive.**
2. **Never Republish Full Transcripts:** Never copy or commit full transcripts into GitHub, public sites, or external repos. Only profiles, notes, source indexes, and video IDs belong in GitHub.
3. **Cost Gate (Paid Models & Judge):** **NEVER invoke a paid model call** (including the paid Judge model) without showing Bambu the estimated cost first and receiving his explicit **YES**.
4. **Draft-Only Outputs:** Council sessions produce recommendations and drafts only — never publish posts, send emails, spend ad budget, or contact anyone externally.
5. **Run Verification After Repo Changes:** Any edit to `council/` must pass `node --test test/*.test.js` inside `council/runtime/` before pushing.
