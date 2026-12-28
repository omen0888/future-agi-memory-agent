import {FileMemoryStore, createMemoryRecord} from "@future-agi/omega-memory";
export class RememberAgent{
 constructor(path=".omega/memory.json"){this.store=new FileMemoryStore(path,{lexical:true})}
 async remember(user,key,value){ // supersede same key
   const old=await this.store.search({text:key,scopes:["user"],ownerId:user,limit:20});
   for(const r of old) if(r.record.metadata?.key===key) await this.store.delete(r.record.id);
   return this.store.put(createMemoryRecord({content:`${key}: ${value}`,scope:"user",ownerId:user,tags:[key],importance:.9,metadata:{key,value}}));
 }
 async recall(user,key){const r=await this.store.search({text:key,scopes:["user"],ownerId:user,limit:20});const hit=r.find(x=>x.record.metadata?.key===key);return hit?.record.metadata.value??null}
 async forget(user,topic){const r=await this.store.search({text:topic,scopes:["user"],ownerId:user,limit:50});let n=0;for(const x of r){if((x.record.metadata?.key+" "+x.record.content).toLowerCase().includes(topic.toLowerCase())){await this.store.delete(x.record.id);n++}}return n}
 async chat(user,msg){
  const m=msg.trim(); let x;
  if(x=m.match(/^(?:please )?remember (?:that )?(.+)$/i)){await this.store.put(createMemoryRecord({content:x[1],scope:"user",ownerId:user,tags:[],importance:.8,metadata:{key:"note:"+x[1].toLowerCase().slice(0,40),value:x[1]}}));return "Remembered."}
  if(x=m.match(/^my (.+?) is (.+)$/i)){await this.remember(user,x[1].toLowerCase(),x[2]);return `Got it — your ${x[1]} is ${x[2]}.`}
  if(x=m.match(/^i live in (.+)$/i)){await this.remember(user,"city",x[1]);return `Got it — you live in ${x[1]}.`}
  if(x=m.match(/^i (?:really )?like (.+)$/i)){await this.remember(user,"likes",x[1]);return `Noted, you like ${x[1]}.`}
  if(x=m.match(/^(?:forget|delete) (?:my )?(.+)$/i)){const n=await this.forget(user,x[1]);return n?`Forgotten (${n}).`:"Nothing to forget."}
  if(x=m.match(/^what(?:'s| is) my (.+?)\??$/i)){const v=await this.recall(user,x[1].toLowerCase());return v?`Your ${x[1]} is ${v}.`:"I don't know yet."}
  if(/where do i live/i.test(m)){const v=await this.recall(user,"city");return v?`You live in ${v}.`:"I don't know yet."}
  if(/what do i like/i.test(m)){const v=await this.recall(user,"likes");return v?`You like ${v}.`:"I don't know yet."}
  const r=await this.store.search({text:m,scopes:["user"],ownerId:user,limit:3});
  return r.length?`From memory: ${r[0].record.content}`:"I don't know yet — tell me and I'll remember.";
 }
}
if(import.meta.url===`file://${process.argv[1]}`){const a=new RememberAgent();const user=process.argv[2]||"judge";for(const line of process.argv.slice(3))console.log(await a.chat(user,line));}
