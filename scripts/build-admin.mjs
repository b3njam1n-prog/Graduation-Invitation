import fs from 'node:fs';
import path from 'node:path';
const root = process.cwd();
const tokenRE = /^[A-Za-z0-9_-]{32}$/;
const legacy = {};
const decode = s => s.replace(/&(?:amp|quot|apos|lt|gt|#39|#x27|#\d+|#x[0-9a-f]+);/gi, x => {
 const k=x.slice(1,-1); if(k.startsWith('#')) return String.fromCodePoint(k[1].toLowerCase()==='x'?parseInt(k.slice(2),16):Number(k.slice(1)));
 return ({amp:'&',quot:'"',apos:"'",lt:'<',gt:'>'})[k] ?? x;
});
// Migrate already committed V7 pages without publishing the registry or changing codes.
const old = path.join(root,'dist','invite');
if(fs.existsSync(old)) for(const d of fs.readdirSync(old,{withFileTypes:true})) {
 if(!d.isDirectory() || !tokenRE.test(d.name)) continue;
 const page=fs.readFileSync(path.join(old,d.name,'index.html'),'utf8');
 const match=page.match(/<meta name="guest-name" content="([^"]*)">/);
 if(!match) throw Error('An existing invitation has no guest name. Restore the original dist before building.');
 legacy[d.name]={name:decode(match[1]),sent:false};
}
const template=fs.readFileSync('index.html','utf8');
if(!template.includes('<meta name="guest-name" content="Guest">')) throw Error('Unexpected invitation template. Use the supplied V9 index.html.');
fs.mkdirSync('netlify/lib',{recursive:true});
fs.writeFileSync('netlify/lib/generated.mjs',`export const template = ${JSON.stringify(template)};\nexport const legacy = ${JSON.stringify(legacy)};\n`);
fs.rmSync('site',{recursive:true,force:true});fs.mkdirSync('site/assets',{recursive:true});
for(const f of ['style.css','script.js','config.js','audio.js','handwriting.js','rsvp.js','_headers'])fs.copyFileSync(f,'site/'+f);
for(const f of fs.readdirSync('assets')) if(/\.(webp|svg)$/i.test(f)) fs.copyFileSync('assets/'+f,'site/assets/'+f);
fs.cpSync('admin','site/admin',{recursive:true});
fs.writeFileSync('site/index.html','<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>A personal invitation</title><body style="margin:0;background:#f4eee2;color:#68583f;font:18px Georgia,serif;display:grid;min-height:100vh;place-items:center;text-align:center"><main style="padding:30px"><p>❧</p><h1 style="font-weight:normal">A personal invitation</h1><p>Please open the individual invitation link sent to you by the host.</p></main></body></html>');
fs.writeFileSync('site/robots.txt','User-agent: *\nDisallow: /\n');
console.log(`Admin-enabled site built. ${Object.keys(legacy).length} existing invitation codes available for migration.`);
