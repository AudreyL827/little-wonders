// Shared staging, material primitives and deterministic motion tools.
(function(root){
'use strict';
const K=root.LittleWonders,W=720,H=960,S=K.scale,TAU=Math.PI*2;
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),smooth=K.smooth,mix=K.mix;
const easeOut=t=>1-Math.pow(1-clamp(t),3);
const circle=(g,x,y,r)=>{g.moveTo(x+r,y);g.arc(x,y,r,0,TAU)};
const polygon=(g,p)=>{g.moveTo(p[0][0],p[0][1]);for(let i=1;i<p.length;i++)g.lineTo(...p[i]);g.closePath();};
const pathShape=(w,h,path,opts={})=>({image:K.shape(w,h,path,opts),w,h});
function draw(g,s,x,y,alpha=1,rot=0,sx=1,sy=sx){
 if(alpha<=.001)return;
 g.save();g.globalAlpha=clamp(alpha);g.translate(x,y);g.rotate(rot);g.scale(sx,sy);g.drawImage(s.image,-s.w/2,-s.h/2,s.w,s.h);g.restore();
}
function stroke(g,points,width=1,alpha=.7,soft=true){
 if(alpha<.002||points.length<2)return;
 g.save();g.globalCompositeOperation='screen';g.lineCap='round';g.lineJoin='round';
 const paint=(w,a)=>{g.globalAlpha=clamp(a);g.strokeStyle='#f3f8ff';g.lineWidth=w;g.beginPath();g.moveTo(...points[0]);for(let i=1;i<points.length;i++)g.lineTo(...points[i]);g.stroke();};
 if(soft)paint(width*3.6,alpha*.12);paint(width,alpha);g.restore();
}
function curve(g,fn,width,alpha,steps=36){const p=[];for(let i=0;i<=steps;i++)p.push(fn(i/steps));stroke(g,p,width,alpha);}
function dot(g,o,x,y,r,a=1){if(a<.002)return;const R=Math.max(1,r*2.6);g.save();g.globalCompositeOperation='screen';g.globalAlpha=clamp(a);g.drawImage(o.glow,x-R,y-R,2*R,2*R);g.restore();}
function spark(g,o,x,y,r,a=1){if(a<.002)return;const R=Math.max(1,r*2.6);g.save();g.globalCompositeOperation='screen';g.globalAlpha=clamp(a);g.drawImage(o.star,x-R,y-R,2*R,2*R);g.restore();}
function ring(g,x,y,rx,ry,a,w=1){if(a<.002)return;curve(g,u=>[x+rx*Math.cos(TAU*u),y+ry*Math.sin(TAU*u)],w,a,72);}
function cloudDust(g,o,particles,t,alpha=1){
 for(const p of particles){const q=(t-p.born)/p.life;if(q<0||q>1)continue;const dt=t-p.born;
  const x=p.x+p.vx*dt,y=p.y+p.vy*dt+10*dt*dt;dot(g,o,x,y,p.r,alpha*Math.sin(Math.PI*clamp(q))*.9);
 }
}
function dust(seed,x,y,born,count,spd=38,life=1.4){const R=K.rng(seed);return Array.from({length:count},()=>{const a=R()*TAU,v=spd*(.3+R());return{x:x+(R()-.5)*20,y:y+(R()-.5)*20,born:born+R()*.23,life:life*(.65+R()*.7),vx:Math.cos(a)*v,vy:Math.sin(a)*v,r:.5+R()*2.1}});}
function stage(seed=19041){return {bg:K.background(W,H,seed),optics:K.makeOptics(),stars:K.starField(W,H,seed+11,155)}}
function backdrop(g,B,t,blue=1,stars=blue,dark=0){
 g.globalAlpha=1;g.globalCompositeOperation='source-over';g.drawImage(B.bg.gray,0,0,W,H);
 if(blue>0){g.globalAlpha=clamp(blue);g.drawImage(B.bg.blue,0,0,W,H);}
 g.globalAlpha=1;if(stars>0)K.drawStars(g,B.stars,B.optics,t,clamp(stars));
 if(dark>0){g.fillStyle='rgba(8,0,8,'+clamp(dark)+')';g.fillRect(0,0,W,H);}
}
function fade(g,t,duration){let a=Math.max(1-smooth(.015,.18,t),smooth(duration-.6,duration-.03,t));if(a>0){g.fillStyle='rgba(8,0,8,'+a+')';g.fillRect(0,0,W,H);}}
function finalGlint(g,o,t,d,x,y){const a=smooth(d-1.12,d-.92,t)*(1-smooth(d-.8,d-.5,t));spark(g,o,x,y,4.5,a);}
root.SceneTools={K,W,H,S,TAU,clamp,smooth,mix,easeOut,circle,polygon,pathShape,draw,stroke,curve,dot,spark,ring,cloudDust,dust,stage,backdrop,fade,finalGlint};
})(typeof window==='undefined'?globalThis:window);
