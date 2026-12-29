# Future AGI Hacks — submission draft (DO NOT SUBMIT YET)

- **Project name:** Remember — the agent that actually remembers you
- **Track:** Best agent that remembers ($500) — uses Omega Memory
- **Problem statement:** Open innovation (any problem may enter any track)
- **Repo:** https://github.com/omen0888/future-agi-memory-agent
- **Demo video:** TODO record 2–3 min from DEMO-SCRIPT.md, upload unlisted, paste link
- **Deadline:** 7 Jan 2027, 23:59 IST = 8 Jan 2027, 01:29 WIB. Submit via Spaces dashboard.
- **Registration:** confirmed — Geek Room emails to darusalam041288@gmail.com
  ("You are registered for Future AGI Hacks", latest 28 Dec 2026 18:33 WIB).
  Registrations close 31 Dec 2026 23:59 IST = 1 Jan 2027 01:29 WIB.

## Problem description (paste-ready)
Most AI agents treat you like a stranger in every new conversation: they forget your
name, your city, your allergies and your preferences, and when a fact changes they
either keep the stale one or hallucinate. Remember is a memory-first agent built on
Future AGI's Omega Memory. It learns facts in plain conversation ("My cat is Luna",
"I live in Lisbon", "I'm allergic to peanuts"), recalls them in a brand-new session
from its governed, per-user Omega store, supersedes facts that change ("I moved to
Porto" deletes Lisbon), and verifiably forgets on request. Memories are isolated per
user, and questions it cannot answer get an honest "I don't know yet" instead of a
made-up answer. Nothing is hard-coded: it works for people and facts it has never
seen, which our judge-style eval (eval.mjs, 8/8) and 23-check test suite demonstrate
from a clean clone with `npm install && npm test`.

## Fair-play disclosure
Built during Future AGI Hacks (from 28 Dec 2026). Nothing built before 15 Dec 2026 reused.

## Blockers before final submit
1. Demo video not recorded/uploaded yet (script ready: DEMO-SCRIPT.md). Video is
   optional per organizer email, but strongly recommended.
2. Future AGI platform access: 23 Dec email asked to create free account at
   app.futureagi.com + fill team form. Status unconfirmed — verify; tracing/eval
   bonus points may depend on it. Omega Memory itself is used locally via npm.
3. Final submit click on Spaces dashboard (login) — not done, per instruction.
