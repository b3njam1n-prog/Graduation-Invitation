// One DOM instance per element. Web Animations API drives the sequence, not video.
const $=id=>document.getElementById(id);
const parts={envelope:$('envelope'),intro:$('intro'),flap:$('flap'),card:$('invitation'),holder:$('card-holder'),ribbon:$('ribbon'),sprig:$('sprig'),intact:$('intact'),upper:document.querySelector('.upper'),lower:$('lower'),finalSeal:$('final-seal'),hint:$('hint'),crumbs:[...document.querySelectorAll('.crumbs i')]};
const settings={speed:1,autoPlay:false}; // true starts automatically, false requires a tap.
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let animations=[],timers=[],generation=0,playing=false; let raf=0, ink=null; const cfg=window.INVITATION; const cleanName=v=>String(v||'').trim().replace(/\s+/g,' ').slice(0,100)||cfg.defaultGuest; const guest=cleanName(document.querySelector('meta[name="guest-name"]').content);
const ease='cubic-bezier(.22,.75,.25,1)';
function animate(el,frames,duration,delay=0,easing=ease){const scale=reduced.matches?0.015:1/settings.speed;const a=el.animate(frames,{duration:duration*scale,delay:delay*scale,easing,fill:'forwards'});animations.push(a);return a;}
function later(fn,ms){const token=generation;timers.push(setTimeout(()=>{if(token===generation)fn()},ms*(reduced.matches?.015:1/settings.speed)));}
function reset(){stopSlider();generation++;cancelAnimationFrame(raf);sound.stop();clearParticles();$('ink-tip').style.opacity=0;$('celebration').hidden=true;$('continue').hidden=true;$('skip').hidden=false;$('card-copy').style.opacity=0;ink=prepareName();if(ink.fallback)ink.fallback.style.opacity=0;window.scrollTo(0,0);animations.forEach(a=>a.cancel());timers.forEach(clearTimeout);animations=[];timers=[];playing=false;parts.flap.style.zIndex='7';parts.holder.style.clipPath='inset(0 -10% 0 -10%)';document.querySelector('.experience').classList.remove('opened');$('open').disabled=false;$('open').setAttribute('aria-expanded','false');}
function openEnvelope(){if(playing)return;if(!ink)ink=prepareName();sound.unlock();if(reduced.matches){showFinal();sound.chime(4);return;}playing=true;sound.ambience();document.querySelector('.experience').classList.add('opened');$('open').disabled=true;$('open').setAttribute('aria-expanded','true');
  animate(parts.hint,[{opacity:1},{opacity:0}],350);
  // 1. The botanical decoration gently travels away from the wax seal.
  animate(parts.sprig,[{transform:'translate(0,0) rotate(0)',opacity:1},{transform:'translate(35%,4%) rotate(9deg)',opacity:1},{transform:'translate(110%,20%) rotate(18deg)',opacity:0}],1550,0);
  // 2. Ribbon relaxes and the seal changes from one piece to two exact halves.
  // Release the silk from its centre; the left and right tails peel out independently.
  document.querySelectorAll('.ribbon-half').forEach((el,i)=>{const d=i?1:-1;animate(el,[{transform:'translate(0,0) rotate(0deg)',opacity:1},{transform:`translate(${d*4}%,8%) rotate(${d*3}deg)`,opacity:1,offset:.28},{transform:`translate(${d*29}%,24%) rotate(${d*13}deg) scaleX(.96)`,opacity:.95,offset:.65},{transform:`translate(${d*76}%,55%) rotate(${d*25}deg)`,opacity:0}],1570,900+i*70);});later(()=>sound.ribbon(),900);
  later(()=>{sound.crack();try{navigator.vibrate?.(25)}catch{};const r=parts.intact.getBoundingClientRect();burst(r.x+r.width/2,r.y+r.height/2,45)},1700);
  animate(parts.intact,[{opacity:1},{opacity:0}],30,1700,'linear');
  animate(parts.upper,[{opacity:0},{opacity:1}],30,1700,'linear');
  animate(parts.lower,[{opacity:0},{opacity:1}],30,1700,'linear');
  parts.crumbs.forEach((el,i)=>{const x=[-45,-25,22,45,8][i],y=[-15,30,-20,38,64][i];animate(el,[{opacity:0,transform:'translate(0,0) scale(.5)'},{opacity:1,offset:.12},{opacity:0,transform:`translate(${x}cqw,${y}cqw) rotate(${i*83+90}deg) scale(.65)`}],1050,1720+i*35);});
  // 3. The flap hinges around its upper edge and passes behind the card.
  later(()=>sound.paper(),1900);
  animate(parts.flap,[{transform:'rotateX(0deg)'},{transform:'rotateX(178deg)'}],1400,1900,'cubic-bezier(.45,.05,.2,1)');
  later(()=>{parts.flap.style.zIndex='2';parts.holder.style.clipPath='none'},2630);
  animate(parts.intro,[{opacity:1,transform:'translateY(0)'},{opacity:0,transform:'translateY(-8%)'}],1150,2400);
  // 4. Move the envelope down as the card slides in the opposite direction.
  later(()=>sound.whoosh(),2800);
  animate(parts.envelope,[{transform:'translateY(0)'},{transform:'translateY(78%)'}],2150,2900);
  animate(parts.card,[{transform:'translateY(78%)',opacity:.25},{transform:'translateY(-77%)',opacity:1}],2200,2800,'cubic-bezier(.18,.6,.2,1)');
  // The opened flap softens away behind the translucent card, while the broken lower seal remains visible.
  animate(parts.flap,[{opacity:1},{opacity:0}],900,3900);
  later(()=>writeName(1900),4800);
  animate($('card-copy'),[{opacity:0,transform:'translateY(7px)'},{opacity:1,transform:'translateY(0)'}],700,6600);
  later(()=>{try{finishReveal()}finally{try{sound.resolve()}catch{}}},7350);
}
// One bounded canvas layer; particles run only while needed.
const canvas=$('sparkles'),ctx=canvas.getContext('2d');let dust=[],particleRaf=0;
function clearParticles(){cancelAnimationFrame(particleRaf);particleRaf=0;dust=[];ctx.clearRect(0,0,canvas.width,canvas.height)}
function burst(x,y,n=6,quill=false){if(reduced.matches)return;const r=canvas.getBoundingClientRect(),ratio=Math.min(devicePixelRatio||1,1.5);if(canvas.width!==Math.round(r.width*ratio)||canvas.height!==Math.round(r.height*ratio)){canvas.width=Math.round(r.width*ratio);canvas.height=Math.round(r.height*ratio)}for(let i=0;i<n&&dust.length<100;i++)dust.push({x:(x-r.x)*ratio,y:(y-r.y)*ratio,vx:quill?(-.2-Math.random()*.95)*ratio:(Math.random()-.5)*2.5,vy:quill?(-.3-Math.random()*1.1)*ratio:-Math.random()*2,life:1,size:quill?(.65+Math.random()*1.5)*ratio:Math.random()*2+1,quill,star:quill&&i===0,color:quill?['#ac7d32','#d8b365','#fff0bb'][i%3]:'#b9944c'});if(!particleRaf)particleRaf=requestAnimationFrame(paintDust)}
function paintDust(){particleRaf=0;ctx.clearRect(0,0,canvas.width,canvas.height);dust=dust.filter(p=>p.life>0);for(const p of dust){p.x+=p.vx;p.y+=p.vy;p.vy+=p.quill?.023:.045;p.life-=p.quill?.022:.025;ctx.globalAlpha=Math.max(0,p.life);ctx.fillStyle=p.color||'#b9944c';ctx.beginPath();if(p.star){const r=p.size*2.2;ctx.moveTo(p.x,p.y-r);ctx.quadraticCurveTo(p.x+r*.18,p.y-r*.18,p.x+r,p.y);ctx.quadraticCurveTo(p.x+r*.18,p.y+r*.18,p.x,p.y+r);ctx.quadraticCurveTo(p.x-r*.18,p.y+r*.18,p.x-r,p.y);ctx.quadraticCurveTo(p.x-r*.18,p.y-r*.18,p.x,p.y-r);ctx.closePath()}else ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fill();}ctx.globalAlpha=1;if(dust.length)particleRaf=requestAnimationFrame(paintDust)}
function writeName(duration){
  // Refit after the web font has had time to load. All text remains centred during the reveal.
  ink=prepareName();const token=generation,start=performance.now(),tip=createQuill();let lastDust=-Infinity,lastChime=-1;
  ink.fallback.style.opacity=1;
  function frame(now){if(token!==generation)return;try{
    const p=Math.min(1,(now-start)/duration),point=revealWrittenName(ink,p),stage=$('stage').getBoundingClientRect();
    tip.style.transform=`translate3d(${point.x-stage.left}px,${point.y-stage.top}px,0)`;
    tip.style.setProperty('--quill-angle',`${point.angle}deg`);tip.style.opacity=p<1?'1':'0';
    if(point.writing&&p<1&&now-lastDust>48){burst(point.x,point.y,3,true);lastDust=now;}
    const note=Math.min(7,Math.floor(p*8));if(note!==lastChime){try{sound.chime(note);sound.quill()}catch{}lastChime=note;}
    if(p<1)raf=requestAnimationFrame(frame);else showWrittenName(ink);
  }catch{ink=plainName(guest);showWrittenName(ink);tip.style.opacity=0;}}
  revealWrittenName(ink,0);raf=requestAnimationFrame(frame);
}
function fullName(){cancelAnimationFrame(raf);if(!ink)ink=prepareName();fitName(ink);showWrittenName(ink);$('ink-tip').style.opacity=0;}
// Preserve the original bottom-22% layout as the reference, then halve the gap.
function positionExplore(){
  const button=$('continue');
  if(button.hidden)return;
  const stage=$('stage').getBoundingClientRect();
  const venue=$('card-map').getBoundingClientRect();
  const oldTop=stage.height*.78-button.getBoundingClientRect().height;
  const venueBottom=venue.bottom-stage.top;
  const gap=oldTop-venueBottom;
  button.style.top=`${venueBottom+Math.max(0,gap)/2}px`;
  button.style.bottom='auto';
}
window.addEventListener('resize',()=>{if(ink)fitName(ink);positionExplore();});
if(document.fonts)document.fonts.ready.then(()=>{if(ink)fitName(ink);positionExplore();}).catch(()=>{});
function finishReveal(){try{fullName()}catch{ink=plainName(guest);ink.fallback.style.opacity=1}finally{$('celebration').hidden=false;$('continue').hidden=false;$('skip').hidden=true;positionExplore();startSlider();}}
function showFinal(){reset();playing=true;document.querySelector('.experience').classList.add('opened');$('open').disabled=true;$('open').setAttribute('aria-expanded','true');const set=(el,props)=>{const a=el.animate([props,props],{duration:1,fill:'forwards'});a.finish();animations.push(a)};set(parts.hint,{opacity:0});set(parts.sprig,{opacity:0});document.querySelectorAll('.ribbon-half').forEach(e=>set(e,{opacity:0}));set(parts.intact,{opacity:0});set(parts.flap,{opacity:0,transform:'rotateX(178deg)'});set(parts.lower,{opacity:1});set(parts.finalSeal,{opacity:0});parts.flap.style.zIndex='2';parts.holder.style.clipPath='none';set(parts.intro,{opacity:0});set(parts.envelope,{transform:'translateY(78%)'});set(parts.card,{transform:'translateY(-77%)',opacity:1});set($('card-copy'),{opacity:1});finishReveal();}
function replay(){reset();openEnvelope()}
$('open').addEventListener('click',openEnvelope);$('replay').addEventListener('click',replay);$('replay-bottom').addEventListener('click',replay);$('skip').addEventListener('click',showFinal);$('continue').addEventListener('click',()=>$('celebration').scrollIntoView({behavior:reduced.matches?'instant':'smooth'}));
// Portrait carousel: each photo is held for 10 seconds, while the section is visible.
const slides=[...document.querySelectorAll('.portrait-slide')];
let slideIndex=0,slideTimer=0,sliderEnabled=false,sliderVisible=false;
function showSlide(index){slideIndex=(index+slides.length)%slides.length;slides.forEach((el,i)=>{el.classList.toggle('active',i===slideIndex);el.setAttribute('aria-hidden',String(i!==slideIndex))});}
function scheduleSlide(){clearInterval(slideTimer);slideTimer=0;if(sliderEnabled&&sliderVisible&&!document.hidden&&!reduced.matches)slideTimer=setInterval(()=>showSlide(slideIndex+1),10000);}
function startSlider(){sliderEnabled=true;showSlide(0);scheduleSlide();}
function stopSlider(){sliderEnabled=false;clearInterval(slideTimer);slideTimer=0;}
document.addEventListener('visibilitychange',scheduleSlide);if('IntersectionObserver' in window){new IntersectionObserver(entries=>{sliderVisible=entries[0].isIntersecting;scheduleSlide()},{threshold:.25}).observe(document.querySelector('.portrait-slides'));}else sliderVisible=true;
$('graduand').textContent=cfg.graduand;
$('letter-guest').textContent=guest;
$('event-date').textContent=cfg.date;
$('event-time').textContent=cfg.time;
$('venue-name').textContent=cfg.venue;
$('venue').href=cfg.mapUrl;
$('map-action').href=cfg.mapUrl;
$('card-map').href=cfg.mapUrl;
if(cfg.calendarUrl)document.querySelectorAll('[data-calendar]').forEach(a=>a.href=cfg.calendarUrl);
reset();if(reduced.matches)showFinal();reduced.addEventListener?.('change',()=>{if(reduced.matches)showFinal();else reset()});
