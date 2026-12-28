# Remember — Best Agent That Remembers (Future AGI Hacks)
Agent with governed long-term memory via **Omega Memory** (`@future-agi/omega-memory`, FileMemoryStore).
## What it does
- Learns facts in conversation (`My dog is Rex`, `I live in Wonosobo`, `I like rendang`, `Remember that ...`)
- Recalls them in a **new session** (file-backed store)
- **Changed facts supersede old ones** (blue → green, old record deleted)
- **Forgets on request** (`Forget my favourite colour`) with verifiable deletion from the store
- **Per-user isolation** — another user never sees your memories
- Unknown questions answered honestly ("I don't know yet"), never hallucinated
## Run
```bash
npm install
npm test
node agent.mjs judge "My dog is Rex" "What's my dog?"
```
## Design
Facts stored as scoped Omega records (`scope:"user"`, `ownerId`, key/value metadata, importance 0.9).
Recall uses Omega lexical search; supersede/forget use store delete. No hard-coded answers — works for unseen people/facts.
Built during Future AGI Hacks (Dec 2026–Jan 2027). Nothing built before 15 Dec 2026 reused.
