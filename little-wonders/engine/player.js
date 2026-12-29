// Scene module exposes createEpisode(tools) -> {duration,render(ctx,t),impact,title}
// Works locally from file:// with no server or dependencies.
(function(root){
'use strict';
const T=root.SceneTools,stage=document.getElementById('stage'),S=T.S;
stage.width=T.W*S;stage.height=T.H*S;const ctx=stage.getContext('2d',{alpha:false});ctx.scale(S,S);
const e=root.createEpisode(T),D=e.duration;
let running=true,position=0,start=performance.now(),previous=0;
let sound=false,audioCtx=null,noise=null;
const seek=document.getElementById('seek'),play=document.getElementById('play'),snd=document.getElementById('sound'),time=document.getElementById('time');
seek.max=D;document.title=e.title+' — Little Wonders';
function render(t){position=T.clamp(t,0,D);e.render(ctx,position);T.fade(ctx,position,D);seek.value=position;time.value=position.toFixed(1)+' / '+D.toFixed(1);}
function oneShot(kind){
 if(!sound||!audioCtx)return;
 const c=audioCtx,now=c.currentTime,g=c.createGain();g.connect(c.destination);
 // Non-musical original sound effects: short airy noise and a single damped resonant chime.
 if(kind==='impact'){
  const src=c.createBufferSource(),lp=c.createBiquadFilter();src.buffer=noise;lp.type='lowpass';lp.frequency.value=950;
  src.connect(lp);lp.connect(g);g.gain.setValueAtTime(.0001,now);g.gain.exponentialRampToValueAtTime(.12,now+.045);g.gain.exponentialRampToValueAtTime(.0001,now+.44);src.start(now);src.stop(now+.45);
 }
 const osc=c.createOscillator(),vg=c.createGain();osc.type='sine';osc.frequency.value=kind==='impact'?700:950;osc.connect(vg);vg.connect(c.destination);
 vg.gain.setValueAtTime(.0001,now);vg.gain.exponentialRampToValueAtTime(kind==='impact'?.05:.028,now+.025);vg.gain.exponentialRampToValueAtTime(.0001,now+.85);osc.start(now);osc.stop(now+.86);
}
let amb=null,ambGain=null;
function ambient(on){
 if(!audioCtx)return;
 if(on&&!amb){amb=audioCtx.createBufferSource();amb.buffer=noise;amb.loop=true;const f=audioCtx.createBiquadFilter();f.type='lowpass';f.frequency.value=380;ambGain=audioCtx.createGain();ambGain.gain.value=.018;amb.connect(f);f.connect(ambGain);ambGain.connect(audioCtx.destination);amb.start();}
 if(!on&&amb){amb.stop();amb=null;ambGain=null;}
}
snd.addEventListener('click',async()=>{
 sound=!sound;snd.textContent=sound?'♪':'♩';snd.setAttribute('aria-label',sound?'Mute':'Enable sound');
 if(sound){try{if(!audioCtx){const A=root.AudioContext||root.webkitAudioContext;audioCtx=new A();const n=audioCtx.sampleRate*2;noise=audioCtx.createBuffer(1,n,audioCtx.sampleRate);let r=T.K.rng(245);for(let i=0;i<n;i++)noise.getChannelData(0)[i]=(r()-.5)*2;}await audioCtx.resume();ambient(running);}catch{sound=false;snd.textContent='♩';}}
 else ambient(false);
});
function toggle(){running=!running;play.textContent=running?'Ⅱ':'▶';if(running){if(position>=D)position=0;start=performance.now()-position*1000;}ambient(sound&&running);}
play.addEventListener('click',toggle);stage.addEventListener('click',toggle);
seek.addEventListener('input',()=>{if(running)toggle();render(+seek.value);previous=position;});
document.getElementById('restart').addEventListener('click',()=>{start=performance.now();previous=0;render(0);if(!running)toggle();});
document.addEventListener('keydown',ev=>{if(ev.code==='Space'&&ev.target?.tagName!=='INPUT'&&ev.target?.tagName!=='BUTTON'){ev.preventDefault();toggle();}});
function tick(now){requestAnimationFrame(tick);if(!running)return;let t=(now-start)/1000;if(t>=D){t=0;start=now;previous=0;}if(previous<e.impact&&t>=e.impact)oneShot('impact');if(previous<D-1&&t>=D-1)oneShot('glint');render(t);previous=t;}
root.episodePlayer={duration:D,ready:true,renderAt(t){running=false;render(t)}};
render(0);requestAnimationFrame(tick);
})(window);
