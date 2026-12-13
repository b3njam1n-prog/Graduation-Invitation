// Original procedural sound design; no recordings, music, or external assets.
class SoundBank {
 constructor(){this.ctx=null;this.muted=false;this.nodes=[];}
 unlock(){if(this.muted)return;try{if(!this.ctx){const C=window.AudioContext||window.webkitAudioContext;if(!C)return;this.ctx=new C();this.master=this.ctx.createGain();this.master.gain.value=.45;this.master.connect(this.ctx.destination)}this.ctx.resume().catch(()=>{});}catch{}}
 mute(v){this.muted=v;try{localStorage.setItem('graduation-muted',String(v))}catch{}if(this.master)this.master.gain.setTargetAtTime(v?0:.45,this.ctx.currentTime,.03);if(v)this.stop();}
 stop(){for(const n of this.nodes){try{n.stop()}catch{}}this.nodes=[];}
 tone(freq,dur,vol=.09,type='sine',offset=0,endFreq=freq){if(this.muted||!this.ctx)return;const c=this.ctx,t=c.currentTime+offset,o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(freq,t);o.frequency.exponentialRampToValueAtTime(endFreq,t+dur);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+Math.min(.035,dur/3));g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(this.master);o.start(t);o.stop(t+dur+.02);this.nodes.push(o);}
 noise(dur,vol,freq,type='bandpass',offset=0){if(this.muted||!this.ctx)return;const c=this.ctx,t=c.currentTime+offset,b=c.createBuffer(1,Math.ceil(c.sampleRate*dur),c.sampleRate),data=b.getChannelData(0);for(let i=0;i<data.length;i++)data[i]=(Math.random()*2-1)*(.6+.4*Math.sin(i*.047));const src=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();src.buffer=b;f.type=type;f.frequency.value=freq;f.Q.value=.9;g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(vol,t+Math.min(.02,dur/3));g.gain.exponentialRampToValueAtTime(.001,t+dur);src.connect(f);f.connect(g);g.connect(this.master);src.start(t);src.stop(t+dur);this.nodes.push(src);}
 ambience(){[174.61,261.63,349.23].forEach((f,i)=>this.tone(f,5.8,.017,'sine',i*.1));}
 crack(){this.noise(.09,.4,2100);this.noise(.13,.22,4700,'highpass',.06);this.tone(120,.16,.19,'triangle',0,53);[1046,1568,2093].forEach((f,i)=>this.tone(f,.32,.035,'sine',i*.035));}
 ribbon(){this.noise(.7,.055,1600);this.noise(.55,.035,2700,'bandpass',.2);}
 paper(){this.noise(.9,.1,1050);this.noise(.6,.07,2350,'bandpass',.22);}
 whoosh(){this.noise(.8,.08,500,'lowpass');this.tone(210,.55,.045,'sine',0,420);}
 quill(){this.noise(.18,.025,3500,'highpass');}
 chime(i=0){const f=[523.25,587.33,659.25,783.99,880,1046.5,1174.66,1318.51][Math.min(7,i)];this.tone(f,.42,.055);this.tone(f*2,.19,.017,'sine',.015);}
 resolve(){[392,523.25,659.25,783.99].forEach((f,i)=>this.tone(f,1.15,.045,'sine',i*.075));}
}
window.sound=new SoundBank();
