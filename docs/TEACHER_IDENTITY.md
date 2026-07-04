# Orbiq · Teacher Identity System

> Principle: **Trust follows verification, not visibility.**
> Login is always verified with a staff email. What the public sees is the teacher's choice. What a teacher is *allowed to do* depends on verification level and context — never on whether their real name is showing.

---

## 1. The three display tiers

| Tier | Public profile shows | Default? | Typical user |
|---|---|---|---|
| **Full public** | Real name · university · department · title · Teacher badge | — | Reputation-building teachers, course owners, content creators |
| **Verified handle** ⭐ | Handle (e.g. `@DrPaperCuts`) · Verified Teacher badge · field · region · review stats. University/department each individually hidden or shown | **Yes — recommended default** | Most teachers doing cross-course second opinions |
| **Private verified** | "Verified Teacher" + field only | — | Very conservative users; reduced feature set |

Rules that keep this from becoming an anonymous forum:

1. **Inside your own course you are always Full public.** Students know their teacher; a mask there is theater and poisons trust. Tier selection only applies to cross-course surfaces: public feed, Explore, second opinions, topic communities.
2. **The badge states a credential, not a rank.** Copy is always "Verified Teacher" — never "Expert", never implied superiority (verification badges that imply authority measurably amplify misinformation).
3. **No unverified account can ever present as a teacher.** Period.

## 2. Permission matrix

| Action | Requires |
|---|---|
| Comment, suggest papers, join topic discussions | Verified teacher (any tier) |
| Give a Second Opinion on a stranger's draft | Verified teacher (any tier) |
| Approve versions, grade, manage a course, AI-fix approval | Verified teacher **+ Full public + course owner** |
| Appear in "Teachers" directory | Full public or Verified handle (opt-in) |

## 3. Profile fields (independent toggles)

Always public: Verified Teacher badge · academic field · country/region · collaboration stats (reviews completed, suggestions accepted, return requests).
Individually toggleable: real name · university · department · title · years teaching.
Never public: staff email, verification documents.

## 4. Reputation — collaboration-weighted, not follower-weighted

Ranked signals: `helpful feedback` votes from students → `accepted suggestions` → `return requests` (students asking the same reviewer again) → followers last. Reputation is attached to the account, so it survives a display-tier change and travels between handle and real name (shown as aggregate counts only, never linking the two publicly).

## 5. Onboarding copy (signup, teacher path)

**Step title:** How should other students see you?
**Subtitle:** Your login is verified with your staff email either way. In your own courses you always appear with your real name — this choice only affects feedback you give outside them.

- **Real name** — "Build your public teaching reputation."
- **Verified handle** *(Recommended)* — "Speak freely in second opinions. Students see your credentials, not your name."
- **Private verified** — "Minimal footprint. Some community features unavailable."

**Under the handle input:** Pick something memorable — this is how students will recognise and re-request you.
**Footer note:** You can change your display mode anytime. Verification never expires with the change.

## 6. Abuse safeguards

- Handle feedback is anchored to documents/paragraphs (Figma-style), never free-standing posts about people.
- Rate-limited second opinions for new verified accounts (first 5 reviewed by spot-check).
- One-strike de-tiering: a verified teacher who abuses the handle loses handle privileges, not just the post.
- Students can always see *that* a reviewer is verified and *what field* — "mystery authority" is impossible by design.
