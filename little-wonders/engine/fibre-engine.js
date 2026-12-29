
/*
  Shared directional pencil-fibre renderer.
  All marks are deterministic: an orientation field + seeded variation.
  This is an original procedural material, not a photographic fabric tile.
*/
(function(root){
'use strict';
function rng(seed){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}}
const S=Number(root.rainRenderScale)||1;
const clamp=(a)=>Math.min(255,Math.max(0,a));
function makeLayer(w,h){const c=document.createElement('canvas');c.width=w*S;c.height=h*S;c.getContext('2d').scale(S,S);return c}
function direction(x,y,w,h,mode){
  const xn=x/w,yn=y/h;
  if(mode==='cloud'){
    // Sideways-biased brush marks curve gently along the crest.
    return .83+.46*Math.sin(5*xn+2*yn)+.16*Math.cos(8*yn-3*xn);
  }
  if(mode==='brush')return .30+.28*Math.sin(7*xn-4*yn);
  // Near-vertical hatching with subtle variations of pencil direction.
  return 1.20 + .12*Math.sin(6*xn+5*yn)+.08*Math.cos(11*xn-7*yn)+.11*Math.sin(15*xn+13*yn);
}
function fibreField(w,h,mode,seed){
  const c=makeLayer(w,h),g=c.getContext('2d'),rand=rng(seed);
  g.fillStyle='#787878';g.fillRect(0,0,w,h);
  const density=mode==='background'?.62:.83;
  const n=Math.floor(w*h*density);
  // Dense short pencil strokes, organised into batches for fast caching.
  for(let k=0;k<18;k++){
    const light=k>8;
    const strength=.12+(k%9)*.033;
    g.strokeStyle=light?'rgba(252,252,252,'+strength+')':'rgba(5,5,5,'+strength+')';
    g.lineWidth=.38+(k%4)*.15;
    g.beginPath();
    for(let i=0;i<Math.ceil(n/18);i++){
      const x=rand()*w,y=rand()*h;
      const angle=direction(x,y,w,h,mode)+(rand()-.5)*.85;
      const len=1.8+Math.pow(rand(),1.4)*6.1;
      g.moveTo(x-Math.cos(angle)*len*.5,y-Math.sin(angle)*len*.5);
      g.lineTo(x+Math.cos(angle)*len*.5,y+Math.sin(angle)*len*.5);
    }
    g.stroke();
  }
  g.setTransform(1,0,0,1,0,0);return g.getImageData(0,0,w*S,h*S);
}
function background(w,h,seed){
  const tex=fibreField(w,h,'background',seed),rand=rng(seed+1);
  const blue=makeLayer(w,h),gray=makeLayer(w,h);
  const b=blue.getContext('2d'),g=gray.getContext('2d');
  const bw=w*S,bh=h*S;
  const bd=b.createImageData(bw,bh),gd=g.createImageData(bw,bh);
  for(let iy=0;iy<bh;iy++)for(let ix=0;ix<bw;ix++){
    const x=ix/S,y=iy/S;const p=4*(iy*bw+ix), f=tex.data[p]-120;
    // Slight coherent brightness changes, never a fabric-like swirling pattern.
    const shade=2.2*Math.sin(x*.015+y*.02)+2.4*Math.sin(x*.022-y*.012);
    const grain=(rand()-.5)*5.5;
    bd.data[p]=clamp(42+f*.55+shade+grain);
    bd.data[p+1]=clamp(92+f*.56+shade+grain);
    bd.data[p+2]=clamp(226+f*.40+shade+grain);
    bd.data[p+3]=255;
    const v=clamp(88+f*.54+shade+grain);
    gd.data[p]=clamp(v+3);gd.data[p+1]=v;gd.data[p+2]=clamp(v+3);gd.data[p+3]=255;
  }
  b.setTransform(1,0,0,1,0,0);g.setTransform(1,0,0,1,0,0);b.putImageData(bd,0,0);g.putImageData(gd,0,0);
  return {blue,gray};
}
// Explicit Gaussian-like alpha blur at native pixel resolution. Both Safari
// and offline Canvas receive the same pre-feathered raster; no CSS/filter support needed.
function featherAlpha(data,w,h,sigma){
  const n=w*h;let a=new Float32Array(n),b=new Float32Array(n);
  for(let i=0;i<n;i++)a[i]=data[i*4+3];
  const ideal=Math.sqrt(12*sigma*sigma/3+1);let low=Math.floor(ideal);if(low%2===0)low--;
  const high=low+2,m=Math.round((12*sigma*sigma-3*low*low-12*low-9)/(-4*low-4));
  for(let pass=0;pass<3;pass++){
    const r=((pass<m?low:high)-1)/2,div=2*r+1;
    for(let y=0;y<h;y++){
      const k=y*w;let sum=0;for(let j=0;j<=r&&j<w;j++)sum+=a[k+j];
      for(let x=0;x<w;x++){b[k+x]=sum/div;const add=x+r+1,sub=x-r;if(add<w)sum+=a[k+add];if(sub>=0)sum-=a[k+sub];}
    }
    for(let x=0;x<w;x++){
      let sum=0;for(let j=0;j<=r&&j<h;j++)sum+=b[j*w+x];
      for(let y=0;y<h;y++){a[y*w+x]=sum/div;const add=y+r+1,sub=y-r;if(add<h)sum+=b[add*w+x];if(sub>=0)sum-=b[sub*w+x];}
    }
  }
  return a;
}
// Any scene supplies a path callback with local (logical) coordinates.
function shape(w,h,path,{seed=121,orientation='cloud',feather=10,brightness=237,smoothness=.45,shade=0,halo=0}={}){
  const tex=fibreField(w,h,orientation,seed);
  const mask=makeLayer(w,h),m=mask.getContext('2d');
  m.fillStyle='#fff';m.beginPath();path(m);m.fill();m.setTransform(1,0,0,1,0,0);
  const bw=w*S,bh=h*S,a=featherAlpha(m.getImageData(0,0,bw,bh).data,bw,bh,Math.max(.75,feather)*S);
  const c=makeLayer(w,h),g=c.getContext('2d'),d=g.createImageData(bw,bh),rand=rng(seed+2);
  g.setTransform(1,0,0,1,0,0);
  for(let i=0;i<bw*bh;i++){
    const p=4*i,v=tex.data[p],y=Math.floor(i/bw)/S;
    const light=clamp(brightness+(v-120)*(.24-smoothness*.17)+(rand()-.5)*3);
    const shadow=shade*Math.max(0,Math.min(1,(y/h-.45)/.48));
    d.data[p]=clamp(light*.985-shadow*39);
    d.data[p+1]=clamp(light-shadow*26);
    d.data[p+2]=clamp(light+5-shadow*8);
    d.data[p+3]=clamp(Math.pow(Math.max(0,a[i])/255,.79)*(250+(v-120)*(.10-smoothness*.07)));
  }
  g.putImageData(d,0,0);
  if(!halo)return c;
  const q=makeLayer(w,h),hctx=q.getContext('2d');hctx.setTransform(1,0,0,1,0,0);
  const d2=hctx.createImageData(bw,bh),ha=featherAlpha(m.getImageData(0,0,bw,bh).data,bw,bh,Math.hypot(feather,halo)*S);
  for(let i=0;i<ha.length;i++){const p=i*4;d2.data[p]=241;d2.data[p+1]=245;d2.data[p+2]=255;d2.data[p+3]=clamp(ha[i]*.32);}
  hctx.putImageData(d2,0,0);hctx.drawImage(c,0,0);return q;
}
const mix=(a,b,t)=>a+(b-a)*t;
const smooth=(a,b,t)=>{const q=Math.min(1,Math.max(0,(t-a)/(b-a)));return q*q*(3-2*q)};
function makeOptics(){
  const c=makeLayer(96,96),g=c.getContext('2d');
  const grad=g.createRadialGradient(48,48,0,48,48,48);
  grad.addColorStop(0,'rgba(255,255,255,.8)');grad.addColorStop(.22,'rgba(191,220,255,.34)');grad.addColorStop(1,'rgba(158,203,255,0)');
  g.fillStyle=grad;g.fillRect(0,0,96,96);g.fillStyle='#fff';g.beginPath();g.arc(48,48,5.7,0,Math.PI*2);g.fill();
  const s=makeLayer(96,96),sg=s.getContext('2d');sg.drawImage(c,0,0,96,96);sg.fillStyle='#f5fbff';
  const x=48,y=48,L=39,q=1.5;sg.beginPath();sg.moveTo(x,y-L);sg.quadraticCurveTo(x+q,y-q,x+L*.82,y);sg.quadraticCurveTo(x+q,y+q,x,y+L);sg.quadraticCurveTo(x-q,y+q,x-L*.82,y);sg.quadraticCurveTo(x-q,y-q,x,y-L);sg.fill();return {glow:c,star:s};
}
function starField(w,h,seed=9028,count=155){
  const r=rng(seed);
  return Array.from({length:count},()=>({x:12+r()*(w-24),y:12+r()*(h-24),size:.55+Math.pow(r(),3.5)*3.65,phase:r()*6.28,rate:.7+r()*2.5,alpha:.5+r()*.5}));
}
function drawStars(g,stars,optics,t,opacity=1){
  g.save();g.globalCompositeOperation='screen';
  for(const s of stars){const pulse=.48+.52*Math.pow(.5+.5*Math.sin(s.phase+t*s.rate),3),r=s.size*(.65+.55*pulse),R=Math.max(1,r*2.6);g.globalAlpha=Math.min(1,s.alpha*pulse*opacity*1.25);g.drawImage(r<1.6?optics.glow:optics.star,s.x-R,s.y-R,2*R,2*R);}
  g.restore();
}
const CONTACT={damped:(age)=>age>=0&&age<.52?Math.exp(-age*9.2)*Math.sin(age*35):0};
root.LittleWonders={background,shape,makeLayer,makeOptics,starField,drawStars,rng,mix,smooth,CONTACT,scale:S};
})(typeof window!=='undefined'?window:globalThis);
