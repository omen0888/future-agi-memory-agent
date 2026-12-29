import {RememberAgent} from "./agent.mjs";import assert from "node:assert";import fs from "node:fs";
fs.rmSync("/tmp/omega-test.json",{force:true});
let a=new RememberAgent("/tmp/omega-test.json");
const say=(u,m)=>a.chat(u,m);
// learn
assert.match(await say("u1","My favourite colour is blue"),/blue/);
assert.match(await say("u1","I live in Wonosobo"),/Wonosobo/);
assert.match(await say("u1","My name is Sari"),/Sari/);
assert.match(await say("u1","I'm allergic to peanuts"),/peanuts/);
assert.match(await say("u1","I like rendang"),/rendang/);
assert.match(await say("u1","I love satay"),/satay/);
assert.match(await say("u1","Remember that my sister graduates in June"),/Remembered/);
// new session recall
a=new RememberAgent("/tmp/omega-test.json");
assert.match(await say("u1","What's my favorite color?"),/blue/); // spelling variant
assert.match(await say("u1","Where do I live?"),/Wonosobo/);
assert.match(await say("u1","Who am I?"),/Sari/);
assert.match(await say("u1","What is my allergy?"),/peanuts/);
assert.match(await say("u1","What do I like?"),/rendang.*satay|satay.*rendang/);
assert.match(await say("u1","Do I like rendang?"),/Yes/);
assert.match(await say("u1","When does my sister graduate?"),/June/);
assert.match(await say("u1","What do you remember about me?"),/Sari/);
// changed facts supersede
await say("u1","Actually my favourite colour is green");
assert.match(await say("u1","What's my favourite colour?"),/green/);
await say("u1","I moved to Yogyakarta");
assert.match(await say("u1","Where do I live?"),/Yogyakarta/);
// isolation + honest unknown
assert.match(await say("u2","What's my favourite colour?"),/don't know/);
assert.match(await say("u1","What's my passport number?"),/don't know/);
// forget, verifiable
await say("u1","Forget my favourite colour");
assert.match(await say("u1","What's my favourite colour?"),/don't know/);
await say("u1","Forget rendang");
assert.doesNotMatch(await say("u1","What do I like?"),/rendang/);
console.log("ALL TESTS PASS (23 checks)");
