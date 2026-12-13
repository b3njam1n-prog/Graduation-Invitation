// Original single-line italic pen paths, nominal baseline 34, ascender 5.
// Every glyph is drawn with stroke-dashoffset; spaces advance without drawing.
const glyphs = {
 A:[26,'M0 34 Q9 21 23 4 Q20 22 21 34 Q23 37 28 30 M7 25 Q15 23 25 24'],B:[24,'M1 34 Q8 18 9 5 M3 8 Q16 -1 22 7 Q28 16 9 20 Q29 17 23 29 Q18 38 1 34'],C:[24,'M24 9 Q22 -1 12 5 Q2 11 2 24 Q2 39 16 34 Q22 32 25 26'],D:[26,'M1 34 Q9 19 10 5 M3 8 Q20 -2 25 11 Q32 32 10 35 L1 34'],E:[24,'M24 7 Q17 -1 8 7 Q1 14 14 18 Q3 17 1 27 Q0 39 20 33 L25 28'],F:[24,'M0 34 Q10 19 12 5 M1 8 Q11 0 26 5 M5 19 Q14 15 23 17'],G:[27,'M25 7 Q20 -1 10 6 Q1 13 2 26 Q3 39 18 32 Q24 29 24 21 L15 22 M24 22 Q20 36 18 40'],H:[27,'M0 34 Q9 16 10 5 M18 34 Q24 18 28 4 M5 20 Q16 17 24 19'],I:[14,'M2 7 Q8 3 17 5 M12 5 Q9 20 4 34 M0 34 Q8 31 13 33'],J:[21,'M7 7 Q14 3 24 5 M20 5 Q16 22 12 32 Q8 43 0 33'],K:[26,'M1 34 Q8 18 10 5 M26 4 Q19 16 7 21 Q17 18 19 29 Q20 36 26 31'],L:[23,'M1 34 Q9 19 11 6 Q13 0 16 3 Q19 10 6 23 M1 34 Q13 28 24 33'],M:[34,'M0 34 Q8 19 12 4 L15 29 Q24 15 31 4 L27 34 Q31 37 35 31'],N:[28,'M1 34 Q8 19 11 5 Q16 19 22 34 Q25 17 31 4'],O:[28,'M23 5 Q13 -2 6 10 Q-2 23 5 32 Q13 40 24 27 Q34 13 23 5 Q19 3 15 6'],P:[25,'M1 34 Q9 17 10 5 M2 8 Q20 -3 25 9 Q29 20 8 22'],Q:[28,'M23 5 Q13 -2 6 10 Q-2 23 5 32 Q13 40 24 27 Q34 13 23 5 M15 26 Q23 35 29 38'],R:[26,'M1 34 Q9 17 10 5 M2 8 Q20 -3 25 9 Q29 20 8 21 Q18 20 19 29 Q20 36 27 31'],S:[23,'M24 8 Q20 -2 9 5 Q0 13 13 19 Q28 25 17 33 Q7 39 0 30'],T:[24,'M0 8 Q12 1 28 5 M16 5 Q10 20 7 34'],U:[27,'M8 5 Q0 20 2 29 Q6 40 17 29 Q23 18 27 5 Q23 22 22 31 Q23 36 28 32'],V:[26,'M4 5 Q3 22 8 34 Q22 19 28 4'],W:[35,'M4 5 Q2 24 7 34 Q17 21 20 9 Q17 28 22 34 Q32 20 37 4'],X:[26,'M5 5 Q13 18 20 34 M28 4 Q17 20 0 34'],Y:[26,'M4 5 Q5 19 13 22 M28 4 Q15 19 9 34 Q4 44 0 38'],Z:[25,'M1 8 Q13 2 26 5 Q13 19 1 34 Q14 31 25 34 M6 19 L21 18'],
 a:[17,'M14 17 Q7 11 2 23 Q-1 33 6 34 Q12 34 16 18 Q12 30 14 34 Q17 36 20 30'],b:[17,'M0 33 Q8 15 9 5 Q9 0 6 4 Q1 12 2 24 Q4 13 12 16 Q20 19 13 29 Q8 36 2 32 L18 29'],c:[15,'M15 18 Q9 12 3 20 Q-3 31 6 34 Q12 34 17 28'],d:[18,'M14 18 Q8 11 2 23 Q-1 34 7 34 Q14 32 19 6 Q21 -1 17 6 Q12 20 14 31 Q15 37 21 29'],e:[15,'M1 25 Q17 22 13 17 Q8 10 2 21 Q-3 33 7 34 Q13 34 17 28'],f:[13,'M0 35 Q6 18 11 6 Q15 -3 17 3 Q19 10 8 16 Q5 26 4 38 Q2 46 -3 42 M0 20 L16 18'],g:[17,'M14 18 Q7 11 2 23 Q-1 34 7 34 Q13 31 17 17 Q13 35 7 43 Q0 49 0 41 Q2 35 17 30'],h:[18,'M0 34 Q8 14 10 5 Q11 -1 7 4 Q1 15 2 29 Q12 12 16 18 Q19 21 14 32 Q14 37 20 29'],i:[9,'M5 18 Q0 29 2 33 Q5 36 11 29 M7 11 l1 -1'],j:[10,'M6 18 Q2 34 -2 42 Q-8 49 -8 41 Q-6 35 11 29 M9 10 l1 -1'],k:[16,'M0 34 Q8 14 10 5 Q11 -1 7 4 Q1 15 2 29 M16 16 Q13 22 4 25 Q12 23 12 32 Q14 37 19 29'],l:[9,'M0 33 Q9 18 11 6 Q12 -1 8 4 Q1 14 1 29 Q1 38 12 28'],m:[26,'M0 34 Q4 23 4 17 L3 29 Q12 13 15 17 Q17 19 12 32 Q22 14 26 18 Q29 21 24 31 Q25 36 30 29'],n:[18,'M0 34 Q4 24 4 17 L3 29 Q13 12 17 18 Q20 22 15 31 Q16 36 21 29'],o:[17,'M14 17 Q7 12 2 22 Q-2 32 7 34 Q15 34 17 23 Q18 17 12 16 Q7 19 13 24 L20 24'],p:[18,'M4 18 L-3 45 M2 29 Q12 12 16 18 Q21 25 12 32 Q7 37 4 31 L19 28'],q:[17,'M14 18 Q7 11 2 23 Q-1 34 7 34 Q12 32 17 17 Q12 36 9 44 Q14 37 20 29'],r:[14,'M0 34 Q4 24 4 17 L4 27 Q10 13 15 18 L18 20'],s:[14,'M0 29 Q7 20 9 15 Q8 22 13 27 Q17 34 6 34 Q0 34 1 30 L17 29'],t:[12,'M9 9 Q4 23 3 30 Q1 39 15 28 M0 19 L15 17'],u:[18,'M5 17 Q-2 32 5 34 Q12 35 17 17 Q12 31 15 34 Q18 36 21 29'],v:[17,'M3 17 Q0 30 6 34 Q16 27 17 17 Q17 25 21 24'],w:[24,'M4 17 Q-1 31 6 34 Q13 28 15 18 Q10 34 17 34 Q23 29 25 17 Q24 25 29 24'],x:[16,'M3 17 Q7 20 11 31 Q13 36 19 30 M17 17 L0 34'],y:[17,'M4 17 Q-2 32 6 34 Q13 31 17 17 Q13 35 6 43 Q0 49 -1 41 Q1 35 19 29'],z:[16,'M1 20 Q7 14 16 18 L0 34 Q9 31 17 34'], '-':[12,'M1 24 L11 23'],"'":[7,'M5 6 L2 13'], ' ':[11,'']
};
const ns='http://www.w3.org/2000/svg';
function makeHandwriting(name){
 const svg=document.getElementById('guest-ink'),fallback=document.getElementById('name-fallback');
 svg.replaceChildren();
 svg.setAttribute('aria-label',name);
 fallback.textContent=name;
 const chars=Array.from(name), count=chars.length;
 fallback.style.setProperty('--name-length', String(count));
 if(chars.some(c=>!glyphs[c]))return plainName(name);
 svg.removeAttribute('hidden');
 fallback.hidden=true;
 const width = chars.reduce((s,c)=>s+glyphs[c][0]+1,0);
 const w = Math.max(width+18,200), h = 54;
 svg.setAttribute('viewBox',`0 0 ${w} ${h}`);
 let segments=[], length=0, x=(w-width)/2;
 for(const c of chars){
   const [advance,d]=glyphs[c];
   if(d){
     const path=document.createElementNS(ns,'path');
     path.setAttribute('d',d);
     path.setAttribute('transform',`translate(${x} 2)`);
     svg.append(path);
     const len=path.getTotalLength();
     path.style.strokeDasharray=`${len} ${len}`;
     path.style.strokeDashoffset=len;
     segments.push({path,len,start:length});
     length+=len;
   }
   x += advance + 1;
 }
 return {segments,length,svg};
}

function plainName(name){const svg=document.getElementById('guest-ink'),fallback=document.getElementById('name-fallback'),wrap=document.getElementById('name-wrap');svg.hidden=true;svg.setAttribute('hidden','');fallback.hidden=false;fallback.textContent=name;const width=wrap.clientWidth*.91;const max=document.getElementById('stage').clientWidth*.047;const ctx=document.createElement('canvas').getContext('2d');let size=max;if(ctx){ctx.font=`italic ${max}px Georgia`;size=Math.min(max,max*width/Math.max(1,ctx.measureText(name).width));}fallback.style.fontSize=`${Math.max(1,size)}px`;return {fallback,segments:[],length:0};}
function prepareName(){try{return makeHandwriting(guest)}catch{return plainName(guest)}}
