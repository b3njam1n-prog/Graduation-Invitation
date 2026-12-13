const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = __dirname;
const port = Number(process.env.PORT || 5173);
const types = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.svg':'image/svg+xml','.ics':'text/calendar; charset=utf-8'};
const allowed = new Set(['index.html','style.css','script.js','config.js','audio.js','handwriting.js','graduation.ics']);
const server = http.createServer((req,res)=>{
  if (!['GET','HEAD'].includes(req.method)) {res.writeHead(405).end();return;}
  let name;
  try { name = decodeURIComponent(new URL(req.url,'http://localhost').pathname).replace(/^\//,'') || 'index.html'; } catch {res.writeHead(400).end();return;}
  if (!(allowed.has(name) || /^assets\/[\w.-]+\.(png|jpe?g|svg|webp)$/i.test(name))) {res.writeHead(404).end('Not found');return;}
  fs.readFile(path.join(root,name),(err,data)=>{
    if (err) {res.writeHead(404).end('Not found');return;}
    res.writeHead(200,{'Content-Type':types[path.extname(name)] || 'application/octet-stream','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});
    res.end(req.method==='HEAD'?undefined:data);
  });
});
server.on('error',err=>{console.error(err.message);process.exitCode=1;});
server.listen(port,'127.0.0.1',()=>console.log(`Invitation preview: http://localhost:${port}\nPress Ctrl+C to stop.`));
