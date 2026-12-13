import assert from 'node:assert/strict';
import {invitation,admin,rsvp} from '../netlify/lib/core.mjs';
let entry=null,version=0;
const store={async getWithMetadata(){return structuredClone(entry)},async setJSON(k,data,opts){if(opts.onlyIfNew?entry!==null:entry?.etag!==opts.onlyIfMatch)return {modified:false};entry={data:structuredClone(data),etag:String(++version)};return {modified:true}}};
const code='a'.repeat(32),other='b'.repeat(32),legacy={[code]:{name:'Legacy Guest',sent:false}},template='<head><meta name="guest-name" content="Guest"><meta name="invitation-code" content=""><meta name="rsvp-status" content="pending"></head>';
const open=(path,param)=>invitation(new Request('https://example.com'+path),store,legacy,template,param);
for(const path of ['/invite/'+code,'/invite/'+code+'/','/invite/'+code+'/?code='+other]){const res=await open(path);assert.equal(res.status,200);assert.match(await res.text(),/Legacy Guest/)}
assert.equal((await open('/.netlify/functions/invitation',code)).status,200);
assert.equal((await open('/invite/'+other+'/')).status,404);
const password='x'.repeat(32);const call=(action,extra={})=>admin(new Request('https://example.com/admin',{method:'POST',headers:{authorization:'Bearer '+password},body:JSON.stringify({action,...extra})}),store,legacy,password);
const added=await (await call('add',{name:'New Guest'})).json();const fresh=added.guests.find(g=>g.name==='New Guest').code;
assert.match(await (await open('/invite/'+fresh+'/')).text(),/New Guest/);
assert.equal((await rsvp(new Request('https://example.com/rsvp',{method:'POST',body:JSON.stringify({code:fresh,status:'attending'})}),store,legacy)).status,200);
assert.match(await (await open('/invite/'+fresh+'/')).text(),/content="attending"/);
await call('remove',{code});assert.equal((await open('/invite/'+code+'/')).status,404);
console.log('PASS: direct route, trailing slash, route parameter, legacy and new guests, RSVP, revoked links.');
