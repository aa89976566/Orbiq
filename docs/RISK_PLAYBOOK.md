# Orbiq · Risk Playbook

Five known risks, each with a decision, a build plan, a metric, and a kill signal.

---

## Risk 1 — The confidence signal must be real, not theatrical

**Decision:** never trust raw LLM self-reported confidence. Uncertainty is *detected*, not asked for.

**Build — three-layer trigger, cheapest first:**
1. **Lexical layer:** flag answers containing hedging patterns — "conventions vary", "depends on your instructor / field / course", "some argue", "there is no consensus" — or hedge-word density above threshold (per 100 tokens).
2. **Domain layer:** classify the question intent. Categories that are *inherently local knowledge* auto-flag regardless of answer text: marking rubrics, instructor preferences, course-specific conventions, university policy, "what does my course expect".
3. **Consistency layer (later):** sample the answer 3× at temperature; if the three answers materially disagree (embedding distance), flag low confidence.

Manual escalation is always available on every AI message — the flag is a nudge, not a gate.

**Measure:** flag precision = % of flagged-and-escalated threads where the "most helpful" human answer *differs meaningfully* from the AI's answer. Target >50%.
**Kill signal:** if flagged answers and unflagged answers get escalated at the same rate, the detector is noise — fall back to manual-only escalation and rethink.

## Risk 2 — Cold start: questions come, answers don't

**Decision:** supply is guaranteed by hand before it's earned organically. One unanswered escalation kills the button forever for that user.

**Build:**
- Recruit 5–10 **Founding Answerers** (seniors/postgrads who took the exact courses) from 1–2 courses at ONE university. Course-level density beats university-level breadth.
- SLA during pilot: every escalated thread gets ≥1 substantive reply within 2 hours, founders included. Only show the promise "most questions get a human answer within hours" while the SLA is actually staffed.
- Pre-seed 30–50 threads from real AI sessions (with permission) before any launch.

**Measure:** time-to-first-reply; % of replies from non-founding accounts.
**Kill signal:** after 6 weeks, organic answers still <30% of all replies → the supply model is wrong; consider narrowing to one course community or pivoting to mentor-paid supply earlier.

## Risk 3 — Academic integrity is one sentence away from scandal

**Decision:** public, explicit stance — **Orbiq verifies understanding; it does not produce submissions.** Escalations are judgment calls ("what does my course expect", "is this argument sound"), not output requests.

**Build:**
- Acceptable-use page in plain language; linked from signup (the integrity line already exists there) and from the escalation modal.
- No product flow ever outputs a full essay/submission artifact.
- Everything is public and searchable by design — sunlight is the moderation strategy. Quiet Ask hides names, never content.
- Frame for universities: Orbiq is the *AI transparency layer* — students disclose and interrogate AI use instead of hiding it. This is a sales asset, not just compliance.

**Measure:** % of threads flagged by reviewers as "do my work for me" requests. Target <3%; remove and message, don't ban first offense.
**Kill signal:** a partner university raises integrity concerns you can't answer with the public policy → stop growth in that segment until fixed. This risk is never "accepted".

## Risk 4 — Escalation rate may be too low to matter

**Decision:** the MVP's real experiment is "how often does felt-uncertainty occur, and does the button capture it" — instrument before building more.

**Build — event schema from day one:**
`session_started` → `low_confidence_shown` → `escalate_clicked` → `thread_posted` → `first_reply_at` → `helpful_marked` → `asker_returned_to_thread`.
North-star: weekly **resolved uncertainties** = threads with a helpful-mark that the asker came back to read.

**Cheap pre-test (before writing more code):** 20 moderated sessions watching real students do real assignments with AI; count spoken "I'm not sure this is right" moments per hour. If <1/hour, the pain frequency itself is in doubt.

**Thresholds:** escalate_clicked / session <5% after 4 weeks → diagnose which stage leaks: `low_confidence_shown` rare → tune triggers (Risk 1); shown-but-ignored → value prop or trust problem, not tech.

## Risk 5 — Quiet Ask: lower asking friction vs. lower question quality

**Decision:** the AI-context bundle, not the name, carries question quality. Quiet Ask posts always ship with the full context (original question + AI answer + uncertainty point) — an anonymous post on Orbiq still has more context than a named post on Reddit.

**Build:**
- Weekly dashboard: reply rate, helpful-mark rate, and median first-reply time — Quiet vs. named, side by side.
- If Quiet Ask reply rate <70% of named: add friction *only* to Quiet Asks — a required "what I already tried" field.
- Early cap: 3 Quiet Asks per account per week.

**Kill signal:** if Quiet Ask threads systematically attract fewer/worse answers even with the context bundle, demote Quiet Ask from a toggle to an exception (request-based), and say why publicly.

---

**Order of operations:** Risk 4's pre-test comes first (it's 2 weeks and zero code), Risk 2's founding answerers second, Risk 1's lexical layer third. Risks 3 and 5 are policies + dashboards, not builds.
