# Remember — Best Agent That Remembers (Future AGI Hacks)
Agent with governed long-term memory via **Omega Memory** (`@future-agi/omega-memory`, FileMemoryStore).
## What it does
- Learns facts in conversation (`My cat is Luna`, `I live in Lisbon`, `I'm allergic to peanuts`, `I like jazz`, `Remember that ...`)
- Recalls them in a **new session** (file-backed Omega store), incl. spelling variants (favourite/favorite)
- **Changed facts supersede old ones** (`I moved to Porto` deletes Lisbon from the store)
- **Forgets on request** (`Forget my cat`, `Forget jazz`) with verifiable deletion
- **Per-user isolation** — another user never sees your memories
- Unknown questions answered honestly ("I don't know yet"), never hallucinated
- `What do you remember about me?` lists everything stored
## Run
```bash
npm install
npm test          # 23 checks
node eval.mjs     # judge-style eval, 8/8
node agent.mjs judge "My dog is Rex" "What's my dog?"
```
## Design
Facts stored as scoped Omega records (`scope:"user"`, `ownerId`, key/value metadata, importance 0.9).
Recall lists the owner's records and matches normalized keys; supersede/forget use store delete.
No hard-coded answers — works for unseen people/facts.
Built during Future AGI Hacks (Dec 2026–Jan 2027). Nothing built before 15 Dec 2026 reused.
