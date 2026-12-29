# Demo video script (2–3 min) — Remember, Best Agent That Remembers

Screen: terminal, large font. No slides longer than 5 seconds. Speak English, subtitles on.

**0:00–0:15 Hook.** "Most agents treat you like a stranger every time. Remember doesn't.
It learns who you are, updates what changes, and forgets when you ask — using
Future AGI's Omega Memory, with governed, per-user storage."

**0:15–0:50 Learn.** Run live:
```
node agent.mjs judge "My name is Maya" "My cat is Luna" "I live in Lisbon" "I like jazz" "I'm allergic to peanuts"
```
Say: "Facts are stored as scoped Omega records owned by this user — not hard-coded,
nothing about Maya existed in the code."

**0:50–1:20 New session.** Close terminal, open a fresh one, run:
```
node agent.mjs judge "Who am I?" "What's my cat?" "Where do I live?" "What is my allergy?"
```
Say: "Brand-new process. It still knows her — memory persists in the Omega file store."

**1:20–1:50 Changed fact.**
```
node agent.mjs judge "I moved to Porto" "Where do I live?"
```
Say: "Changed facts supersede old ones. Lisbon is deleted from the store, not just shadowed."

**1:50–2:15 Forget + isolation + honesty.**
```
node agent.mjs judge "Forget my cat" "What's my cat?" "What's my blood type?"
node agent.mjs stranger "Who am I?"
```
Say: "Forget really deletes. Unknown questions get 'I don't know yet', never a hallucination.
Another user sees nothing of Maya's memory."

**2:15–2:40 Proof.** Run `npm test` (23 checks) and `node eval.mjs` (8/8).
Say: "The eval mirrors the judge test: unseen person, new chat, changed fact, forget.
All green. Repo is public and runs from a clean clone: npm install, npm test."

**2:40–2:55 Close.** "Remember — an agent that gets more useful the longer it knows you,
and proves it. Built during Future AGI Hacks on Omega Memory."
