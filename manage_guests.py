#!/usr/bin/env python3
"""Owner-only guest management. No dependencies; Python 3.9+. Never publish this tool or guest list."""
import argparse, html, json, re, secrets, shutil
from pathlib import Path
ROOT=Path(__file__).resolve().parent
REGISTRY=ROOT/'guests.private.json'
DIST=ROOT/'dist'
TOKEN=re.compile(r'[A-Za-z0-9_-]{32}')
def load():
    return json.loads(REGISTRY.read_text(encoding='utf-8')) if REGISTRY.exists() else {}
def save(guests):
    REGISTRY.write_text(json.dumps(guests,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
def name(value):
    value=' '.join(value.split())
    if not 1<=len(value)<=100: raise SystemExit('Enter a guest name of 1–100 characters.')
    return value
def build(guests):
    if DIST.exists(): shutil.rmtree(DIST)
    DIST.mkdir()
    (DIST/'assets').mkdir()
    for p in (ROOT/'assets').iterdir():
        if p.is_file() and p.suffix.lower() in ('.webp','.svg'):
            shutil.copy2(p,DIST/'assets'/p.name)
    for f in ('style.css','script.js','config.js','audio.js','handwriting.js','graduation.ics','_headers'):
        shutil.copy2(ROOT/f,DIST/f)
    template=(ROOT/'index.html').read_text(encoding='utf-8')
    for token,guest in guests.items():
        if not TOKEN.fullmatch(token): raise SystemExit('Invalid guest token in registry.')
        page=template.replace('<head>','<head><base href="../../">',1).replace('<meta name="guest-name" content="Guest">',f'<meta name="guest-name" content="{html.escape(guest,quote=True)}">',1)
        d=DIST/'invite'/token;d.mkdir(parents=True);(d/'index.html').write_text(page,encoding='utf-8')
    (DIST/'index.html').write_text('''<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Private invitation</title><body style="margin:0;background:#f4eee2;color:#68583f;font:18px Georgia,serif;display:grid;min-height:100vh;place-items:center;text-align:center"><main style="padding:30px"><p>❧</p><h1 style="font-weight:normal">A personal invitation</h1><p>Please open the individual invitation link sent to you by the host.</p></main></body></html>''',encoding='utf-8')
    (DIST/'robots.txt').write_text('User-agent: *\nDisallow: /\n')
    print(f'Built {len(guests)} guest invitation(s) in dist/.')
def main():
    parser=argparse.ArgumentParser(description=__doc__);parser.add_argument('--site',default='',help='Published site URL, e.g. https://your-site.netlify.app');sub=parser.add_subparsers(dest='command',required=True)
    add=sub.add_parser('add');add.add_argument('name');edit=sub.add_parser('rename');edit.add_argument('token');edit.add_argument('name');remove=sub.add_parser('remove');remove.add_argument('token');sub.add_parser('list');sub.add_parser('build')
    args=parser.parse_args();guests=load()
    def url(token): return args.site.rstrip('/')+'/invite/'+token+'/'
    if args.command=='list':
        for token,guest in guests.items(): print(f'{guest}\t{token}\t{url(token)}')
        return
    if args.command=='add':
        guest=name(args.name);token=secrets.token_urlsafe(24);guests[token]=guest;save(guests);print(f'{guest}: {url(token)}')
    if args.command in ('rename','remove'):
        if args.token not in guests: raise SystemExit('Unknown invitation token.')
        if args.command=='rename': guests[args.token]=name(args.name);print(f'{guests[args.token]}: {url(args.token)}')
        else: del guests[args.token]
        save(guests)
    build(guests)
if __name__=='__main__': main()
