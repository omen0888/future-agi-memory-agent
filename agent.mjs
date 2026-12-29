import {FileMemoryStore, createMemoryRecord} from "@future-agi/omega-memory";

const normKey = k => k.toLowerCase().trim().replace(/[?.!]+$/,"")
  .replace(/\bfavourite\b/g,"favorite").replace(/\bcolour\b/g,"color")
  .replace(/^(the|a|an)\s+/,"").replace(/\s+/g," ");
const clean = v => v.trim().replace(/[.!]+$/,"");

export class RememberAgent{
 constructor(path=".omega/memory.json"){this.store=new FileMemoryStore(path,{lexical:true})}
 async _all(user){const r=await this.store.list("user",{ownerId:user,limit:200});return r.filter(x=>x.ownerId===user)}
 async remember(user,key,value){
   key=normKey(key); value=clean(value);
   const old=await this._all(user);
   for(const r of old) if(r.metadata?.key===key) await this.store.delete(r.id);
   return this.store.put(createMemoryRecord({content:`${key}: ${value}`,scope:"user",ownerId:user,tags:[key],importance:.9,metadata:{key,value}}));
 }
 async recall(user,key){key=normKey(key);const all=await this._all(user);
   const hit=all.find(r=>r.metadata?.key===key);return hit?.metadata.value??null}
 async forget(user,topic){topic=normKey(topic);let n=0;
   for(const r of await this._all(user)){
     const k=r.metadata?.key||"";
     if(k===topic||k===`likes:${topic}`||(k.startsWith("note:")&&r.content.toLowerCase().includes(topic))){
       await this.store.delete(r.id);n++}}
   return n}
 async chat(user,msg){
  const m=msg.trim(); let x;
  if(/what do you remember( about me)?\??$/i.test(m)){
    const all=(await this._all(user)).filter(r=>r.metadata?.value);
    return all.length? "I remember: "+all.map(r=>`${r.metadata.key.replace(/^note:/,"note")} = ${r.metadata.value}`).join("; ")+"." : "I don't know anything about you yet.";}
  if(x=m.match(/^(?:please )?remember (?:that )?(.+)$/i)){
    await this.store.put(createMemoryRecord({content:x[1],scope:"user",ownerId:user,tags:[],importance:.8,metadata:{key:"note:"+x[1].toLowerCase().slice(0,60),value:clean(x[1])}}));
    return "Remembered."}
  if(x=m.match(/^(?:actually,? )?(?:i (?:now )?live in|i(?:'ve| have)? moved to|i am from|i'm from) (.+)$/i)){
    await this.remember(user,"city",x[1]);return `Got it — you live in ${clean(x[1])}.`}
  if((x=m.match(/^(?:my name is|call me|i am|i'm) ([A-Za-z][\w' -]*)$/i)) && !/^(from|allergic|a |an |the )/.test(x[1].toLowerCase())){
    await this.remember(user,"name",x[1]);return `Nice to meet you, ${clean(x[1])}.`}
  if(x=m.match(/^i(?:'m| am) allergic to (.+)$/i)){await this.remember(user,"allergy",x[1]);return `Noted — you're allergic to ${clean(x[1])}.`}
  if(x=m.match(/^i work as (?:a |an )?(.+)$/i)){await this.remember(user,"job",x[1]);return `Noted — you work as a ${clean(x[1])}.`}
  if(x=m.match(/^i (?:really )?(?:like|love|enjoy) (.+)$/i)){
    await this.remember(user,"likes:"+normKey(x[1]),x[1]);return `Noted, you like ${clean(x[1])}.`}
  if(x=m.match(/^(?:actually,? )?my (.+?) is (?:now )?(.+)$/i)){
    await this.remember(user,x[1],x[2]);return `Got it — your ${normKey(x[1])} is ${clean(x[2])}.`}
  if(x=m.match(/^(?:forget|delete|remove) (?:that )?(?:my )?(.+)$/i)){
    const n=await this.forget(user,x[1]);return n?`Forgotten (${n}).`:"Nothing to forget."}
  if(/^(?:who am i|what(?:'s| is) my name)\??$/i.test(m)){
    const v=await this.recall(user,"name");return v?`You are ${v}.`:"I don't know yet."}
  if(/where do i live/i.test(m)){const v=await this.recall(user,"city");return v?`You live in ${v}.`:"I don't know yet."}
  if(/what (?:do|did) i like/i.test(m)){
    const likes=(await this._all(user)).filter(r=>r.metadata?.key?.startsWith("likes:")).map(r=>r.metadata.value);
    return likes.length?`You like ${likes.join(", ")}.`:"I don't know yet."}
  if(x=m.match(/^do i like (.+?)\??$/i)){
    const v=await this.recall(user,"likes:"+x[1]);return v?`Yes, you like ${v}.`:"I don't know yet."}
  if(x=m.match(/^(?:what(?:'s| is| was)|tell me|do you remember) (?:my )?(.+?)\??$/i)){
    const v=await this.recall(user,x[1]);return v?`Your ${normKey(x[1])} is ${v}.`:"I don't know yet."}
  const r=await this.store.search({text:m,scopes:["user"],ownerId:user,limit:3});
  const hit=r.find(y=>y.record.metadata?.value);
  return hit?`From memory: ${hit.record.metadata.value}`:"I don't know yet — tell me and I'll remember.";
 }
}
if(import.meta.url===`file://${process.argv[1]}`){const a=new RememberAgent();const user=process.argv[2]||"judge";for(const line of process.argv.slice(3))console.log(await a.chat(user,line));}
