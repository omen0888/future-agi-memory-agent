import {RememberAgent} from "./agent.mjs";import assert from "node:assert";import fs from "node:fs";
fs.rmSync("/tmp/omega-test.json",{force:true});
let a=new RememberAgent("/tmp/omega-test.json");
assert.match(await a.chat("u1","My favourite colour is blue"),/blue/);
assert.match(await a.chat("u1","I live in Wonosobo"),/Wonosobo/);
a=new RememberAgent("/tmp/omega-test.json"); // new session
assert.match(await a.chat("u1","What's my favourite colour?"),/blue/);
assert.match(await a.chat("u1","Where do I live?"),/Wonosobo/);
await a.chat("u1","My favourite colour is green"); // changed fact
assert.match(await a.chat("u1","What's my favourite colour?"),/green/);
assert.doesNotMatch(await a.chat("u2","What's my favourite colour?"),/green/); // isolation
await a.chat("u1","Forget my favourite colour");
assert.match(await a.chat("u1","What's my favourite colour?"),/don't know/);
console.log("ALL TESTS PASS");
