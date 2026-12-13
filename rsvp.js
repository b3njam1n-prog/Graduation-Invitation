(()=>{
 const section=document.querySelector('.rsvp'), feedback=document.getElementById('rsvp-feedback'), buttons=[...section.querySelectorAll('[data-rsvp]')];
 const code=document.querySelector('meta[name="invitation-code"]')?.content||'';
 let current=document.querySelector('meta[name="rsvp-status"]')?.content||'pending',busy=false;
 function paint(){section.dataset.answered=String(current!=='pending');buttons.forEach(b=>{b.setAttribute('aria-pressed',String(b.dataset.rsvp===current));b.disabled=busy||!code;});}
 function message(text,error=false){feedback.textContent=text;feedback.classList.toggle('error',error);}
 function saved(){message(current==='attending'?'Thank you! We look forward to celebrating with you. You can change your response here.':current==='declined'?'Thank you for letting us know. You can change your response here.':'');}
 paint();if(!code){message('Preview only. Responses can be saved from a personal invitation link.');return;}saved();
 buttons.forEach(b=>b.addEventListener('click',async()=>{if(busy)return;busy=true;paint();message('Saving your response…');try{
 const res=await fetch('/.netlify/functions/rsvp',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({code,status:b.dataset.rsvp}),cache:'no-store'});
 const data=await res.json();if(!res.ok||!['attending','declined'].includes(data.status))throw Error(data.error||'Unable to save. Please try again.');current=data.status;saved();
 }catch(e){message('Your response could not be confirmed. Please try again. '+(e.message||''),true);}finally{busy=false;paint();}}));
})();
