window.createEpisode=T=>{
 const {K,H,TAU,smooth,mix,pathShape,draw,curve,dot,spark,ring,stage,backdrop,finalGlint}=T,B=stage(19041),D=9.0,impact=2.95;
 const bell=pathShape(350,230,g=>{g.moveTo(28,151);g.bezierCurveTo(31,63,89,23,174,22);g.bezierCurveTo(261,23,316,70,322,151);g.bezierCurveTo(292,171,272,145,245,160);g.bezierCurveTo(220,182,202,151,174,167);g.bezierCurveTo(148,182,128,151,103,165);g.bezierCurveTo(73,179,52,154,28,151);g.closePath();},{seed:1701,brightness:232,feather:7.5,halo:10,smoothness:.69,shade:.45});
 const R=K.rng(1702),tentacles=Array.from({length:27},(_,i)=>({x:(i-13)*8.9,phase:R()*TAU,length:134+R()*92,wide:.8+R()*.7}));
 const bubbles=Array.from({length:32},()=>({x:40+R()*640,y:100+R()*790,v:14+R()*25,r:2+R()*4,p:R()*TAU}));
 function render(g,t){
  const reveal=smooth(impact,impact+.45,t);backdrop(g,B,t,.8+.2*reveal,.32+.55*reveal);
  const x=360+Math.sin(t*.88)*27,y=554-185*smooth(.5,7.8,t)+Math.sin(t*2)*9;
  const q=smooth(.25,impact,t),bubbleR=mix(15,108,q),bA=1-reveal;
  if(bA>0){ring(g,x,y,bubbleR,bubbleR,bA*.67,2.2);ring(g,x-3,y-3,bubbleR*.91,bubbleR*.91,bA*.17,1);spark(g,B.optics,x-bubbleR*.63,y-bubbleR*.67,3.4,bA*.9);}
  const pulse=1+Math.sin(t*3.2)*.045*reveal;
  for(const p of tentacles){curve(g,u=>[x+p.x*pulse+Math.sin(u*5+t*2.0+p.phase)*(7+34*u)*u,y+48+u*p.length+Math.sin(t*3.2+p.phase)*7*u],p.wide,reveal*(.2+.32*Math.sin(p.phase)**2),45);if(p.x%3<1)dot(g,B.optics,x+p.x+Math.sin(t*2+p.phase)*15,y+48+p.length,1.4,reveal*.4);}
  draw(g,bell,x,y,reveal,Math.sin(t*1.4)*.04,pulse,2-pulse);
  const rim=reveal;curve(g,u=>[x-132+u*264,y+45+Math.sin(u*TAU*4+t*1.3)*5],1.6,rim*.5,48);
  for(const b of bubbles){const by=((b.y-t*b.v+H*2)%H),bx=b.x+Math.sin(t*.6+b.p)*13;ring(g,bx,by,b.r,b.r,.13+.12*reveal,.5);if(b.r>5)spark(g,B.optics,bx,by,1.45,reveal*.4);}
  finalGlint(g,B.optics,t,D,x+122,y-37);
 }
 return {title:'Ocean of Stars',duration:D,impact,render};
};
