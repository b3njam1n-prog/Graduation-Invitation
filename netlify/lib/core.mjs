import {randomBytes,createHash,timingSafeEqual} from 'node:crypto';
export const codeRE=/^[A-Za-z0-9_-]{32}$/;
const key='guest-registry-v1';
const clone=x=>structuredClone(x);
export const headers={'Cache-Control':'no-store','X-Robots-Tag':'noindex, nofollow, noarchive','Referrer-Policy':'no-referrer','X-Content-Type-Options':'nosniff'};
export const json=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:{...headers,'Content-Type':'application/json; charset=utf-8'}});
const fail=(message,status=400)=>Object.assign(new Error(message),{status});
const hash=x=>createHash('sha256').update(x).digest();
export function authorized(req,secret){const supplied=req.headers.get('authorization')||'';return typeof secret==='string'&&secret.length>=24&&timingSafeEqual(hash(supplied),hash('Bearer '+secret));}
export function cleanName(name){if(typeof name!=='string')throw fail('Guest name must be text.');const v=name.trim().replace(/\s+/gu,' ');if(!v||v.length>100||/[\u0000-\u001f\u007f]/u.test(v))throw fail('Use a guest name of 1–100 characters.');return v;}
export async function readState(store,legacy){const entry=await store.getWithMetadata(key,{type:'json',consistency:'strong'});return entry?{guests:entry.data,etag:entry.etag}:{guests:clone(legacy),etag:null};}
export const rsvpStatus=g=>["attending","declined"].includes(g.rsvp)?g.rsvp:"pending";
export function rows(guests){return Object.entries(guests).map(([code,g])=>({code,...g,rsvp:rsvpStatus(g),respondedAt:g.respondedAt||null})).sort((a,b)=>a.name.localeCompare(b.name)||a.code.localeCompare(b.code));}
export async function mutate(store,legacy,operation){for(let attempt=0;attempt<6;attempt++){const {guests,etag}=await readState(store,legacy);const result=operation(guests);if(Object.keys(guests).length>5000)throw fail('Registry limit is 5,000 guests.');const saved=await store.setJSON(key,guests,etag?{onlyIfMatch:etag}:{onlyIfNew:true});if(saved.modified)return {guests:rows(guests),...result};}throw fail('Another admin changed the list. Please retry.',409);}
export function apply(guests,body){const {action}=body;
 if(action==='add'||action==='import'){
  const input=action==='add'?[body.name]:body.names;
  if(!Array.isArray(input)||input.length<1||input.length>1000)throw fail('Submit 1–1,000 names at a time.');
  const names=input.map(cleanName);const seen=new Set(Object.values(guests).map(g=>g.name.toLocaleLowerCase()));let added=0,skipped=0;
  for(const name of names){const normalized=name.toLocaleLowerCase();if(action==='import'&&seen.has(normalized)){skipped++;continue;}let code;do{code=randomBytes(24).toString('base64url')}while(Object.hasOwn(guests,code));guests[code]={name,sent:false};seen.add(normalized);added++;}
  return {added,skipped};
 }
 if(action==='restore'){
  if(!body.registry||typeof body.registry!=='object'||Array.isArray(body.registry))throw fail('Select your original guests.private.json file.');
  const entries=Object.entries(body.registry);if(entries.length>5000)throw fail('Too many entries.');
  const valid=entries.map(([code,name])=>{if(!codeRE.test(code))throw fail('Invalid invitation code in backup.');return [code,cleanName(name)]});
  let added=0,skipped=0;for(const [code,name] of valid){if(Object.hasOwn(guests,code)){skipped++;continue;}guests[code]={name,sent:false};added++;}return {added,skipped};
 }
 if(!['rename','sent','remove'].includes(action))throw fail('Unknown action.');
 const code=body.code;if(typeof code!=='string'||!codeRE.test(code)||!Object.hasOwn(guests,code))throw fail('Invitation not found.',404);
 if(action==='rename')guests[code].name=cleanName(body.name);
 if(action==='sent'){if(typeof body.sent!=='boolean')throw fail('Invalid sent status.');guests[code].sent=body.sent;}
 if(action==='remove')delete guests[code];return {};
}
export async function admin(req,store,legacy,secret){if(!secret||secret.length<24)return json({error:'Admin is not configured. Ask the site owner to set ADMIN_PASSWORD.'},503);if(!authorized(req,secret))return json({error:'Incorrect password.'},401);if(req.method!=='POST')return json({error:'Method not allowed.'},405);try{const raw=await req.text();if(raw.length>1000000)throw fail('Upload is too large.',413);let body;try{body=JSON.parse(raw)}catch{throw fail('Invalid request.')}if(!body||typeof body!=='object'||Array.isArray(body))throw fail('Invalid request.');if(body.action==='list')return json({guests:rows((await readState(store,legacy)).guests)});return json(await mutate(store,legacy,g=>apply(g,body)));}catch(e){return json({error:e.status?e.message:'Unable to save or load guests. Please retry.'},e.status||500);}}
const escape=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
export async function invitation(req,store,legacy,template,routeCode){if(!['GET','HEAD'].includes(req.method))return new Response('Method not allowed.',{status:405,headers});const url=new URL(req.url);const match=url.pathname.match(/^\/invite\/([A-Za-z0-9_-]{32})\/?$/);const code=routeCode??match?.[1]??url.searchParams.get('code')??'';try{const guests=codeRE.test(code)?(await readState(store,legacy)).guests:{};if(!Object.hasOwn(guests,code))return new Response('This invitation is unavailable. Please contact the host.',{status:404,headers});const page=template.replace('<head>','<head><base href="/">').replace('<meta name="guest-name" content="Guest">',()=>`<meta name="guest-name" content="${escape(guests[code].name)}">`).replace('<meta name="invitation-code" content="">',()=>`<meta name="invitation-code" content="${code}">`).replace('<meta name="rsvp-status" content="pending">',()=>`<meta name="rsvp-status" content="${rsvpStatus(guests[code])}">`);return new Response(req.method==='HEAD'?null:page,{headers:{...headers,'Content-Type':'text/html; charset=utf-8'}});}catch{return new Response('Unable to load your invitation. Please refresh.',{status:503,headers});}}

export async function rsvp(req,store,legacy){
 if(req.method!=='POST')return json({error:'Method not allowed.'},405);
 try{
  const raw=await req.text();if(raw.length>2048)throw fail('Request too large.',413);
  let body;try{body=JSON.parse(raw)}catch{throw fail('Invalid request.')}
  const {code,status}=body||{};
  if(typeof code!=='string'||!codeRE.test(code))throw fail('Invitation not found.',404);
  if(!['attending','declined'].includes(status))throw fail('Choose a valid response.');
  const result=await mutate(store,legacy,guests=>{
    if(!Object.hasOwn(guests,code))throw fail('Invitation not found.',404);
    const g=guests[code];if(g.rsvp!==status){g.rsvp=status;g.respondedAt=new Date().toISOString();}
    return {status:g.rsvp,respondedAt:g.respondedAt};
  });
  return json({status:result.status,respondedAt:result.respondedAt});
 }catch(e){return json({error:e.status?e.message:'Unable to save response. Please retry.'},e.status||500);}
}
