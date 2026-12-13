// V9.3: two-line serif names, progressively revealed by a vector feather quill.
const NAME_WRAP_LIMIT = 20;
const NAME_FONT = '"Cormorant Garamond", Georgia, "Times New Roman", serif';
function splitDisplayName(name, measure = s => Array.from(s).length) {
  const clean = String(name || '').trim().replace(/\s+/g,' ');
  const chars = Array.from(clean);
  if (chars.length <= NAME_WRAP_LIMIT) return clean;
  const words = clean.split(' ');
  if (words.length === 1) { const middle = Math.ceil(chars.length / 2); return chars.slice(0,middle).join('')+'\n'+chars.slice(middle).join(''); }
  let best = 1, score = Infinity;
  for (let i=1; i<words.length; i++) {
    const a = words.slice(0,i).join(' '), b = words.slice(i).join(' ');
    const cost = Math.max(measure(a),measure(b)) + .06*Math.abs(measure(a)-measure(b));
    if(cost < score){best=i; score=cost;}
  }
  return words.slice(0,best).join(' ')+'\n'+words.slice(best).join(' ');
}
function createQuill(){
  const tip=document.getElementById('ink-tip');
  if(!tip.querySelector('svg')){
    // Nib ends at (7,114); artwork extends up and to the right.
    tip.innerHTML=`<svg viewBox="0 0 80 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="quill-plume" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fffdf3"/><stop offset=".42" stop-color="#eadcc0"/><stop offset=".76" stop-color="#c4a875"/><stop offset="1" stop-color="#9d7d45"/></linearGradient>
      <linearGradient id="quill-shaft"><stop stop-color="#8a6832"/><stop offset=".48" stop-color="#f8e3a5"/><stop offset="1" stop-color="#99703a"/></linearGradient>
    </defs>
    <path d="M17 98C9 81 13 65 22 52L28 57 25 46C33 32 46 17 72 5 73 20 69 34 62 45L52 48 59 50C53 61 46 69 37 76L27 77 32 82C27 89 22 94 17 98Z" fill="url(#quill-plume)" stroke="#b69a68" stroke-width=".75"/>
    <g fill="none" stroke="#a78c5b" stroke-width=".75" opacity=".65" stroke-linecap="round"><path d="M21 86Q16 78 19 69M27 77Q21 65 24 57M34 65Q27 53 31 43M42 53Q37 42 40 32M50 42Q47 31 49 23M57 31L57 17M64 20L65 10"/><path d="M21 87Q29 85 34 81M27 77Q39 76 45 69M35 65Q48 63 55 55M43 53Q55 51 62 44M51 41Q63 36 68 30M59 29Q67 23 71 16"/></g>
    <path d="M7 114Q28 68 69 9" fill="none" stroke="#997744" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M10 108Q30 66 69 9" fill="none" stroke="#f1d99b" stroke-width=".85" stroke-linecap="round"/>
    <path d="M7 114 9 100 14 94 17 97 15 105Z" fill="url(#quill-shaft)" stroke="#947141" stroke-width=".65"/>
    <path d="M7 114 12 103" stroke="#76562b" stroke-width=".8" stroke-linecap="round"/>
    </svg>`;
    document.getElementById('stage').appendChild(tip);
  }
  return tip;
}
function fitName(model){
  const wrap=document.getElementById('name-wrap');
  const stage=document.getElementById('stage');
  const max=stage.clientWidth*(model.rows.length===2?.072:.078);
  const style=getComputedStyle(wrap);
  const available=Math.max(1,wrap.clientWidth-parseFloat(style.paddingLeft)-parseFloat(style.paddingRight));
  model.fallback.style.fontSize=`${max}px`;
  const widest=Math.max(1,...model.rows.map(r=>r.getBoundingClientRect().width));
  const size=Math.min(max,max*(available*.96)/widest);
  model.fallback.style.fontSize=`${Math.max(.5,size)}px`;
}
function plainName(name){
  const svg=document.getElementById('guest-ink'),fallback=document.getElementById('name-fallback');
  svg.setAttribute('hidden','');
  fallback.hidden=false;
  fallback.style.fontFamily=NAME_FONT;
  const context=document.createElement('canvas').getContext('2d');
  if(context) context.font=`italic 600 32px ${NAME_FONT}`;
  const displayText=splitDisplayName(name,context?s=>context.measureText(s).width:undefined);
  const rows=displayText.split('\n').map(text=>{const span=document.createElement('span');span.className='written-line';span.textContent=text;return span;});
  fallback.replaceChildren(...rows);
  fallback.style.setProperty('--name-lines',String(rows.length));
  const model={fallback,rows,displayText};
  fitName(model);
  return model;
}
function prepareName(){createQuill();return plainName(guest);}
function showWrittenName(model){model.rows.forEach(row=>row.style.clipPath='none');model.fallback.style.opacity=1;}
function revealWrittenName(model,p){
  const rects=model.rows.map(r=>r.getBoundingClientRect());
  const stages=[]; const travel=rects.length===2?.12:0;
  const total=rects.reduce((n,r)=>n+r.width,0)||1;
  let t=0;
  rects.forEach((r,i)=>{const duration=(1-travel)*r.width/total;stages.push({start:t,end:t+duration});t+=duration+(i===0?travel:0);});
  model.rows.forEach((row,i)=>{const s=stages[i], progress=Math.max(0,Math.min(1,(p-s.start)/(s.end-s.start)));row.style.clipPath=progress>=1?'none':`inset(-3px ${(1-progress)*100}% -3px -3px)`;});
  const i=stages.findIndex(s=>p>=s.start&&p<=s.end);
  const baseline=r=>r.top+r.height*.78;
  if(i>=0){const r=rects[i],s=stages[i],f=Math.max(0,Math.min(1,(p-s.start)/(s.end-s.start)));return {x:r.left+r.width*f,y:baseline(r)+Math.sin(f*34)*.65,angle:Math.sin(f*27)*3,writing:true};}
  if(rects.length===2&&p<stages[1].start){const a=rects[0],b=rects[1],u=Math.max(0,Math.min(1,(p-stages[0].end)/travel)),e=u*u*(3-2*u);return {x:a.right+(b.left-a.right)*e,y:baseline(a)+(baseline(b)-baseline(a))*e-Math.sin(u*Math.PI)*13,angle:-Math.sin(u*Math.PI)*14,writing:false};}
  const r=rects[rects.length-1];return {x:r.right,y:baseline(r),angle:0,writing:false};
}
