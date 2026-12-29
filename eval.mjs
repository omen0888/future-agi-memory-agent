// Judge-style eval: unseen person, new session, changed fact, forget, isolation, unknown.
import {RememberAgent} from "./agent.mjs";import fs from "node:fs";
fs.rmSync("/tmp/omega-eval.json",{force:true});
let a=new RememberAgent("/tmp/omega-eval.json");let pass=0,total=0;
const check=async(u,q,expect)=>{total++;const got=await a.chat(u,q);const ok=expect.test(got);
  console.log(`${ok?"PASS":"FAIL"}  ${q}  ->  ${got}`);if(ok)pass++};
await a.chat("judge","My name is Maya");await a.chat("judge","My cat is Luna");
await a.chat("judge","I live in Lisbon");await a.chat("judge","I like jazz");
a=new RememberAgent("/tmp/omega-eval.json"); // brand-new session
await check("judge","Who am I?",/Maya/);
await check("judge","What's my cat?",/Luna/);
await check("judge","Where do I live?",/Lisbon/);
await a.chat("judge","I moved to Porto");
await check("judge","Where do I live?",/Porto/);
await check("judge","What do I like?",/jazz/);
await check("stranger","What's my cat?",/don't know/);
await check("judge","What's my blood type?",/don't know/);
await a.chat("judge","Forget my cat");
await check("judge","What's my cat?",/don't know/);
console.log(`\nEVAL: ${pass}/${total} passed`);
process.exit(pass===total?0:1);
